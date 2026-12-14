// =====================================================
// DANE
// treningi: [{ id, data: "2026-11-30", cwiczenie, serie, powt, ciezar, szczegoly }]
//           szczegoly (od kroku 16) = każda seria osobno: [[powt, kg], [powt, kg], ...]
//           np. [[8, 80], [6, 85], [5, 85]]. Stare wpisy nie mają tego pola –
//           wtedy wszystkie serie są takie same (serie × powt @ ciezar).
//           serie/powt/ciezar zostają jako skrót: liczba serii, najwięcej powt., największy ciężar.
// oceny:    { "2026-11-30": 4, ... }  -> ocena całego dnia 1–5
// zegarek:  { "2026-11-30": { kcal: 450, hr: 132, hrmax: 168, min: 62 } }
//           -> dane z Apple Watch (osobny klucz, stare dane zostają bez zmian)
// nazwyDni: { "2026-11-30": "Plecy" } -> nazwa treningu danego dnia (krok 18)
// ulubione: ["Hip thrust", ...]        -> ulubione ćwiczenia (krok 18)
//           Oba to nowe klucze – stare dane działają bez zmian.
// =====================================================
let treningi = JSON.parse(localStorage.getItem("treningi")) || [];
let oceny = JSON.parse(localStorage.getItem("oceny")) || {};
let zegarek = JSON.parse(localStorage.getItem("zegarek")) || {};
let nazwyDni = JSON.parse(localStorage.getItem("nazwyDni")) || {};
let ulubione = JSON.parse(localStorage.getItem("ulubione")) || [];

function zapisz() {
  localStorage.setItem("treningi", JSON.stringify(treningi));
  localStorage.setItem("oceny", JSON.stringify(oceny));
  localStorage.setItem("zegarek", JSON.stringify(zegarek));
  localStorage.setItem("nazwyDni", JSON.stringify(nazwyDni));
  localStorage.setItem("ulubione", JSON.stringify(ulubione));
}

// Czy ćwiczenie jest w ulubionych (wielkość liter bez znaczenia)
function czyUlubione(nazwa) {
  const n = nazwa.toLowerCase();
  return ulubione.some(u => u.toLowerCase() === n);
}

function przelaczUlubione(nazwa) {
  if (czyUlubione(nazwa)) ulubione = ulubione.filter(u => u.toLowerCase() !== nazwa.toLowerCase());
  else ulubione.push(nazwa);
  zapisz();
}

// Przycisk-gwiazdka ☆/★ przy ćwiczeniu. poZmianie() – co odświeżyć po kliknięciu.
function gwiazdkaUlubione(nazwa, poZmianie) {
  const b = document.createElement("button");
  b.type = "button";
  const ustaw = () => {
    const tak = czyUlubione(nazwa);
    b.className = "ulubione" + (tak ? " tak" : "");
    b.textContent = tak ? "★" : "☆";
    b.title = tak ? "Usuń z ulubionych" : "Dodaj do ulubionych";
  };
  ustaw();
  // mousedown + preventDefault: pole wyszukiwania nie traci kursora, a lista się nie zamyka
  b.addEventListener("mousedown", e => { e.preventDefault(); e.stopPropagation(); });
  b.addEventListener("click", e => {
    e.preventDefault();
    e.stopPropagation();
    przelaczUlubione(nazwa);
    ustaw();
    if (poZmianie) poZmianie();
  });
  return b;
}

// Krok 20: Apple Watch jest WŁĄCZANY przez użytkownika (rejestracja albo zakładka Konto).
// Wybór pamiętamy w localStorage "zegarekWl". Gdy wyłączony – dane z zegarka zostają,
// ale nigdzie ich nie pokazujemy.
function zegarekWlaczony() {
  return localStorage.getItem("zegarekWl") === "1";
}

// Dane z zegarka dla dnia – tylko gdy funkcja jest włączona
function zegarekDnia(data) {
  return zegarekWlaczony() ? zegarek[data] : undefined;
}

// Dzień treningowy = są ćwiczenia ALBO dane z zegarka (np. samo cardio)
function dzienTreningowy(data) {
  return cwiczeniaDnia(data).length > 0 || !!zegarekDnia(data);
}

// Data w formacie RRRR-MM-DD (taki sam format daje <input type="date">)
function format(d) {
  return d.toLocaleDateString("sv-SE");
}

function cwiczeniaDnia(data) {
  return treningi.filter(t => t.data === data);
}

// Każda seria osobno: [{ powt, kg }, ...] – działa i dla nowych, i dla starych wpisów
function listaSerii(t) {
  if (Array.isArray(t.szczegoly) && t.szczegoly.length) {
    return t.szczegoly.map(([powt, kg]) => ({ powt: Number(powt) || 0, kg: Number(kg) || 0 }));
  }
  return Array.from({ length: t.serie || 0 }, () => ({ powt: t.powt || 0, kg: t.ciezar || 0 }));
}

// Liczby po polsku: 82.5 -> "82,5"
function liczbaPL(n) {
  return Number(n).toLocaleString("pl-PL", { maximumFractionDigits: 1 });
}

