// =====================================================
// KONTO I SYNCHRONIZACJA (Supabase)
//
// Jak to działa w skrócie:
// 1. Aplikacja dalej zapisuje wszystko w localStorage (działa bez internetu).
// 2. Po każdej zmianie (i przy otwarciu aplikacji) robimy „synchronizację”:
//    pobieramy dane z konta, dokładamy do nich NASZE zmiany i wysyłamy różnice.
// 3. Żeby wiedzieć, co jest „naszą zmianą”, pamiętamy w "sync_baza", jak wyglądały
//    dane po ostatniej udanej synchronizacji. Coś jest w telefonie, a nie było
//    w bazie = dodaliśmy. Było w bazie, a nie ma w telefonie = usunęliśmy.
//
// Pierwsze logowanie na urządzeniu: "sync_baza" jest pusta, więc wszystkie stare
// treningi z telefonu liczą się jako nowe i same trafiają na konto (migracja).
// =====================================================

const konfiguracjaOk =
  typeof SUPABASE_URL !== "undefined" && SUPABASE_URL && typeof SUPABASE_KLUCZ !== "undefined" && SUPABASE_KLUCZ;

let klient = null;      // połączenie z Supabase
let uzytkownik = null;  // { id, email } – tylko gdy jest ważna sesja
let statusSync = "";    // tekst pokazywany w zakładce Konto

function wczytaj(klucz) {
  try { return JSON.parse(localStorage.getItem(klucz)); } catch { return null; }
}

// -----------------------------------------------------
// 4 rodzaje danych i jak zamienić je na wiersze w bazie (i z powrotem)
// -----------------------------------------------------
const KOLEKCJE = {
  treningi: {
    klucz: "id",
    pola: ["id", "data", "cwiczenie", "serie", "powt", "ciezar", "szczegoly"], // szczegoly = każda seria osobno (krok 16)
    zAplikacji: () => treningi,
    doAplikacji: w => (treningi = w.sort((a, b) => a.id - b.id)),
  },
  oceny: {
    klucz: "data",
    pola: ["data", "ocena"],
    zAplikacji: () => Object.entries(oceny).map(([data, ocena]) => ({ data, ocena })),
    doAplikacji: w => { oceny = {}; w.forEach(r => (oceny[r.data] = r.ocena)); },
  },
  zegarek: {
    klucz: "data",
    pola: ["data", "kcal", "min", "hr", "hrmax"],
    zAplikacji: () => Object.entries(zegarek).map(([data, z]) => ({ data, ...z })),
    doAplikacji: w => {
      zegarek = {};
      w.forEach(({ data, ...z }) => {
        const wpis = {};
        Object.keys(z).forEach(k => { if (z[k] != null) wpis[k] = z[k]; }); // bez pustych pól
        zegarek[data] = wpis;
      });
    },
  },
  wlasne: {
    klucz: "nazwa",
    pola: ["nazwa", "partia", "glowne", "dodatkowe"],
    zAplikacji: () => wlasne,
    doAplikacji: w => (wlasne = w),
  },
  // Krok 18. nowa: true = tabela może jeszcze nie istnieć w bazie (nie uruchomiono baza.sql).
  // Wtedy pomijamy tylko ją, a reszta synchronizuje się normalnie.
  nazwy_dni: {
    klucz: "data",
    pola: ["data", "nazwa"],
    nowa: true,
    zAplikacji: () => Object.entries(nazwyDni).map(([data, nazwa]) => ({ data, nazwa })),
    doAplikacji: w => { nazwyDni = {}; w.forEach(r => (nazwyDni[r.data] = r.nazwa)); },
  },
  ulubione: {
    klucz: "nazwa",
    pola: ["nazwa"],
    nowa: true,
    zAplikacji: () => ulubione.map(nazwa => ({ nazwa })),
    doAplikacji: w => (ulubione = w.map(r => r.nazwa)),
  },
  // Krok 24: zdjęcia własnych ćwiczeń (id zdjęcia z bazy albo małe zdjęcie z telefonu)
  zdjecia_wlasne: {
    klucz: "nazwa",
    pola: ["nazwa", "zdjecie"],
    nowa: true,
    zAplikacji: () => Object.entries(zdjeciaWlasne).map(([nazwa, zdjecie]) => ({ nazwa, zdjecie })),
    doAplikacji: w => { zdjeciaWlasne = {}; w.forEach(r => (zdjeciaWlasne[r.nazwa] = r.zdjecie)); },
  },
};

