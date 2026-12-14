// =====================================================
// KODY TRENINGÓW (krok 22)
//
// Udostępnianie: przy zapisanym treningu (np. „Plecy”) klikasz „🔗 Kod”.
//   Aplikacja wysyła listę ćwiczeń z seriami do bazy i dostaje krótki kod, np. K7M-P2Q.
//   Ten sam trening (ta sama nazwa) udostępniony drugi raz = ten sam kod, nowa treść.
// Wczytanie: znajomy wpisuje kod w pole „📋 Nazwa treningu” (albo otwiera link z kodem).
//   Widzi listę ćwiczeń jak przy swoim zapisanym treningu: klika ćwiczenie,
//   serie wpisują się w formularz, zmienia co chce i klika „Dodaj”.
//
// W bazie (baza.sql): tabela udostepnione + funkcje udostepnij_trening / pobierz_trening.
// Po kodzie można pobrać TYLKO ten jeden udostępniony trening (nazwa + ćwiczenia),
// bez e-maila i bez żadnych innych danych autora.
//
// Ten plik ładujemy PO konto.js (korzysta z klient / uzytkownik).
// =====================================================

// Litery i cyfry bez podobnych do siebie (0/O, 1/I/L) – łatwo przepisać z ekranu
const ZNAKI_KODU = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

// "k7m-p2q" / "K7M P2Q" / "k7mp2q" -> "K7MP2Q". Nie wygląda na kod -> null.
// Kod ma zawsze 6 znaków i co najmniej jedną cyfrę, więc zwykła nazwa (np. "plecy") nie pasuje.
function kodZTekstu(tekst) {
  const s = (tekst || "").toUpperCase().replace(/[\s\-–.]/g, "");
  if (s.length !== 6 || ![...s].every(z => ZNAKI_KODU.includes(z)) || !/[2-9]/.test(s)) return null;
  return s;
}

// "K7MP2Q" -> "K7M-P2Q" (do wyświetlania)
function ladnyKod(kod) {
  return kod.slice(0, 3) + "-" + kod.slice(3);
}

// -----------------------------------------------------
// Pole „Nazwa treningu”: podpowiedź „Wczytaj trening z kodu”
// (wołane z pokazNazwyPodp() w zapisane.js)
// -----------------------------------------------------
function podpowiedzKodu(tekst) {
  const kod = kodZTekstu(tekst);
  if (!kod || treningDokladnie(tekst)) return;
  const li = el("li", "kod-podp");
  li.append(el("span", "", "🔗 Wczytaj trening z kodu"), el("small", "kod-maly", ladnyKod(kod)));
  li.addEventListener("mousedown", e => {
    e.preventDefault();
    nazwyPodp.innerHTML = "";
    nazwaPole.blur();
    wczytajKod(kod);
  });
  nazwyPodp.appendChild(li);
}

// Bezpieczne ćwiczenie z cudzego treningu (nie ufamy danym z zewnątrz)
function czysteCwiczenie(x) {
  if (!x || typeof x.c !== "string" || !x.c.trim()) return null;
  const serie = (Array.isArray(x.s) ? x.s : [])
    .slice(0, MAX_SERII)
    .map(s => [Math.max(0, Math.round(Number(s[0]) || 0)), Math.max(0, Number(s[1]) || 0)])
    .filter(s => s[0] > 0);
  const t = { cwiczenie: x.c.trim().slice(0, 80), szczegoly: serie.length ? serie : [[10, 0]] };
  // Własne ćwiczenie autora: jego mięśnie (tylko te, które aplikacja zna)
  if (x.w && typeof x.w === "object") {
    const miesnie = l => (Array.isArray(l) ? l : []).filter(id => MIESNIE[id]);
    t.w = { partia: PARTIE[x.w.p] ? x.w.p : "inne", glowne: miesnie(x.w.g), dodatkowe: miesnie(x.w.d) };
  }
  return t;
}

let wczytujeKod = false;