// Krótki opis serii, np. "80 kg × 8 · 85 kg × 6" albo "4 × 10 · 60 kg", gdy wszystkie takie same
function opisSerii(t) {
  const s = listaSerii(t);
  const wszystkieTakieSame = s.every(x => x.powt === s[0].powt && x.kg === s[0].kg);
  if (wszystkieTakieSame && s.length) {
    return `${s.length} ${s.length === 1 ? "seria" : s.length < 5 ? "serie" : "serii"} × ${s[0].powt} powt.` +
      (s[0].kg ? ` · ${liczbaPL(s[0].kg)} kg` : "");
  }
  return s.map(x => (x.kg ? `${liczbaPL(x.kg)} kg × ${x.powt}` : `${x.powt} powt.`)).join(" · ");
}

// Ładny wiersz: ikona + nazwa + serie/powtórzenia pod spodem
function kartaCwiczenia(t) {
  const box = document.createElement("div");
  box.className = "opis";
  const tekst = document.createElement("div");
  const b = document.createElement("b");
  b.textContent = t.cwiczenie;
  const s = document.createElement("small");
  s.textContent = opisSerii(t);
  tekst.append(b, s);
  box.append(ikonaCwiczenia(t.cwiczenie), tekst);
  return box;
}

// =====================================================
// ZAKŁADKI
// =====================================================
document.querySelectorAll("nav button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab, nav button").forEach(el => el.classList.remove("active"));
    document.getElementById(btn.dataset.tab).classList.add("active");
    btn.classList.add("active");
    if (btn.dataset.tab === "tab-kalendarz") rysujKalendarz();
    if (btn.dataset.tab === "tab-postep") pokazPostep();
  });
});

// =====================================================
// ZAKŁADKA TRENING
// =====================================================
const poleData = document.getElementById("data");
const formularz = document.getElementById("formularz");
const lista = document.getElementById("lista");
const ocenaDiv = document.getElementById("ocena");

poleData.value = format(new Date());
poleData.addEventListener("change", odswiezTrening);
poleData.addEventListener("change", () => pokazOstatnio());

// =====================================================
// SERIE – każda osobno (seria 1: kg × powt, seria 2: ...)
// Na start są 4 puste wiersze. Zapisują się tylko wypełnione.
// Puste kg = taki sam ciężar jak w serii wyżej (podpowiedź widać w polu).
// =====================================================
const SERIE_NA_START = 4;
const MAX_SERII = 12;
const serieBox = document.getElementById("serie-box");
const formBlad = document.getElementById("form-blad");

function dodajWierszSerii() {
  const nr = serieBox.children.length + 1;
  if (nr > MAX_SERII) return;
  const w = document.createElement("div");
  w.className = "seria";
  w.innerHTML = `
    <span>${nr}.</span>
    <input type="number" class="kg" inputmode="decimal" step="0.5" min="0" placeholder="kg">
    <i>×</i>
    <input type="number" class="powt" inputmode="numeric" min="1" step="1" placeholder="powt.">`;
  serieBox.appendChild(w);
  document.getElementById("dodaj-serie").hidden = nr >= MAX_SERII;
}

function resetSerii() {
  serieBox.innerHTML = "";
  for (let i = 0; i < SERIE_NA_START; i++) dodajWierszSerii();
}

// Ciężar wpisany wyżej pokazujemy jako podpowiedź w pustych polach niżej
function odswiezPodpowiedziKg() {
  let ostatni = "";
  serieBox.querySelectorAll(".seria").forEach(w => {
    const kg = w.querySelector(".kg");
    kg.placeholder = ostatni ? ostatni : "kg";
    if (kg.value !== "") ostatni = kg.value;
  });
}

// Czyta wiersze. Zwraca { serie: [[powt, kg], ...] } albo { blad: "..." }
function odczytajSerie() {
  const serie = [];
  let kgWyzej = 0;
  const wiersze = [...serieBox.querySelectorAll(".seria")];
  for (let i = 0; i < wiersze.length; i++) {
    const kgTekst = wiersze[i].querySelector(".kg").value;
    const powt = Math.round(Number(wiersze[i].querySelector(".powt").value) || 0);
    let kg = kgTekst === "" ? kgWyzej : Math.max(0, Number(kgTekst) || 0);
    if (kgTekst !== "") kgWyzej = kg;
    if (powt <= 0) {
      if (kgTekst !== "") return { blad: `Seria ${i + 1}: wpisz liczbę powtórzeń.` };
      continue; // pusty wiersz – pomijamy
    }
    serie.push([powt, kg]);
  }
  if (!serie.length) return { blad: "Wpisz powtórzenia w co najmniej jednej serii." };
  return { serie };
}

serieBox.addEventListener("input", () => { formBlad.textContent = ""; odswiezPodpowiedziKg(); });
document.getElementById("dodaj-serie").addEventListener("click", () => {
  dodajWierszSerii();
  odswiezPodpowiedziKg();
  serieBox.lastElementChild.querySelector(".kg").focus();
});