// Brak tabeli w bazie? (Supabase: PGRST205 / Postgres: 42P01)
function brakTabeli(e) {
  return e && (e.code === "PGRST205" || e.code === "42P01" || /schema cache|does not exist/i.test(e.message || ""));
}
const NAZWY = Object.keys(KOLEKCJE);

const LICZBY = ["id", "serie", "powt", "ciezar", "ocena", "kcal", "min", "hr", "hrmax"];

// Wiersz w stałej kolejności pól -> tekst. Dzięki temu łatwo porównać, czy coś się zmieniło.
function mapa(nazwa, lista) {
  const { klucz, pola } = KOLEKCJE[nazwa];
  const wynik = {};
  lista.forEach(obj => {
    const w = {};
    pola.forEach(p => {
      let v = obj[p] ?? null;
      if (v !== null && LICZBY.includes(p)) v = Number(v); // "100" i 100 to to samo
      // Serie osobno: [[powt, kg], ...] – zawsze liczby, puste = null
      if (p === "szczegoly") v = Array.isArray(v) && v.length ? v.map(([a, b]) => [Number(a), Number(b)]) : null;
      w[p] = v;
    });
    wynik[String(w[klucz])] = JSON.stringify(w);
  });
  return wynik;
}

function stanLokalny() {
  const s = {};
  NAZWY.forEach(n => (s[n] = mapa(n, KOLEKCJE[n].zAplikacji())));
  return s;
}

// Serce synchronizacji: bierzemy "inne" (np. dane z serwera)
// i nakładamy na nie zmiany, które zrobiliśmy od czasu "baza".
function polacz(baza, moje, inne) {
  const wynik = { ...inne };
  Object.keys(moje).forEach(k => { if (moje[k] !== baza[k]) wynik[k] = moje[k]; });   // dodane / zmienione
  Object.keys(baza).forEach(k => { if (!(k in moje)) delete wynik[k]; });             // usunięte
  return wynik;
}

function takieSame(a, b) {
  return NAZWY.every(n => JSON.stringify(a[n] || {}) === JSON.stringify(b[n] || {}));
}

// Oryginalne funkcje zapisu z app.js i cwiczenia.js...
const zapiszBezSynchronizacji = zapisz;
const zapiszWlasneBezSynchronizacji = zapiszWlasne;
// ...podmieniamy tak, żeby po każdym zapisie ruszała synchronizacja
zapisz = function () { zapiszBezSynchronizacji(); zaplanujSynchronizacje(); };
zapiszWlasne = function () { zapiszWlasneBezSynchronizacji(); zaplanujSynchronizacje(); };

// Wstawia dane do aplikacji, zapisuje w localStorage i odświeża ekran
function ustawLokalne(stan) {
  NAZWY.forEach(n => KOLEKCJE[n].doAplikacji(Object.values(stan[n]).map(s => JSON.parse(s))));
  zapiszBezSynchronizacji();
  zapiszWlasneBezSynchronizacji();
  odswiezTrening();
  if (document.getElementById("tab-kalendarz").classList.contains("active")) rysujKalendarz();
  if (!document.getElementById("wlasne").hidden) pokazListeWlasnych();
}

