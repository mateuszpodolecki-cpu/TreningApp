// =====================================================
// ZAPISANE TRENINGI (krok 18)
//
// Każdy dzień może mieć nazwę, np. "Plecy" (zapis w nazwyDni – patrz app.js).
// Gdy wpiszesz nazwę, której już używałeś, aplikacja bierze OSTATNI trening
// o tej nazwie i wstawia go jako „szkic”: ćwiczenia z seriami (kg × powt.).
// W szkicu możesz zmienić ciężary, usunąć ćwiczenie albo dodać nowe z listy,
// a potem jednym przyciskiem dodać wszystko do wybranego dnia.
// Dopóki nie klikniesz „Dodaj”, nic się nie zapisuje.
// =====================================================
const nazwaPole = document.getElementById("nazwa-treningu");
const nazwyPodp = document.getElementById("nazwy-podp");
const szkicBox = document.getElementById("szkic");
 
// szkic = { nazwa, zDnia, auto, zmieniony, cw: [{ cwiczenie, serie: [{ kg: "80", powt: "8" }] }] }
let szkic = null;
 
// "  Plecy  B " -> "plecy b" (bez wielkich liter i polskich znaków)
function normNazwa(s) {
  return bezOgonkow((s || "").trim()).replace(/\s+/g, " ");
}
 
// Wszystkie nazwy treningów, które mają zapisane ćwiczenia (poza wybranym dniem).
// Najświeższe na górze: [{ nazwa, data, ile }]
function zapisaneTreningi() {
  const dzis = poleData.value;
  const wynik = {};
  Object.entries(nazwyDni).forEach(([data, nazwa]) => {
    if (!nazwa || data === dzis) return;
    const ile = cwiczeniaDnia(data).length;
    if (!ile) return;
    const k = normNazwa(nazwa);
    if (!wynik[k] || wynik[k].data < data) wynik[k] = { nazwa, data, ile };
  });
  return Object.values(wynik).sort((a, b) => (a.data < b.data ? 1 : -1));
}
 
// Zapisane treningi pasujące do wpisanego tekstu ("ple" -> "Plecy")
function treningiONazwie(tekst) {
  const q = normNazwa(tekst);
  if (q.length < 2) return [];
  return zapisaneTreningi().filter(z => normNazwa(z.nazwa).includes(q))
    .sort((a, b) => normNazwa(b.nazwa).startsWith(q) - normNazwa(a.nazwa).startsWith(q));
}
 
// Dokładnie ta nazwa (np. wpisane "plecy" = zapisane "Plecy")
function treningDokladnie(tekst) {
  const q = normNazwa(tekst);
  return q ? zapisaneTreningi().find(z => normNazwa(z.nazwa) === q) : null;
}
 
// Serie z zapisanego wpisu -> wiersze do edycji
function serieDoEdycji(t) {
  return listaSerii(t).map(s => ({ kg: s.kg ? String(s.kg) : "", powt: String(s.powt) }));
}
 
// Ostatnie serie danego ćwiczenia (żeby nowe ćwiczenie w szkicu nie było puste)
function ostatnieSerie(nazwa) {
  const n = nazwa.toLowerCase();
  const ost = treningi.filter(t => t.cwiczenie.toLowerCase() === n)
    .sort((a, b) => (a.data === b.data ? a.id - b.id : a.data < b.data ? -1 : 1)).pop();
  return ost ? serieDoEdycji(ost) : [{ kg: "", powt: "" }, { kg: "", powt: "" }, { kg: "", powt: "" }];
}
 
// Wczytuje ostatni trening o tej nazwie do szkicu
function wczytajTrening(nazwa, auto = false) {
  const z = treningDokladnie(nazwa);
  if (!z) return;
  nazwaPole.value = z.nazwa;
  szkic = {
    nazwa: z.nazwa,
    zDnia: z.data,
    auto,
    zmieniony: false,
    cw: cwiczeniaDnia(z.data).map(t => ({ cwiczenie: t.cwiczenie, serie: serieDoEdycji(t) })),
  };
  rysujSzkic();
  if (!auto) szkicBox.scrollIntoView({ behavior: "smooth", block: "start" });
}
 