// Pod nazwą ćwiczenia: co było ostatnio (żeby wiedzieć, ile dołożyć)
function pokazOstatnio() {
  const el = document.getElementById("ostatnio");
  const nazwa = poleCw.value.trim().toLowerCase();
  const poprzednie = treningi
    .filter(t => t.cwiczenie.toLowerCase() === nazwa && t.data <= poleData.value)
    .sort((a, b) => (a.data === b.data ? a.id - b.id : a.data < b.data ? -1 : 1));
  const ost = poprzednie.pop();
  if (!nazwa || !ost) { el.textContent = ""; return; }
  const kiedy = new Date(ost.data + "T12:00").toLocaleDateString("pl-PL", { day: "numeric", month: "short" });
  el.textContent = `Ostatnio (${kiedy}): ${opisSerii(ost)}`;
}

// Krok 24: ćwiczenie spoza listy nie zapisuje się już „bez partii”.
// Najpierw otwiera się okno „Nowe ćwiczenie”, zaznaczasz mięśnie, a po „Zapisz” serie dodają się same.
let czekaNaWlasne = false;

formularz.addEventListener("submit", e => {
  e.preventDefault();
  const { serie, blad } = odczytajSerie();
  if (blad) { formBlad.textContent = blad; return; }
  const wpisane = document.getElementById("cwiczenie").value.trim();
  const cw = znajdzCwiczenie(wpisane);
  if (!cw) {
    formBlad.textContent = `„${wpisane}” nie ma jeszcze na liście. Zaznacz niżej, jakie mięśnie pracują, ` +
      "i kliknij Zapisz – serie dodadzą się same.";
    czekaNaWlasne = true;
    otworzWlasne(wpisane);
    return;
  }
  formBlad.textContent = "";
  treningi.push({
    id: Date.now(),
    data: poleData.value,
    cwiczenie: cw.nazwa, // nazwa z listy (np. „ława” wpisana małymi literami -> poprawna nazwa)
    // skrót (dla podsumowań i starszych wersji aplikacji)
    serie: serie.length,
    powt: Math.max(...serie.map(s => s[0])),
    ciezar: Math.max(...serie.map(s => s[1])),
    szczegoly: serie,
  });
  zapisz();
  formularz.reset();
  resetSerii();
  pokazOstatnio();
  odswiezTrening();
});

resetSerii();

// Wpisuje ćwiczenie i jego serie do formularza (np. z zapisanego treningu – krok 18).
// serie = [{ powt, kg }, ...]. To zwykłe wartości w polach, więc można je zmienić przed „Dodaj”.
function wypelnijFormularz(nazwa, serie) {
  poleCw.value = nazwa;
  podpowiedzi.innerHTML = "";
  formBlad.textContent = "";
  serieBox.innerHTML = "";
  const ile = Math.min(Math.max(serie.length, 1), MAX_SERII);
  for (let i = 0; i < ile; i++) dodajWierszSerii();
  serieBox.querySelectorAll(".seria").forEach((w, i) => {
    const s = serie[i];
    if (!s) return;
    w.querySelector(".kg").value = s.kg ? s.kg : "";
    w.querySelector(".powt").value = s.powt || "";
  });
  odswiezPodpowiedziKg();
  pokazOstatnio();
}

// =====================================================
// PODPOWIEDZI ĆWICZEŃ
// Przy każdej literze filtrujemy listę CWICZENIA i pokazujemy pasujące.
// =====================================================
const poleCw = document.getElementById("cwiczenie");
const podpowiedzi = document.getElementById("podpowiedzi");

// bezOgonkow(), szukajCwiczen() i szukajMiesni() są w szukaj.js

poleCw.addEventListener("input", pokazPodpowiedzi);
poleCw.addEventListener("input", pokazOstatnio);
poleCw.addEventListener("focus", pokazPodpowiedzi);
// Chowamy listę po kliknięciu gdzie indziej (z małym opóźnieniem, żeby kliknięcie w podpowiedź zdążyło zadziałać)
poleCw.addEventListener("blur", () => setTimeout(() => (podpowiedzi.innerHTML = ""), 150));