// -----------------------------------------------------
// Rozmowa z bazą
// -----------------------------------------------------
async function pobierzTabele(nazwa) {
  const { klucz, pola } = KOLEKCJE[nazwa];
  const wszystko = [];
  // Supabase oddaje max 1000 wierszy naraz, więc pobieramy „stronami”
  for (let od = 0; ; od += 1000) {
    const { data, error } = await klient.from(nazwa).select(pola.join(",")).order(klucz).range(od, od + 999);
    if (error) throw error;
    wszystko.push(...data);
    if (data.length < 1000) return wszystko;
  }
}

function kawalki(lista, ile) {
  const k = [];
  for (let i = 0; i < lista.length; i += ile) k.push(lista.slice(i, i + ile));
  return k;
}

async function wyslij(nazwa, doZapisu, doUsuniecia) {
  const { klucz } = KOLEKCJE[nazwa];
  for (const czesc of kawalki(doZapisu, 500)) {
    const wiersze = czesc.map(w => ({ user_id: uzytkownik.id, ...w }));
    const { error } = await klient.from(nazwa).upsert(wiersze);
    if (error) throw error;
  }
  for (const czesc of kawalki(doUsuniecia, 100)) {
    const { error } = await klient.from(nazwa).delete().eq("user_id", uzytkownik.id).in(klucz, czesc);
    if (error) throw error;
  }
}

// -----------------------------------------------------
// Synchronizacja
// -----------------------------------------------------
let trwa = null;          // obietnica trwającej synchronizacji
let jeszczeRaz = false;   // ktoś coś zmienił w trakcie – powtórzymy
let licznik = null;
let migracja = 0;         // ile starych treningów przenosimy przy pierwszym logowaniu

function zaplanujSynchronizacje() {
  if (!uzytkownik) return;
  clearTimeout(licznik);
  licznik = setTimeout(synchronizuj, 1500); // czekamy chwilę, żeby nie wysyłać po każdym kliknięciu
}

function synchronizuj() {
  if (!uzytkownik || !klient) return Promise.resolve();
  if (trwa) { jeszczeRaz = true; return trwa; }
  trwa = synchronizujTeraz().finally(() => {
    trwa = null;
    if (jeszczeRaz) { jeszczeRaz = false; zaplanujSynchronizacje(); }
  });
  return trwa;
}

async function synchronizujTeraz() {
  ustawStatus("⏳ Synchronizuję…");
  try {
    const baza = wczytaj("sync_baza") || {};
    const moje = stanLokalny();
    const nowaBaza = {};
    const pominiete = []; // nowe tabele, których jeszcze nie ma w bazie

    for (const n of NAZWY) {
      let naSerwerze;
      try {
        naSerwerze = mapa(n, await pobierzTabele(n));
      } catch (e) {
        if (!KOLEKCJE[n].nowa || !brakTabeli(e)) throw e;
        pominiete.push(n);
        continue;
      }
      const wynik = polacz(baza[n] || {}, moje[n], naSerwerze);
      const doZapisu = Object.keys(wynik).filter(k => wynik[k] !== naSerwerze[k]).map(k => JSON.parse(wynik[k]));
      const doUsuniecia = Object.keys(naSerwerze).filter(k => !(k in wynik));
      await wyslij(n, doZapisu, doUsuniecia);
      nowaBaza[n] = wynik;
    }

    // Jeśli w trakcie wysyłania coś dopisałeś, nie gubimy tego
    const teraz = stanLokalny();
    const koncowy = {};
    NAZWY.forEach(n => {
      if (pominiete.includes(n)) {
        // tej tabeli nie ma na koncie – dane zostają w telefonie bez zmian, wyślemy je później
        koncowy[n] = teraz[n];
        nowaBaza[n] = baza[n] || {};
      } else koncowy[n] = polacz(moje[n], teraz[n], nowaBaza[n]);
    });

    localStorage.setItem("sync_baza", JSON.stringify(nowaBaza));
    if (!takieSame(koncowy, teraz)) ustawLokalne(koncowy);
    const bezPominietych = s => { const k = { ...s }; pominiete.forEach(n => delete k[n]); return k; };
    if (!takieSame(bezPominietych(koncowy), bezPominietych(nowaBaza))) jeszczeRaz = true;

    const godz = new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
    ustawStatus(pominiete.length
      ? `✅ Zsynchronizowano o ${godz}. ⚠️ Część danych (np. zdjęcia własnych ćwiczeń) jest na razie tylko w telefonie – ` +
        "uruchom nowy baza.sql w Supabase (INSTRUKCJA.md), żeby trafiły na konto."
      : `✅ Zsynchronizowano o ${godz}`);

    if (migracja) {
      komunikat(`☁️ Przeniesiono ${migracja} ćwiczeń z telefonu na Twoje konto`);
      migracja = 0;
    }
  } catch (e) {
    console.warn("Synchronizacja nie wyszła:", e);
    const brakSieci = !navigator.onLine || /fetch|load failed|network/i.test(e.message || "");
    // Baza nie ma jeszcze kolumny na serie (nie uruchomiono nowego baza.sql)
    const staraBaza = /szczegoly/i.test(e.message || "");
    ustawStatus(brakSieci
      ? "📴 Brak internetu – zmiany są w telefonie, wyślę je później."
      : staraBaza
      ? "⚠️ Baza na koncie wymaga aktualizacji: uruchom nowy baza.sql w Supabase (INSTRUKCJA.md). " +
        "Do tego czasu wszystko jest bezpieczne w telefonie."
      : "⚠️ Nie udało się zsynchronizować: " + (e.message || e) + ". Spróbuję ponownie.");
    clearTimeout(licznik);
    licznik = setTimeout(synchronizuj, 30000); // ponowna próba za 30 s
  }
}