async function wczytajKod(kod) {
  if (wczytujeKod) return;
  if (!klient) {
    komunikat(konfiguracjaOk ? "📴 Brak internetu – kod wczytasz, gdy wróci połączenie." : "Kody treningów działają po włączeniu kont (config.js).");
    return;
  }
  wczytujeKod = true;
  const stara = nazwaPole.placeholder;
  nazwaPole.value = "";
  nazwaPole.placeholder = `⏳ Wczytuję ${ladnyKod(kod)}…`;
  try {
    const { data, error } = await klient.rpc("pobierz_trening", { kod });
    if (error) throw error;
    if (!data) {
      nazwaPole.value = ladnyKod(kod);
      komunikat(`❌ Nie ma treningu o kodzie ${ladnyKod(kod)}. Sprawdź, czy dobrze przepisany.`);
      return;
    }
    const lista = (Array.isArray(data.cwiczenia) ? data.cwiczenia : []).map(czysteCwiczenie).filter(Boolean);
    const nazwa = String(data.nazwa || "Trening").slice(0, 60);
    // Dzień dostaje nazwę treningu – następnym razem wpiszesz po prostu „Plecy”
    // (chyba że ten dzień ma już inną nazwę i ćwiczenia – wtedy jej nie ruszamy)
    const dzien = poleData.value;
    if (!nazwyDni[dzien] || !cwiczeniaDnia(dzien).length) {
      nazwyDni[dzien] = nazwa;
      zapisz();
    }
    nazwaPole.value = nazwyDni[dzien];
    plan = {
      nazwa, lista, kod, auto: false, ikona: "🔗",
      opis: `Z kodu ${ladnyKod(kod)}`,
      wskazowka: "Trening od znajomego. Kliknij ćwiczenie: jego serie wpiszą się niżej. Zmień ciężary na swoje i kliknij „Dodaj”.",
    };
    wybraneZPlanu = null;
    planZamkniety = null;
    rysujPlan();
    planBox.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (e) {
    nazwaPole.value = ladnyKod(kod);
    komunikat(brakTabeli(e) || /pobierz_trening/.test(e.message || "")
      ? "⚠️ Najpierw uruchom nowy baza.sql w Supabase (INSTRUKCJA.md)."
      : "⚠️ Nie udało się wczytać kodu – sprawdź internet.");
  } finally {
    nazwaPole.placeholder = stara;
    wczytujeKod = false;
  }
}

// -----------------------------------------------------
// Udostępnianie
// -----------------------------------------------------
// Ćwiczenia z danego dnia w krótkiej formie: [{ c: nazwa, s: [[powt, kg], ...], w: mięśnie własnego }]
function cwiczeniaDoKodu(data) {
  return cwiczeniaDnia(data).map(t => {
    const x = { c: t.cwiczenie, s: listaSerii(t).map(s => [s.powt, s.kg]) };
    const c = znajdzCwiczenie(t.cwiczenie);
    if (c && c.wlasne) x.w = { p: c.partia, g: c.glowne, d: c.dodatkowe };
    return x;
  });
}

async function udostepnijTrening(nazwa, data) {
  if (!klient || !uzytkownik) {
    oknoKodu({ blad: konfiguracjaOk && !wczytaj("konto")
      ? "Żeby udostępnić trening, zaloguj się (zakładka 👤 Konto). Wczytywać kody od innych możesz bez konta."
      : "📴 Brak połączenia z kontem – spróbuj, gdy będzie internet." });
    return;
  }
  const cwiczenia = cwiczeniaDoKodu(data);
  if (!cwiczenia.length) return;
  oknoKodu({ nazwa, czeka: true });
  try {
    const { data: kod, error } = await klient.rpc("udostepnij_trening", { nazwa, cwiczenia });
    if (error) throw error;
    oknoKodu({ nazwa, kod, ile: cwiczenia.length });
  } catch (e) {
    oknoKodu({ blad: brakTabeli(e) || /udostepnij_trening/.test(e.message || "")
      ? "⚠️ Najpierw uruchom nowy baza.sql w Supabase (INSTRUKCJA.md)."
      : "⚠️ " + (e.message || "Nie udało się – sprawdź internet.") });
  }
}

// Okienko z kodem (na środku ekranu)
function oknoKodu({ nazwa, kod, ile, czeka, blad }) {
  document.querySelectorAll(".okno-tlo").forEach(o => o.remove());
  const tlo = el("div", "okno-tlo");
  const okno = el("div", "okno");
  tlo.appendChild(okno);
  const zamknij = () => tlo.remove();
  tlo.addEventListener("click", e => { if (e.target === tlo) zamknij(); });

  if (blad) {
    okno.append(el("h2", "", "🔗 Kod treningu"), el("p", "okno-opis", blad));
  } else if (czeka) {
    okno.append(el("h2", "", `🔗 ${nazwa}`), el("p", "okno-opis", "⏳ Tworzę kod…"));
  } else {
    const adres = location.origin + location.pathname + "?kod=" + kod;
    const tekst = `Mój trening „${nazwa}” (${ile} ćw.) – wpisz kod ${ladnyKod(kod)} w polu „📋 Nazwa treningu” albo otwórz: ${adres}`;
    okno.append(
      el("h2", "", `🔗 ${nazwa}`),
      el("div", "kod-duzy", ladnyKod(kod)),
      el("p", "okno-opis", `Znajomy wpisuje ten kod w pole „📋 Nazwa treningu” i widzi Twój trening: ${ile} ćw. z seriami i ciężarami. ` +
        "Może go zmienić i zapisać jako swój."),
    );
    const wyslij = el("button", "przycisk", navigator.share ? "📤 Wyślij znajomemu" : "📋 Kopiuj wiadomość z kodem");
    wyslij.addEventListener("click", async () => {
      try {
        if (navigator.share) await navigator.share({ text: tekst });
        else { await navigator.clipboard.writeText(tekst); komunikat("📋 Skopiowano – wklej znajomemu"); }
      } catch { /* anulowano */ }
    });
    const kopiuj = el("button", "link", "📋 Kopiuj sam kod");
    kopiuj.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(ladnyKod(kod)); komunikat("📋 Skopiowano kod " + ladnyKod(kod)); } catch { /* brak dostępu */ }
    });
    okno.append(wyslij, kopiuj,
      el("p", "okno-mala", "Zmienisz ten trening i klikniesz „🔗 Kod” jeszcze raz? Kod zostanie ten sam, a znajomi zobaczą nową wersję."));
    const wylacz = el("button", "link cichy", "Wyłącz ten kod");
    wylacz.addEventListener("click", async () => {
      if (!confirm(`Wyłączyć kod ${ladnyKod(kod)}? Nikt już nie wczyta nim tego treningu.`)) return;
      const { error } = await klient.from("udostepnione").delete().eq("kod", kod);
      if (error) { komunikat("⚠️ Nie udało się – sprawdź internet."); return; }
      zamknij();
      komunikat(`Kod ${ladnyKod(kod)} wyłączony`);
    });
    okno.appendChild(wylacz);
  }
  const z = el("button", "link", "Zamknij");
  z.addEventListener("click", zamknij);
  okno.appendChild(z);
  document.body.appendChild(tlo);
}