// Szukamy po nazwie, innych nazwach (też angielskich), mięśniach i słowach potocznych,
// z tolerancją literówek i braku polskich znaków (szczegóły w szukaj.js).
// Np. "dupa" -> pośladki, "ława" -> wyciskanie na ławce, "bicpes" -> biceps.
function pokazPodpowiedzi() {
  const tekst = poleCw.value.trim();
  podpowiedzi.innerHTML = "";

  // Puste pole: pokazujemy ulubione (jeśli są), żeby wybrać jednym kliknięciem
  if (!tekst) {
    const ul = ulubione.map(n => znajdzCwiczenie(n)).filter(Boolean);
    if (!ul.length) return;
    const li = document.createElement("li");
    li.className = "naglowek-podp";
    li.textContent = "⭐ Twoje ulubione";
    podpowiedzi.appendChild(li);
    ul.forEach(c => podpowiedzi.appendChild(wierszPodpowiedzi(c)));
    return;
  }

  // Wpisana nazwa zapisanego treningu (np. "plecy")? Na samej górze: wczytaj cały trening
  if (typeof treningiONazwie === "function") {
    treningiONazwie(tekst).slice(0, 3).forEach(z => {
      const li = document.createElement("li");
      li.className = "zapisany-trening";
      const t = document.createElement("span");
      t.innerHTML = `📋 <b></b>`;
      t.querySelector("b").textContent = z.nazwa;
      const s = document.createElement("small");
      s.textContent = `${z.ile} ćw. · ${krotkaData(z.data)}`;
      li.append(t, s);
      li.addEventListener("mousedown", () => {
        poleCw.value = "";
        podpowiedzi.innerHTML = "";
        wczytajTrening(z.nazwa);
        zapiszNazweDnia();
      });
      podpowiedzi.appendChild(li);
    });
  }

  // Ulubione na górze, potem reszta (w obu grupach kolejność z wyszukiwarki)
  const wszystkie = szukajCwiczen(tekst);
  const wyniki = [...wszystkie.filter(c => czyUlubione(c.nazwa)), ...wszystkie.filter(c => !czyUlubione(c.nazwa))]
    .slice(0, 40);

  // Jeśli wpisano mięsień albo partię, na górze krótka informacja, które to mięśnie
  const miesnie = szukajMiesni(tekst);
  if (miesnie.length) {
    const li = document.createElement("li");
    li.className = "info-miesnie";
    const grupy = {};
    // "Triceps – głowa długa" -> w grupie "Triceps" wystarczy "głowa długa"
    miesnie.forEach(id => (grupy[MIESNIE[id].grupa] = grupy[MIESNIE[id].grupa] || []).push(MIESNIE[id].nazwa.split(" – ").pop()));
    li.innerHTML = Object.entries(grupy).map(([g, nazwy]) =>
      `<span><i style="background:${kolorGrupy(g)}"></i><b>${g}:</b> ${nazwy.join(", ")}</span>`).join("");
    podpowiedzi.appendChild(li);
  }

  // Nic nie pasuje? Proponujemy dodanie własnego ćwiczenia o tej nazwie
  if (wyniki.length === 0) {
    const li = document.createElement("li");
    li.className = "dodaj-wlasne";
    li.textContent = `➕ Dodaj „${tekst}” jako własne ćwiczenie`;
    li.addEventListener("mousedown", () => otworzWlasne(tekst));
    podpowiedzi.appendChild(li);
    return;
  }

  wyniki.forEach(c => podpowiedzi.appendChild(wierszPodpowiedzi(c)));
}

// Jeden wiersz podpowiedzi: ikona, nazwa, mięśnie, gwiazdka ulubionych
function wierszPodpowiedzi(c) {
  const li = document.createElement("li");
  if (czyUlubione(c.nazwa)) li.classList.add("ulub");
  const nazwa = document.createElement("span");
  nazwa.textContent = c.nazwa;
  // Po prawej: główne mięśnie (np. "Klatka górna", "Triceps – głowa długa")
  const opis = document.createElement("small");
  opis.textContent = opisMiesni(c.glowne);
  const wybierz = () => {
    poleCw.value = c.nazwa;
    podpowiedzi.innerHTML = "";
    pokazOstatnio();
    serieBox.querySelector(".kg").focus();
  };
  // Kliknięcie w zdjęcie = powiększenie (z przyciskiem „Wybierz”), w resztę wiersza = wybór
  li.append(ikonaCwiczenia(c.nazwa, wybierz), nazwa, opis, gwiazdkaUlubione(c.nazwa, pokazPodpowiedzi));
  li.addEventListener("mousedown", wybierz);
  return li;
}

// "2026-11-28" -> "28 lis"
function krotkaData(data) {
  return new Date(data + "T12:00").toLocaleDateString("pl-PL", { day: "numeric", month: "short" });
}

// Nazwy ćwiczeń z danego dnia (sylwetka sama sprawdza, jakie mięśnie pracowały)
function nazwyDnia(data) {
  return cwiczeniaDnia(data).map(t => t.cwiczenie);
}

function odswiezTrening() {
  rysujCialo(document.getElementById("cialo"), nazwyDnia(poleData.value));
  pokazListe();
  pokazOcene();
  pokazZegarek();
  if (typeof pokazNazweDnia === "function") pokazNazweDnia(); // zapisane.js
}

function pokazListe() {
  const dzis = cwiczeniaDnia(poleData.value);
  lista.innerHTML = "";

  if (dzis.length === 0) {
    lista.innerHTML = "<li>Brak ćwiczeń tego dnia</li>";
    return;
  }

  dzis.forEach(t => {
    const li = document.createElement("li");
    const opis = kartaCwiczenia(t);

    // 📈 – wykres postępu tego ćwiczenia
    const wykres = document.createElement("button");
    wykres.textContent = "📈";
    wykres.className = "do-wykresu";
    wykres.title = "Wykres postępu";
    wykres.addEventListener("click", () => otworzPostep(t.cwiczenie));

    const usun = document.createElement("button");
    usun.textContent = "✕";
    usun.addEventListener("click", () => {
      treningi = treningi.filter(x => x.id !== t.id);
      zapisz();
      odswiezTrening();
    });

    const przyciski = document.createElement("div");
    przyciski.className = "akcje";
    przyciski.append(gwiazdkaUlubione(t.cwiczenie, pokazListe), wykres, usun);
    li.append(opis, przyciski);
    lista.appendChild(li);
  });
}

// 5 klikalnych gwiazdek. Kliknięcie tej samej oceny drugi raz ją usuwa.
function pokazOcene() {
  const data = poleData.value;
  const aktualna = oceny[data] || 0;
  ocenaDiv.innerHTML = "";

  for (let i = 1; i <= 5; i++) {
    const g = document.createElement("button");
    g.textContent = "★";
    if (i <= aktualna) g.classList.add("wlaczona");
    g.addEventListener("click", () => {
      if (oceny[data] === i) delete oceny[data];
      else oceny[data] = i;
      zapisz();
      pokazOcene();
    });
    ocenaDiv.appendChild(g);
  }
}

