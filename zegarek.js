// =====================================================
// APPLE WATCH (krok 19 + krok 20)
//
// Krok 19: po treningu skrót na iPhonie sam wysyła kcal/czas/tętno prosto do bazy
//          (funkcja zapisz_z_zegarka w baza.sql). Skrót podpisuje się osobistym TOKENEM.
// Krok 20: Apple Watch jest WŁĄCZANY tylko przez chętnych:
//   - pole „Mam Apple Watch” przy rejestracji albo przełącznik w zakładce Konto,
//   - token istnieje TYLKO, gdy funkcja jest włączona. Wyłączenie kasuje token,
//     więc baza odrzuci każdą próbę wysłania danych na to konto,
//   - gdy wyłączone, aplikacja nigdzie nie pokazuje danych z zegarka (zostają w bazie, ukryte).
//
// Ten plik ładujemy PO konto.js, bo korzysta z klient / uzytkownik / pokazKonto.
// =====================================================
 
const ADRES_SKROTU = konfiguracjaOk ? SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/rpc/zapisz_z_zegarka" : "";
let tokenZegarka = null;   // { token, ostatnio } – tylko w pamięci
let tokenBlad = "";
let pokazTokenDane = false;
let zmieniamZegarek = false; // trwa włączanie/wyłączanie (blokujemy przełącznik)
 
// -----------------------------------------------------
// Włączenie / wyłączenie na tym urządzeniu + odświeżenie ekranów
// -----------------------------------------------------
function ustawZegarekWl(wl) {
  const bylo = zegarekWlaczony();
  if (wl) localStorage.setItem("zegarekWl", "1");
  else localStorage.removeItem("zegarekWl");
  if (bylo === wl) return;
  odswiezTrening();
  if (document.getElementById("tab-kalendarz").classList.contains("active")) rysujKalendarz();
  pokazKonto();
}
 
// -----------------------------------------------------
// Token: pobierz / utwórz / skasuj
// -----------------------------------------------------
async function pobierzToken() {
  const { data, error } = await klient.from("zegarek_tokeny").select("token, ostatnio").maybeSingle();
  if (error) throw error;
  return data; // null = brak tokenu = Apple Watch wyłączony
}
 
async function utworzToken() {
  const { data, error } = await klient.from("zegarek_tokeny").insert({}).select("token, ostatnio").single();
  if (error) throw error;
  return data;
}
 
async function skasujToken() {
  const { error } = await klient.from("zegarek_tokeny").delete().eq("user_id", uzytkownik.id);
  if (error) throw error;
}
 
function opisBledu(e) {
  return brakTabeli(e)
    ? "⚠️ Najpierw uruchom baza.sql w Supabase (INSTRUKCJA.md)."
    : "⚠️ " + (e.message || e);
}
 
// Po zalogowaniu sprawdzamy na koncie, czy Apple Watch jest włączony (= czy jest token).
// Wyjątek: świeżo założone konto z zaznaczonym „Mam Apple Watch” – wtedy tworzymy token.
async function sprawdzZegarekNaKoncie(user) {
  try {
    let t = await pobierzToken();
    const meta = user.user_metadata || {};
    if (!t && meta.apple_watch === true) {
      t = await utworzToken();
      // wybór z rejestracji „zużyty” – żeby po późniejszym wyłączeniu nie włączał się sam
      await klient.auth.updateUser({ data: { apple_watch: false } }).catch(() => {});
      komunikat("⌚ Apple Watch włączony – ustawienie skrótu znajdziesz w zakładce Konto");
    }
    tokenZegarka = t;
    ustawZegarekWl(!!t);
  } catch (e) {
    // Brak internetu albo tabeli – zostawiamy to, co było zapamiętane w telefonie
    console.warn("Sprawdzanie Apple Watch:", e);
  }
}
 
const zalogowanoBezZegarka = zalogowano;
zalogowano = function (user) {
  zalogowanoBezZegarka(user);
  sprawdzZegarekNaKoncie(user);
};
 
// -----------------------------------------------------
// Przełącznik w zakładce Konto
// -----------------------------------------------------
async function przelaczZegarek() {
  const wl = !zegarekWlaczony();
 
  // Bez konta: tylko pokazujemy/ukrywamy ręczne wpisywanie na tym urządzeniu
  if (!uzytkownik || !klient) { ustawZegarekWl(wl); return; }
 
  if (!wl && !confirm("Wyłączyć Apple Watch?\n\nSkrót na iPhonie przestanie działać (token zostanie skasowany). " +
    "Dane z zegarka zostaną na koncie – wrócą, gdy włączysz go ponownie.")) return;
 
  zmieniamZegarek = true;
  pokazKonto();
  try {
    if (wl) {
      tokenZegarka = (await pobierzToken()) || (await utworzToken());
      pokazTokenDane = true;
      komunikat("⌚ Apple Watch włączony");
    } else {
      await skasujToken();
      tokenZegarka = null;
      pokazTokenDane = false;
      komunikat("Apple Watch wyłączony");
    }
    zmieniamZegarek = false;
    ustawZegarekWl(wl);
  } catch (e) {
    komunikat(opisBledu(e));
  } finally {
    zmieniamZegarek = false;
    pokazKonto();
  }
}
 