function saNiewyslane() {
  return !takieSame(stanLokalny(), wczytaj("sync_baza") || {});
}

// Po powrocie internetu / do aplikacji – pobierz zmiany z innych urządzeń
window.addEventListener("online", () => synchronizuj());
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") synchronizuj();
});

// -----------------------------------------------------
// Logowanie, rejestracja, wylogowanie
// -----------------------------------------------------
const ekran = document.getElementById("logowanie");
const logForm = document.getElementById("log-form");
const logEmail = document.getElementById("log-email");
const logHaslo = document.getElementById("log-haslo");
const logBlad = document.getElementById("log-blad");
const logInfo = document.getElementById("log-info");
const logPrzycisk = document.getElementById("log-przycisk");
let tryb = "logowanie"; // logowanie | rejestracja | reset | nowe-haslo

// Adres, na który mają prowadzić linki z maili (ta sama strona)
const adresAplikacji = location.origin + location.pathname;

const TRYBY = {
  logowanie:    { opis: "Zaloguj się, żeby treningi były na każdym Twoim urządzeniu.", przycisk: "Zaloguj się" },
  rejestracja:  { opis: "Załóż konto – wystarczy e-mail i hasło.", przycisk: "Załóż konto" },
  reset:        { opis: "Podaj e-mail – wyślemy link do ustawienia nowego hasła.", przycisk: "Wyślij link" },
  "nowe-haslo": { opis: "Wpisz nowe hasło do konta.", przycisk: "Zapisz nowe hasło" },
};