// =====================================================
// ZAKŁADKA KALENDARZ
// =====================================================
let widokRok = new Date().getFullYear();
let widokMiesiac = new Date().getMonth(); // 0 = styczeń
let wybranyDzien = null;

document.getElementById("poprzedni").addEventListener("click", () => zmienMiesiac(-1));
document.getElementById("nastepny").addEventListener("click", () => zmienMiesiac(1));

function zmienMiesiac(o) {
  widokMiesiac += o;
  if (widokMiesiac < 0) { widokMiesiac = 11; widokRok--; }
  if (widokMiesiac > 11) { widokMiesiac = 0; widokRok++; }
  wybranyDzien = null;
  rysujKalendarz();
}

function rysujKalendarz() {
  const siatka = document.getElementById("siatka");
  siatka.innerHTML = "";

  const pierwszy = new Date(widokRok, widokMiesiac, 1);
  const ileDni = new Date(widokRok, widokMiesiac + 1, 0).getDate();
  // getDay(): 0 = niedziela. Przesuwamy, żeby tydzień zaczynał się od poniedziałku.
  const przesuniecie = (pierwszy.getDay() + 6) % 7;

  document.getElementById("nazwa-miesiaca").textContent =
    pierwszy.toLocaleDateString("pl-PL", { month: "long", year: "numeric" });

  // Puste kratki przed 1. dniem miesiąca
  for (let i = 0; i < przesuniecie; i++) {
    const pusty = document.createElement("div");
    pusty.className = "dzien pusty";
    siatka.appendChild(pusty);
  }

  const dzisiaj = format(new Date());
  let dniTreningowe = 0;

  for (let d = 1; d <= ileDni; d++) {
    const data = format(new Date(widokRok, widokMiesiac, d));
    const btn = document.createElement("button");
    btn.className = "dzien";
    btn.textContent = d;

    if (dzienTreningowy(data)) {
      btn.classList.add("trening");
      dniTreningowe++;
    }
    if (oceny[data] || zegarekDnia(data)) {
      const s = document.createElement("small");
      s.textContent = (oceny[data] ? "★" + oceny[data] : "") + (zegarekDnia(data) ? "⌚" : "");
      btn.appendChild(s);
    }
    if (data === dzisiaj) btn.classList.add("dzisiaj");
    if (data === wybranyDzien) btn.classList.add("wybrany");

    btn.addEventListener("click", () => {
      wybranyDzien = data;
      rysujKalendarz();
    });
    siatka.appendChild(btn);
  }

  document.getElementById("podsumowanie").textContent =
    `Treningi w tym miesiącu: ${dniTreningowe}`;

  pokazSzczegoly();
  if (tydzienOtwarty) pokazTydzien();
}

function pokazSzczegoly() {
  const box = document.getElementById("szczegoly");
  box.innerHTML = "";
  if (!wybranyDzien) return;

  const tytul = document.createElement("h2");
  tytul.textContent = new Date(wybranyDzien).toLocaleDateString("pl-PL", {
    weekday: "long", day: "numeric", month: "long",
  });
  box.appendChild(tytul);

  if (nazwyDni[wybranyDzien]) {
    const n = document.createElement("p");
    n.className = "nazwa-dnia";
    n.textContent = "📋 " + nazwyDni[wybranyDzien];
    box.appendChild(n);
  }

  if (oceny[wybranyDzien]) {
    const o = document.createElement("p");
    o.className = "gwiazdki mala";
    o.textContent = "★".repeat(oceny[wybranyDzien]) + "☆".repeat(5 - oceny[wybranyDzien]);
    box.appendChild(o);
  }

  if (zegarekDnia(wybranyDzien)) box.appendChild(kafelkiZegarka(zegarekDnia(wybranyDzien)));

  if (cwiczeniaDnia(wybranyDzien).length > 0) {
    const c = document.createElement("div");
    c.className = "cialo";
    rysujCialo(c, nazwyDnia(wybranyDzien));
    box.appendChild(c);
  }

  const ul = document.createElement("ul");
  const cw = cwiczeniaDnia(wybranyDzien);
  if (cw.length === 0) {
    ul.innerHTML = zegarekDnia(wybranyDzien) ? "<li>Brak zapisanych ćwiczeń</li>" : "<li>Brak treningu</li>";
  } else {
    cw.forEach(t => {
      const li = document.createElement("li");
      li.appendChild(kartaCwiczenia(t));
      ul.appendChild(li);
    });
  }
  box.appendChild(ul);

  // Przycisk: przejdź do tego dnia w zakładce Trening (żeby coś dopisać albo ocenić)
  const edytuj = document.createElement("button");
  edytuj.textContent = "Edytuj ten dzień";
  edytuj.className = "dzien";
  edytuj.style.cssText = "aspect-ratio:auto;width:100%;padding:14px;margin-top:8px;";
  edytuj.addEventListener("click", () => {
    poleData.value = wybranyDzien;
    odswiezTrening();
    document.querySelector('nav button[data-tab="tab-trening"]').click();
  });
  box.appendChild(edytuj);
}