async function nowyToken() {
  if (!confirm("Stary token przestanie działać – trzeba będzie wkleić nowy do skrótu. Kontynuować?")) return;
  const { error } = await klient.from("zegarek_tokeny")
    .update({ token: crypto.randomUUID() }).eq("user_id", uzytkownik.id);
  if (error) { komunikat(opisBledu(error)); return; }
  tokenZegarka = await pobierzToken().catch(() => tokenZegarka);
  pokazKonto();
  komunikat("🔑 Nowy token gotowy – wklej go do skrótu");
}
 
function kopiuj(tekst, co) {
  navigator.clipboard.writeText(tekst)
    .then(() => komunikat(`📋 Skopiowano: ${co}`))
    .catch(() => prompt("Skopiuj ręcznie:", tekst));
}
 
function el(tag, tekst, klasa) {
  const e = document.createElement(tag);
  if (tekst) e.textContent = tekst;
  if (klasa) e.className = klasa;
  return e;
}
 
function sekcjaZegarka() {
  const box = el("div", "", "zegarek-auto");
  const wl = zegarekWlaczony();
 
  // Wiersz z przełącznikiem
  const wiersz = el("div", "", "przelacznik-wiersz");
  const opis = el("div");
  opis.append(el("b", "⌚ Apple Watch"),
    el("small", wl ? "Włączony – dane z zegarka są widoczne w aplikacji." : "Wyłączony – włącz, jeśli masz Apple Watch."));
  const btn = el("button", "", "przelacznik" + (wl ? " wl" : ""));
  btn.setAttribute("role", "switch");
  btn.setAttribute("aria-checked", wl ? "true" : "false");
  btn.setAttribute("aria-label", "Apple Watch");
  btn.disabled = zmieniamZegarek;
  btn.addEventListener("click", przelaczZegarek);
  wiersz.append(opis, btn);
  box.appendChild(wiersz);
 
  if (!wl) return box;
 
  // Bez konta nie ma automatycznego importu – tylko ręczne wpisywanie
  if (!uzytkownik || !klient) {
    box.appendChild(el("p", "Automatyczny import ze skrótu działa po zalogowaniu. " +
      "Bez konta możesz wpisywać dane z zegarka ręcznie w zakładce Trening.", "konto-opis"));
    return box;
  }
 
  box.appendChild(el("p", "Po treningu skrót na iPhonie sam wysyła kcal, czas i tętno na Twoje konto. " +
    "Do ustawienia skrótu potrzebujesz 3 rzeczy poniżej (instrukcja w SKROT-krok-po-kroku.md).", "konto-opis"));
 
  if (!pokazTokenDane) {
    const pokaz = el("button", "🔑 Pokaż dane do skrótu", "link");
    pokaz.addEventListener("click", async () => {
      pokaz.disabled = true;
      pokaz.textContent = "⏳ Wczytuję…";
      tokenBlad = "";
      try { tokenZegarka = (await pobierzToken()) || (await utworzToken()); }
      catch (e) { tokenBlad = opisBledu(e); }
      pokazTokenDane = true;
      pokazKonto();
    });
    box.appendChild(pokaz);
    return box;
  }
 
  if (tokenBlad || !tokenZegarka) {
    box.appendChild(el("p", tokenBlad || "⚠️ Brak tokenu – wyłącz i włącz Apple Watch jeszcze raz.", "blad"));
    return box;
  }
 
  [
    ["1. Adres (URL)", ADRES_SKROTU, "adres"],
    ["2. Nagłówek apikey", SUPABASE_KLUCZ, "klucz apikey"],
    ["3. Twój token (tajny!)", tokenZegarka.token, "token"],
  ].forEach(([podpis, wartosc, co]) => {
    const w = el("div", "", "kopiuj-wiersz");
    const t = el("div");
    t.append(el("small", podpis), el("code", wartosc));
    const b = el("button", "Kopiuj");
    b.addEventListener("click", () => kopiuj(wartosc, co));
    w.append(t, b);
    box.appendChild(w);
  });
 
  box.appendChild(el("p", tokenZegarka.ostatnio
    ? "Ostatnio skrót wysłał dane: " + new Date(tokenZegarka.ostatnio).toLocaleString("pl-PL",
        { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })
    : "Skrót jeszcze nic nie wysłał.", "konto-opis"));
 
  const nowy = el("button", "Wygeneruj nowy token (gdy ktoś poznał stary)", "link cichy");
  nowy.addEventListener("click", nowyToken);
  box.appendChild(nowy);
  return box;
}
 
// Dokładamy sekcję pod resztą zakładki Konto
const pokazKontoBezZegarka = pokazKonto;
pokazKonto = function () {
  pokazKontoBezZegarka();
  document.getElementById("konto-info").appendChild(sekcjaZegarka());
};
 
// -----------------------------------------------------
// Komunikat, gdy synchronizacja przyniesie nowe dane z zegarka
// (tylko gdy Apple Watch jest włączony)
// -----------------------------------------------------
const ustawLokalneBezZegarka = ustawLokalne;
ustawLokalne = function (stan) {
  const stare = { ...zegarek };
  ustawLokalneBezZegarka(stan);
  if (!zegarekWlaczony()) return;
  const nowe = Object.keys(zegarek).filter(d => JSON.stringify(zegarek[d]) !== JSON.stringify(stare[d])).sort();
  if (!nowe.length) return;
  const ostatni = nowe[nowe.length - 1];
  const z = zegarek[ostatni];
  const dzien = new Date(ostatni + "T12:00").toLocaleDateString("pl-PL", { day: "numeric", month: "long" });
  komunikat(`⌚ Nowe dane z zegarka (${dzien})` + (z.kcal ? `: ${z.kcal} kcal` : ""));
};
 
pokazKonto();
 