function pokazLogowanie(nowyTryb = "logowanie", info = "") {
  tryb = nowyTryb;
  document.getElementById("log-opis").textContent = TRYBY[tryb].opis;
  logPrzycisk.textContent = TRYBY[tryb].przycisk;
  logEmail.hidden = tryb === "nowe-haslo";
  logEmail.required = !logEmail.hidden;
  logHaslo.hidden = tryb === "reset";
  logHaslo.required = !logHaslo.hidden;
  logHaslo.setAttribute("autocomplete", tryb === "logowanie" ? "current-password" : "new-password");
  logHaslo.placeholder = tryb === "logowanie" ? "Hasło" : "Hasło (min. 6 znaków)";
  document.getElementById("log-tryb").textContent =
    tryb === "logowanie" ? "Nie masz konta? Załóż je" : "Masz już konto? Zaloguj się";
  document.getElementById("log-tryb").hidden = tryb === "nowe-haslo";
  document.getElementById("log-reset").hidden = tryb !== "logowanie";
  // Krok 20: „Mam Apple Watch” tylko przy zakładaniu konta
  document.getElementById("log-zegarek").hidden = tryb !== "rejestracja";
  // Krok 21: wybór płci też tylko przy zakładaniu konta (i wtedy jest obowiązkowy)
  document.getElementById("log-plec").hidden = tryb !== "rejestracja";
  document.querySelectorAll('#log-plec input').forEach(r => (r.disabled = tryb !== "rejestracja"));
  document.getElementById("log-bez").hidden = tryb === "nowe-haslo" || !!wczytaj("konto");
  logBlad.textContent = "";
  logInfo.textContent = info;
  ekran.hidden = false;
}

function ukryjLogowanie() {
  ekran.hidden = true;
  logHaslo.value = "";
}

document.getElementById("log-tryb").addEventListener("click", () =>
  pokazLogowanie(tryb === "logowanie" ? "rejestracja" : "logowanie"));
document.getElementById("log-reset").addEventListener("click", () => pokazLogowanie("reset"));
document.getElementById("log-bez").addEventListener("click", () => {
  localStorage.setItem("bezKonta", "1");
  ukryjLogowanie();
  pokazKonto();
});

// Komunikaty błędów Supabase po polsku
function poPolsku(blad) {
  const kod = blad.code || "";
  const tekst = (blad.message || "").toLowerCase();
  if (kod === "invalid_credentials" || tekst.includes("invalid login")) return "Zły e-mail albo hasło.";
  if (kod === "email_not_confirmed" || tekst.includes("not confirmed"))
    return "Najpierw potwierdź e-mail – kliknij link, który przyszedł na skrzynkę.";
  if (kod === "user_already_exists" || tekst.includes("already registered"))
    return "Konto z tym e-mailem już istnieje – zaloguj się.";
  if (kod === "weak_password" || tekst.includes("at least")) return "Hasło jest za słabe – użyj co najmniej 6 znaków.";
  if (kod === "same_password") return "Nowe hasło musi być inne niż stare.";
  if (kod.startsWith("over_") || blad.status === 429) return "Za dużo prób – spróbuj ponownie za kilka minut.";
  if (tekst.includes("fetch") || !navigator.onLine) return "Brak połączenia z internetem.";
  return blad.message || "Coś poszło nie tak.";
}

logForm.addEventListener("submit", async e => {
  e.preventDefault();
  if (!klient) return (logBlad.textContent = "Brak połączenia z serwerem – sprawdź internet i odśwież stronę.");
  const email = logEmail.value.trim();
  const password = logHaslo.value;
  logBlad.textContent = "";
  logInfo.textContent = "";
  logPrzycisk.disabled = true;

  try {
    if (tryb === "logowanie") {
      const { error } = await klient.auth.signInWithPassword({ email, password });
      if (error) throw error;
      // dalej zajmuje się tym poZmianieSesji()
    }
    if (tryb === "rejestracja") {
      // Wybór „Mam Apple Watch” zapisujemy przy koncie (user_metadata).
      // Po pierwszym logowaniu zegarek.js włączy funkcję i utworzy token.
      const appleWatch = document.getElementById("log-zegarek-pole").checked;
      // Krok 21: płeć też trzymamy przy koncie ("m" / "k"), więc na każdym urządzeniu będzie ta sama sylwetka
      const plec = document.querySelector('#log-plec input:checked').value;
      const { data, error } = await klient.auth.signUp({
        email, password,
        options: { emailRedirectTo: adresAplikacji, data: { apple_watch: appleWatch, plec } },
      });
      if (error) throw error;
      ustawPlec(plec);
      if (!data.session) {
        // Włączone potwierdzanie e-maila. Pusta lista identities = konto już istniało.
        if (data.user && data.user.identities && data.user.identities.length === 0)
          throw { message: "already registered" };
        pokazLogowanie("logowanie", `📧 Wysłaliśmy link na ${email}. Kliknij go, a potem zaloguj się tutaj.`);
        logEmail.value = email;
      }
    }
    if (tryb === "reset") {
      const { error } = await klient.auth.resetPasswordForEmail(email, { redirectTo: adresAplikacji });
      if (error) throw error;
      logInfo.textContent = `📧 Jeśli konto istnieje, na ${email} przyszedł link do zmiany hasła.`;
    }
    if (tryb === "nowe-haslo") {
      const { error } = await klient.auth.updateUser({ password });
      if (error) throw error;
      tryb = "logowanie";
      ukryjLogowanie();
      komunikat("🔑 Hasło zmienione");
    }
  } catch (blad) {
    logBlad.textContent = poPolsku(blad);
  } finally {
    logPrzycisk.disabled = false;
  }
});