// =====================================================
// PODSUMOWANIE TYGODNIA
// Tydzień (pon–nd) wybranego dnia, a jak nic nie wybrano – bieżący.
// =====================================================
let tydzienOtwarty = false;

document.getElementById("podsumuj").addEventListener("click", () => {
  tydzienOtwarty = !tydzienOtwarty;
  pokazTydzien();
});

// Zwraca 7 dat (RRRR-MM-DD) od poniedziałku do niedzieli
function dniTygodnia(data) {
  const d = new Date(data + "T12:00");        // południe, żeby nie przeskoczyć dnia przez strefę czasową
  d.setDate(d.getDate() - (d.getDay() + 6) % 7); // cofamy do poniedziałku
  const dni = [];
  for (let i = 0; i < 7; i++) {
    dni.push(format(d));
    d.setDate(d.getDate() + 1);
  }
  return dni;
}

function pokazTydzien() {
  const box = document.getElementById("tydzien");
  const btn = document.getElementById("podsumuj");
  box.innerHTML = "";
  btn.textContent = tydzienOtwarty ? "✕ Zamknij podsumowanie" : "📊 Podsumuj tydzień";
  if (!tydzienOtwarty) return;

  const dni = dniTygodnia(wybranyDzien || format(new Date()));
  const cw = treningi.filter(t => dni.includes(t.data));
  const dniZTreningiem = dni.filter(dzienTreningowy).length;
  const serieRazem = cw.reduce((suma, t) => suma + t.serie, 0);

  // Ile serii dostała każda grupa mięśni (np. "Triceps" = 3 głowy razem).
  // Liczymy tylko mięśnie główne ćwiczenia.
  const serieMiesni = {};
  cw.forEach(t => {
    const c = znajdzCwiczenie(t.cwiczenie);
    if (!c) return;
    grupyMiesni(c.glowne).forEach(g => (serieMiesni[g] = (serieMiesni[g] || 0) + t.serie));
  });
  delete serieMiesni.Cardio; // cardio pokazujemy na sylwetce, ale nie w rankingu
  const ranking = Object.entries(serieMiesni).sort((a, b) => b[1] - a[1]);
  const max = ranking.length ? ranking[0][1] : 1;

  const opcje = { day: "numeric", month: "short" };
  const od = new Date(dni[0] + "T12:00").toLocaleDateString("pl-PL", opcje);
  const doo = new Date(dni[6] + "T12:00").toLocaleDateString("pl-PL", opcje);

  box.innerHTML = `
    <h2>Tydzień ${od} – ${doo}</h2>
    <div class="kafelki">
      <div><b>${dniZTreningiem}</b><small>treningi</small></div>
      <div><b>${cw.length}</b><small>ćwiczenia</small></div>
      <div><b>${serieRazem}</b><small>serie</small></div>
    </div>
    <p class="pominiete">Kliknij dzień w kalendarzu, żeby podsumować inny tydzień.</p>`;

  // Dane z zegarka za cały tydzień (tylko jeśli są)
  const zt = zegarekTygodnia(dni);
  if (zt.dni > 0) {
    const k = document.createElement("div");
    k.className = "kafelki zegarek-kafelki";
    k.innerHTML = `
      <div><b>${zt.kcal.toLocaleString("pl-PL")}</b><small>kcal</small></div>
      <div><b>${zt.min}</b><small>minut</small></div>
      <div><b>${zt.hr || "–"}</b><small>śr. tętno</small></div>`;
    box.appendChild(k);
  }

  box.appendChild(postepTygodnia(dni, cw));

  // Kropki pon–nd: zielona = był trening
  const kropki = document.createElement("div");
  kropki.className = "kropki";
  ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"].forEach((nazwa, i) => {
    const k = document.createElement("span");
    if (dzienTreningowy(dni[i])) k.className = "byl";
    k.textContent = nazwa;
    kropki.appendChild(k);
  });
  box.appendChild(kropki);

  const cialo = document.createElement("div");
  cialo.className = "cialo";
  rysujCialo(cialo, cw.map(t => t.cwiczenie));
  box.appendChild(cialo);

  if (ranking.length) {
    const h = document.createElement("h2");
    h.textContent = "Serie na mięsień";
    box.appendChild(h);
    ranking.forEach(([grupa, serie]) => {
      const wiersz = document.createElement("div");
      wiersz.className = "pasek";
      const kolor = kolorGrupy(grupa);
      wiersz.innerHTML = `
        <span>${grupa}</span>
        <div><i style="width:${(serie / max) * 100}%;background:${kolor}"></i></div>
        <b>${serie}</b>`;
      box.appendChild(wiersz);
    });

    // Mięśnie, które w ogóle nie pracowały (ani jako główne, ani pomocnicze)
    const pomocnicze = grupyMiesni(miesnieCwiczen(cw.map(t => t.cwiczenie)).dodatkowe);
    const pominiete = grupyMiesni(Object.keys(MIESNIE))
      .filter(g => g !== "Cardio" && !serieMiesni[g] && !pomocnicze.includes(g));
    if (pominiete.length) {
      const p = document.createElement("p");
      p.className = "pominiete";
      p.textContent = "Nietrenowane w tym tygodniu: " + pominiete.join(", ");
      box.appendChild(p);
    }
  }
}