// -----------------------------------------------------
// Przycisk pod „Ćwiczenia tego dnia”: udostępnij dzisiejszy trening
// (wołane z pokazNazweDnia() w zapisane.js, czyli po każdej zmianie dnia)
// -----------------------------------------------------
const przyciskDnia = document.getElementById("udostepnij-dzien");

function pokazUdostepnijDzien() {
  przyciskDnia.hidden = cwiczeniaDnia(poleData.value).length === 0;
}

przyciskDnia.addEventListener("click", () => {
  const data = poleData.value;
  const nazwa = nazwyDni[data];
  if (!nazwa) {
    komunikat("Najpierw nadaj treningowi nazwę (np. Plecy) – na górze, w polu 📋");
    nazwaPole.focus();
    nazwaPole.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  udostepnijTrening(nazwa, data);
});

// -----------------------------------------------------
// Link z kodem: ...?kod=K7MP2Q -> od razu wczytujemy trening
// -----------------------------------------------------
(function kodZAdresu() {
  const kod = kodZTekstu(new URLSearchParams(location.search).get("kod"));
  if (!kod) return;
  history.replaceState(null, "", location.pathname); // żeby odświeżenie nie wczytywało drugi raz
  document.querySelector('nav button[data-tab="tab-trening"]').click();
  wczytajKod(kod);
})();

pokazUdostepnijDzien();