function zamknijSzkic() {
  szkic = null;
  szkicBox.hidden = true;
  szkicBox.innerHTML = "";
}
 
// -----------------------------------------------------
// Pole „Nazwa treningu”
// -----------------------------------------------------
function zapiszNazweDnia() {
  const data = poleData.value;
  const nazwa = nazwaPole.value.trim();
  if ((nazwyDni[data] || "") === nazwa) return;
  if (nazwa) nazwyDni[data] = nazwa;
  else delete nazwyDni[data];
  zapisz();
}
 
// Wywoływane z odswiezTrening() (app.js) – np. po zmianie daty
function pokazNazweDnia() {
  // nie nadpisujemy tego, co ktoś właśnie wpisuje
  if (document.activeElement !== nazwaPole) nazwaPole.value = nazwyDni[poleData.value] || "";
  // inna data na przycisku „Dodaj do…” (bez przerysowania, żeby nie zgubić wpisywanych liczb)
  const btn = document.getElementById("szkic-dodaj");
  if (szkic && btn) btn.textContent = `✅ Dodaj do ${krotkaData(poleData.value)}`;
}
 
function pokazNazwyPodp() {
  nazwyPodp.innerHTML = "";
  const tekst = nazwaPole.value.trim();
  const lista = tekst ? treningiONazwie(tekst) : zapisaneTreningi();
  // Jeśli wpisano już dokładnie tę nazwę, a szkic jest otwarty – nie ma czego podpowiadać
  if (szkic && lista.length === 1 && normNazwa(lista[0].nazwa) === normNazwa(tekst)) return;
  lista.slice(0, 8).forEach(z => {
    const li = document.createElement("li");
    li.className = "zapisany-trening";
    const t = document.createElement("span");
    t.textContent = "📋 " + z.nazwa;
    const s = document.createElement("small");
    s.textContent = `${z.ile} ćw. · ostatnio ${krotkaData(z.data)}`;
    li.append(t, s);
    li.addEventListener("mousedown", e => {
      e.preventDefault();
      nazwyPodp.innerHTML = "";
      nazwaPole.blur();
      wczytajTrening(z.nazwa);
      zapiszNazweDnia();
    });
    nazwyPodp.appendChild(li);
  });
}
 
nazwaPole.addEventListener("focus", pokazNazwyPodp);
nazwaPole.addEventListener("blur", () => setTimeout(() => (nazwyPodp.innerHTML = ""), 150));
nazwaPole.addEventListener("change", zapiszNazweDnia);
nazwaPole.addEventListener("keydown", e => { if (e.key === "Enter") nazwaPole.blur(); });
nazwaPole.addEventListener("input", () => {
  const z = treningDokladnie(nazwaPole.value);
  if (z && (!szkic || normNazwa(szkic.nazwa) !== normNazwa(z.nazwa))) {
    // Wpisałeś nazwę, której już używałeś -> od razu podstawiamy ostatni trening
    const zachowaj = nazwaPole.value;
    wczytajTrening(z.nazwa, true);
    nazwaPole.value = zachowaj; // nie poprawiamy pisowni w trakcie pisania
  } else if (!z && szkic && szkic.auto && !szkic.zmieniony) {
    zamknijSzkic(); // pisze dalej ("Plecy B") – chowamy nieruszony szkic
  }
  pokazNazwyPodp();
});
 
// -----------------------------------------------------
// Szkic treningu (edycja przed dodaniem)
// -----------------------------------------------------
function el(tag, klasa, tekst) {
  const e = document.createElement(tag);
  if (klasa) e.className = klasa;
  if (tekst != null) e.textContent = tekst;
  return e;
}
 