// =====================================================
// POSTĘP WZGLĘDEM POPRZEDNIEGO TYGODNIA
// Tonaż = suma (powtórzenia × kg) ze wszystkich serii – ile łącznie "przerzuciłeś".
// Rekordy = największy ciężar w każdym ćwiczeniu, porównany z tygodniem wcześniej.
// =====================================================
function tonaz(lista) {
  return lista.reduce((suma, t) => suma + listaSerii(t).reduce((s, x) => s + x.powt * x.kg, 0), 0);
}

// Największy ciężar dla każdego ćwiczenia: { "Przysiad ze sztangą": 100, ... }
function maxCiezary(lista) {
  const wynik = {};
  lista.forEach(t => {
    if (t.ciezar > 0) wynik[t.cwiczenie] = Math.max(wynik[t.cwiczenie] || 0, t.ciezar);
  });
  return wynik;
}

// Zielony plus / czerwony minus, np. "+5 kg (+12%)"
// neutralnie = true -> bez kolorów (np. tętno: wyższe nie znaczy lepsze)
function zmiana(teraz, przed, jednostka = "", neutralnie = false) {
  const roznica = Math.round((teraz - przed) * 10) / 10;
  const el = document.createElement("span");
  el.className = "zmiana " + (roznica === 0 ? "zero" : neutralnie ? "neutral" : roznica > 0 ? "plus" : "minus");
  let tekst = (roznica > 0 ? "+" : "") + roznica.toLocaleString("pl-PL") + jednostka;
  if (przed > 0 && roznica !== 0) {
    const proc = Math.round((roznica / przed) * 100);
    tekst += ` (${proc > 0 ? "+" : ""}${proc}%)`;
  }
  el.textContent = roznica === 0 ? "bez zmian" : tekst;
  return el;
}

function postepTygodnia(dni, cw) {
  // Ta sama długość tygodnia, tylko 7 dni wcześniej
  const poprzedni = dni.map(d => {
    const x = new Date(d + "T12:00");
    x.setDate(x.getDate() - 7);
    return format(x);
  });
  const cwPrzed = treningi.filter(t => poprzedni.includes(t.data));
  const ztTeraz = zegarekTygodnia(dni);
  const ztPrzed = zegarekTygodnia(poprzedni);

  const box = document.createElement("div");
  box.className = "postep";
  const h = document.createElement("h2");
  h.textContent = "Postęp vs poprzedni tydzień";
  box.appendChild(h);

  if (cwPrzed.length === 0 && ztPrzed.dni === 0) {
    const p = document.createElement("p");
    p.className = "pominiete";
    p.textContent = "Brak treningów w poprzednim tygodniu – nie ma z czym porównać.";
    box.appendChild(p);
    return box;
  }

  // Wiersze ogólne: tonaż, serie, liczba treningów
  const dniTren = lista => lista.filter(dzienTreningowy).length;
  const serie = lista => lista.reduce((s, t) => s + t.serie, 0);
  const wiersze = [
    ["Podniesione kg (tonaż)", tonaz(cw), tonaz(cwPrzed), " kg"],
    ["Serie", serie(cw), serie(cwPrzed), ""],
    ["Treningi", dniTren(dni), dniTren(poprzedni), ""],
  ];
  // Wiersze z zegarka – tylko gdy w obu tygodniach są dane do porównania
  if (ztTeraz.dni > 0 && ztPrzed.dni > 0) {
    wiersze.push(
      ["⌚ Spalone kcal", ztTeraz.kcal, ztPrzed.kcal, " kcal"],
      ["⌚ Czas treningów", ztTeraz.min, ztPrzed.min, " min"],
    );
    if (ztTeraz.hr && ztPrzed.hr) wiersze.push(["⌚ Średnie tętno", ztTeraz.hr, ztPrzed.hr, " bpm", true]);
  }
  wiersze.forEach(([nazwa, teraz, przed, j, neutralnie]) => {
    const w = document.createElement("div");
    w.className = "wiersz-postep";
    w.innerHTML = `<span>${nazwa}</span><b>${teraz.toLocaleString("pl-PL")}${j}</b>`;
    w.appendChild(zmiana(teraz, przed, j, neutralnie));
    box.appendChild(w);
  });

  // Rekordy ciężaru w ćwiczeniach robionych w obu tygodniach
  const teraz = maxCiezary(cw);
  const przed = maxCiezary(cwPrzed);
  const wspolne = Object.keys(teraz).filter(n => przed[n]);
  if (wspolne.length) {
    const h3 = document.createElement("h2");
    h3.textContent = "Maks. ciężar w ćwiczeniach";
    box.appendChild(h3);
    // Najpierw największe skoki w górę
    wspolne.sort((a, b) => (teraz[b] - przed[b]) - (teraz[a] - przed[a]));
    wspolne.forEach(n => {
      const w = document.createElement("div");
      w.className = "wiersz-postep";
      const nazwa = document.createElement("span");
      nazwa.textContent = n;
      const kg = document.createElement("b");
      kg.textContent = `${przed[n]} → ${teraz[n]} kg`;
      w.append(nazwa, kg, zmiana(teraz[n], przed[n], " kg"));
      box.appendChild(w);
    });
  }
  return box;
}