// Usuwa treningi z tego urządzenia (zostają na koncie)
function wyczyscDaneLokalne() {
  ["treningi", "oceny", "zegarek", "wlasne", "zdjeciaWlasne", "nazwyDni", "ulubione", "sync_baza", "zegarekWl"].forEach(k => localStorage.removeItem(k));
  NAZWY.forEach(n => KOLEKCJE[n].doAplikacji([]));
  zapiszWlasneBezSynchronizacji();
}

// Na wszelki wypadek kopia danych z telefonu, zanim cokolwiek z nimi zrobimy
function zrobKopie() {
  const kopia = {};
  ["treningi", "oceny", "zegarek", "wlasne", "zdjeciaWlasne", "nazwyDni", "ulubione"].forEach(k => (kopia[k] = wczytaj(k)));
  localStorage.setItem("kopia_przed_kontem", JSON.stringify(kopia));
}

function zalogowano(user) {
  const poprzednie = wczytaj("konto");
  if (poprzednie && poprzednie.id !== user.id) {
    // Na tym telefonie były dane INNEGO konta – nie mieszamy ich
    zrobKopie();
    wyczyscDaneLokalne();
    odswiezTrening();
  } else if (!poprzednie) {
    // Pierwsze logowanie na tym urządzeniu: stare dane pójdą na konto
    localStorage.removeItem("sync_baza");
    migracja = treningi.length;
    if (migracja) zrobKopie();
  }

  uzytkownik = { id: user.id, email: user.email };
  localStorage.setItem("konto", JSON.stringify(uzytkownik));
  localStorage.removeItem("bezKonta");
  if (tryb !== "nowe-haslo") ukryjLogowanie();
  pokazKonto();
  synchronizuj();
}

async function wyloguj() {
  if (klient && uzytkownik) await synchronizuj(); // ostatnia próba wysłania zmian
  if (saNiewyslane() && !confirm(
    "Część zmian nie jest jeszcze wysłana na konto (brak internetu?). " +
    "Po wylogowaniu znikną z tego telefonu. Wylogować mimo to?")) return;
  if (klient) await klient.auth.signOut({ scope: "local" }).catch(() => {});
  wyczyscDaneLokalne();
  localStorage.removeItem("konto");
  localStorage.removeItem("plec"); // krok 21: następna osoba na tym telefonie wybierze swoją
  location.reload();
}

function poZmianieSesji(zdarzenie, sesja) {
  if (zdarzenie === "PASSWORD_RECOVERY") {
    pokazLogowanie("nowe-haslo");
    return;
  }
  if (sesja) {
    if (!uzytkownik || uzytkownik.id !== sesja.user.id) zalogowano(sesja.user);
    return;
  }
  // Brak sesji. Wylogowano albo nie ma internetu, żeby odnowić logowanie.
  uzytkownik = null;
  if (zdarzenie === "SIGNED_OUT" && wczytaj("konto")) {
    pokazLogowanie("logowanie", "Zaloguj się ponownie, żeby dalej synchronizować treningi.");
  }
  pokazKonto();
}