function rysujSzkic() {
  if (!szkic) return zamknijSzkic();
  szkicBox.hidden = false;
  szkicBox.innerHTML = "";
 
  const gora = el("div", "szkic-gora");
  gora.append(el("b", "", "📋 " + szkic.nazwa));
  gora.append(el("small", "", `Ostatni trening z ${krotkaData(szkic.zDnia)}. Popraw ciężary i powtórzenia, ` +
    "usuń albo dodaj ćwiczenia i kliknij „Dodaj”."));
  szkicBox.appendChild(gora);
 
  if (!szkic.cw.length) szkicBox.appendChild(el("p", "pominiete", "Brak ćwiczeń – dodaj coś z listy niżej."));
 
  szkic.cw.forEach((c, i) => {
    const karta = el("div", "szkic-cw");
    const naglowek = el("div", "szkic-naglowek");
    const opis = el("div", "opis");
    const tekst = el("div");
    tekst.append(el("b", "", c.cwiczenie));
    opis.append(ikonaCwiczenia(c.cwiczenie), tekst);
    const usun = el("button", "usun", "✕");
    usun.type = "button";
    usun.title = "Usuń ćwiczenie z tego treningu";
    usun.addEventListener("click", () => { szkic.cw.splice(i, 1); szkic.zmieniony = true; rysujSzkic(); });
    const akcje = el("div", "akcje");
    akcje.append(gwiazdkaUlubione(c.cwiczenie), usun);
    naglowek.append(opis, akcje);
    karta.appendChild(naglowek);
 
    let kgWyzej = "";
    c.serie.forEach((s, j) => {
      const w = el("div", "seria szkic-seria");
      w.append(el("span", "", `${j + 1}.`));
      const kg = el("input", "kg");
      Object.assign(kg, { type: "number", inputMode: "decimal", step: "0.5", min: "0", value: s.kg });
      kg.placeholder = kgWyzej || "kg";
      if (s.kg !== "") kgWyzej = s.kg;
      const powt = el("input", "powt");
      Object.assign(powt, { type: "number", inputMode: "numeric", step: "1", min: "1", value: s.powt, placeholder: "powt." });
      kg.addEventListener("input", () => { s.kg = kg.value; szkic.zmieniony = true; });
      powt.addEventListener("input", () => { s.powt = powt.value; szkic.zmieniony = true; });
      const x = el("button", "usun-serie", "✕");
      x.type = "button";
      x.title = "Usuń serię";
      x.addEventListener("click", () => { c.serie.splice(j, 1); szkic.zmieniony = true; rysujSzkic(); });
      w.append(kg, el("i", "", "×"), powt, x);
      karta.appendChild(w);
    });
 
    if (c.serie.length < MAX_SERII) {
      const plus = el("button", "szkic-plus", "＋ seria");
      plus.type = "button";
      plus.addEventListener("click", () => {
        const ost = c.serie[c.serie.length - 1];
        c.serie.push({ kg: ost ? ost.kg : "", powt: ost ? ost.powt : "" }); // kopia ostatniej serii
        szkic.zmieniony = true;
        rysujSzkic();
      });
      karta.appendChild(plus);
    }
    szkicBox.appendChild(karta);
  });
 
  // Dodawanie ćwiczenia z listy (ta sama wyszukiwarka co wyżej, ulubione na górze)
  const szukajBox = el("div", "podpowiedzi-box");
  const szukaj = el("input");
  szukaj.placeholder = "➕ Dodaj ćwiczenie z listy…";
  szukaj.autocomplete = "off";
  const ul = el("ul", "lista-podp");
  const pokaz = () => {
    ul.innerHTML = "";
    const tekst = szukaj.value.trim();
    let wyniki;
    if (!tekst) wyniki = ulubione.map(n => znajdzCwiczenie(n)).filter(Boolean);
    else {
      const w = szukajCwiczen(tekst);
      wyniki = [...w.filter(c => czyUlubione(c.nazwa)), ...w.filter(c => !czyUlubione(c.nazwa))];
    }
    if (!tekst && wyniki.length) ul.appendChild(el("li", "naglowek-podp", "⭐ Twoje ulubione"));
    wyniki.slice(0, 30).forEach(c => {
      const li = el("li", czyUlubione(c.nazwa) ? "ulub" : "");
      const s = el("small", "", opisMiesni(c.glowne));
      li.append(ikonaCwiczenia(c.nazwa), el("span", "", c.nazwa), s, gwiazdkaUlubione(c.nazwa, pokaz));
      li.addEventListener("mousedown", () => {
        szkic.cw.push({ cwiczenie: c.nazwa, serie: ostatnieSerie(c.nazwa) });
        szkic.zmieniony = true;
        rysujSzkic();
      });
      ul.appendChild(li);
    });
  };
  szukaj.addEventListener("input", pokaz);
  szukaj.addEventListener("focus", pokaz);
  szukaj.addEventListener("blur", () => setTimeout(() => (ul.innerHTML = ""), 150));
  szukajBox.append(szukaj, ul);
  szkicBox.appendChild(szukajBox);
 
  const blad = el("p", "blad");
  blad.id = "szkic-blad";
  szkicBox.appendChild(blad);
 
  const przyciski = el("div", "przyciski");
  const anuluj = el("button", "drugi", "Anuluj");
  anuluj.type = "button";
  anuluj.addEventListener("click", zamknijSzkic);
  const dodaj = el("button", "przycisk", `✅ Dodaj do ${krotkaData(poleData.value)}`);
  dodaj.type = "button";
  dodaj.id = "szkic-dodaj";
  dodaj.addEventListener("click", dodajSzkic);
  przyciski.append(anuluj, dodaj);
  szkicBox.appendChild(przyciski);
}
 