// =====================================================
// DANE Z APPLE WATCH
// Dane przysyła skrót na iPhonie prosto do bazy (zegarek.js, krok 19).
// Tu tylko je pokazujemy i pozwalamy poprawić ręcznie.
// =====================================================
const POLA_ZEGARKA = [
  // klucz, podpis, jednostka
  ["kcal", "Spalone", "kcal"],
  ["min", "Czas", "min"],
  ["hr", "Śr. tętno", "bpm"],
  ["hrmax", "Maks. tętno", "bpm"],
];

// "450,7" albo "450.7" -> 451. Pusty / dziwny tekst -> null
function liczba(tekst) {
  if (tekst == null || tekst === "") return null;
  const n = parseFloat(String(tekst).replace(",", ".").replace(/[^\d.]/g, ""));
  return isFinite(n) && n > 0 ? Math.round(n) : null;
}

// Sumy i średnie z zegarka dla listy dat (tydzień)
function zegarekTygodnia(dni) {
  const wpisy = dni.map(zegarekDnia).filter(Boolean);
  const ztetnem = wpisy.filter(z => z.hr);
  return {
    dni: wpisy.length,
    kcal: wpisy.reduce((s, z) => s + (z.kcal || 0), 0),
    min: wpisy.reduce((s, z) => s + (z.min || 0), 0),
    hr: ztetnem.length ? Math.round(ztetnem.reduce((s, z) => s + z.hr, 0) / ztetnem.length) : 0,
  };
}

// 4 kafelki: kcal, minuty, średnie i maks. tętno
function kafelkiZegarka(z) {
  const box = document.createElement("div");
  box.className = "kafelki zegarek-kafelki cztery";
  POLA_ZEGARKA.forEach(([klucz, podpis, jedn]) => {
    const d = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = z[klucz] ? z[klucz].toLocaleString("pl-PL") : "–";
    const s = document.createElement("small");
    s.textContent = `${podpis} (${jedn})`;
    d.append(b, s);
    box.appendChild(d);
  });
  return box;
}

// Sekcja „Apple Watch” w zakładce Trening: kafelki + ręczna edycja
const zegarekDiv = document.getElementById("zegarek");
let edycjaZegarka = false;

function pokazZegarek() {
  const data = poleData.value;
  const z = zegarek[data];
  zegarekDiv.innerHTML = "";
  // Wyłączony Apple Watch = cała sekcja (z nagłówkiem) znika
  document.getElementById("zegarek-sekcja").hidden = !zegarekWlaczony();
  if (!zegarekWlaczony()) return;

  if (!edycjaZegarka) {
    if (z) zegarekDiv.appendChild(kafelkiZegarka(z));
    const btn = document.createElement("button");
    btn.className = "link";
    btn.textContent = z ? "✏️ Popraw dane z zegarka" : "⌚ Wpisz dane z zegarka ręcznie";
    btn.addEventListener("click", () => { edycjaZegarka = true; pokazZegarek(); });
    zegarekDiv.appendChild(btn);
    return;
  }

  // Formularz ręcznego wpisu (zapasowy sposób, gdy skrót nie zadziała)
  const form = document.createElement("div");
  form.className = "zegarek-form";
  POLA_ZEGARKA.forEach(([klucz, podpis, jedn]) => {
    const label = document.createElement("label");
    label.textContent = `${podpis} (${jedn})`;
    const input = document.createElement("input");
    input.type = "number";
    input.inputMode = "numeric";
    input.min = "0";
    input.dataset.klucz = klucz;
    if (z && z[klucz]) input.value = z[klucz];
    label.appendChild(input);
    form.appendChild(label);
  });

  const przyciski = document.createElement("div");
  przyciski.className = "przyciski";
  const anuluj = document.createElement("button");
  anuluj.className = "drugi";
  anuluj.textContent = z ? "Usuń" : "Anuluj";
  anuluj.addEventListener("click", () => {
    if (z) { delete zegarek[data]; zapisz(); }
    edycjaZegarka = false;
    pokazZegarek();
  });
  const ok = document.createElement("button");
  ok.className = "przycisk";
  ok.textContent = "Zapisz";
  ok.addEventListener("click", () => {
    const nowe = {};
    form.querySelectorAll("input").forEach(i => {
      const n = liczba(i.value);
      if (n) nowe[i.dataset.klucz] = n;
    });
    if (Object.keys(nowe).length) zegarek[data] = nowe;
    else delete zegarek[data];
    zapisz();
    edycjaZegarka = false;
    pokazZegarek();
  });
  przyciski.append(anuluj, ok);
  form.appendChild(przyciski);
  zegarekDiv.appendChild(form);
}

poleData.addEventListener("change", () => { edycjaZegarka = false; pokazZegarek(); });

// Krótki komunikat na górze ekranu, znika sam po kilku sekundach
function komunikat(tekst) {
  const el = document.createElement("div");
  el.className = "komunikat";
  el.textContent = tekst;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add("znika"), 4000);
  setTimeout(() => el.remove(), 4600);
}

// Start
// (Krok 20: usunięty stary import z linku „?kcal=…” – dane przychodzą teraz przez skrót i bazę)
odswiezTrening();