// -----------------------------------------------------
// Zakładka Konto
// -----------------------------------------------------
function ustawStatus(tekst) {
  statusSync = tekst;
  const el = document.getElementById("konto-status");
  if (el) el.textContent = tekst;
}

function pokazKonto() {
  const box = document.getElementById("konto-info");
  box.innerHTML = "";
  const dodaj = (tag, tekst, klasa) => {
    const el = document.createElement(tag);
    if (tekst) el.textContent = tekst;
    if (klasa) el.className = klasa;
    box.appendChild(el);
    return el;
  };

  if (!konfiguracjaOk) {
    dodaj("p", "Konta nie są jeszcze włączone – uzupełnij plik config.js (instrukcja krok po kroku w INSTRUKCJA.md). " +
      "Do tego czasu dane są zapisywane tylko na tym urządzeniu.", "konto-opis");
    return;
  }

  const zapamietane = wczytaj("konto");
  if (uzytkownik || zapamietane) {
    const karta = dodaj("div", "", "konto-karta");
    const kto = document.createElement("p");
    kto.innerHTML = "Zalogowano jako<br>";
    const b = document.createElement("b");
    b.textContent = (uzytkownik || zapamietane).email;
    kto.appendChild(b);
    const st = document.createElement("p");
    st.id = "konto-status";
    st.textContent = uzytkownik ? statusSync
      : "📴 Brak połączenia z kontem. Dane zapisuję w telefonie i wyślę je, gdy wróci internet.";
    karta.append(kto, st);

    if (uzytkownik) {
      const sync = dodaj("button", "🔄 Synchronizuj teraz", "przycisk");
      sync.addEventListener("click", () => synchronizuj());
    } else {
      const zal = dodaj("button", "Zaloguj się ponownie", "przycisk");
      zal.addEventListener("click", () => pokazLogowanie("logowanie"));
    }
    dodaj("p", "Treningi są zapisane na Twoim koncie i w tym telefonie, więc aplikacja działa też bez internetu. " +
      "Zaloguj się tym samym e-mailem na innym urządzeniu, a zobaczysz te same dane.", "konto-opis");
    const wyl = dodaj("button", "Wyloguj się", "link wyloguj");
    wyl.addEventListener("click", wyloguj);
    return;
  }

  dodaj("p", "Nie jesteś zalogowany. Treningi są zapisane tylko na tym urządzeniu – " +
    "po zalogowaniu zostaną przeniesione na Twoje konto.", "konto-opis");
  const zal = dodaj("button", "Zaloguj się / załóż konto", "przycisk");
  zal.addEventListener("click", () => pokazLogowanie("logowanie"));
}

// -----------------------------------------------------
// Start
// -----------------------------------------------------
function startKonta() {
  if (konfiguracjaOk && window.supabase) {
    klient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KLUCZ);
    // Link z maila był zły albo wygasł? Supabase dopisuje błąd do adresu.
    const blad = new URLSearchParams(location.hash.slice(1)).get("error_description");
    if (blad) {
      history.replaceState(null, "", location.pathname);
      pokazLogowanie("logowanie", "⚠️ Link z maila nie zadziałał (" + blad + "). Spróbuj jeszcze raz.");
    } else if (!wczytaj("konto") && !localStorage.getItem("bezKonta")) {
      pokazLogowanie("logowanie");
    }
    // setTimeout – zalecenie Supabase: nie wołać bazy bezpośrednio w tej funkcji
    klient.auth.onAuthStateChange((zdarzenie, sesja) => setTimeout(() => poZmianieSesji(zdarzenie, sesja), 0));
  } else if (konfiguracjaOk) {
    // Biblioteka Supabase się nie wczytała (brak internetu) – działamy na danych z telefonu
    statusSync = "📴 Brak internetu – działam na danych z telefonu.";
  }
  pokazKonto();
}

startKonta();