// Zapisuje szkic jako ćwiczenia wybranego dnia (ten sam format co zwykły formularz)
function dodajSzkic() {
  const blad = document.getElementById("szkic-blad");
  const nowe = [];
  for (const c of szkic.cw) {
    const serie = [];
    let kgWyzej = 0;
    for (let j = 0; j < c.serie.length; j++) {
      const s = c.serie[j];
      const powt = Math.round(Number(s.powt) || 0);
      const kg = s.kg === "" ? kgWyzej : Math.max(0, Number(s.kg) || 0); // puste kg = jak seria wyżej
      if (s.kg !== "") kgWyzej = kg;
      if (powt <= 0) {
        if (s.kg !== "") return (blad.textContent = `${c.cwiczenie}, seria ${j + 1}: wpisz liczbę powtórzeń.`);
        continue;
      }
      serie.push([powt, kg]);
    }
    if (serie.length) nowe.push({ cwiczenie: c.cwiczenie, serie });
  }
  if (!nowe.length) return (blad.textContent = "Wpisz powtórzenia w co najmniej jednym ćwiczeniu.");
 
  const data = poleData.value;
  const start = Date.now();
  nowe.forEach(({ cwiczenie, serie }, i) => {
    treningi.push({
      id: start + i, // każde ćwiczenie musi mieć inny numer
      data,
      cwiczenie,
      serie: serie.length,
      powt: Math.max(...serie.map(s => s[0])),
      ciezar: Math.max(...serie.map(s => s[1])),
      szczegoly: serie,
    });
  });
  nazwyDni[data] = szkic.nazwa;
  const nazwa = szkic.nazwa;
  zapisz();
  zamknijSzkic();
  odswiezTrening();
  pokazOstatnio();
  komunikat(`✅ Dodano trening „${nazwa}” (${nowe.length} ćw.)`);
  document.getElementById("lista").scrollIntoView({ behavior: "smooth", block: "start" });
}
 
pokazNazweDnia();
 