// =====================================================
// ZAKŁADKA „PLANY” (krok 23)
//
// 1. Wybierasz, ile dni w tygodniu trenujesz (3–6).
// 2. Widzisz pasujące plany (dane w plany.js). Klikasz plan.
// 3. Widzisz cały tydzień: dni, ćwiczenia, serie × powtórzenia, mięśnie i serie na partię.
// 4. „▶ Ćwicz to dziś” przenosi trening do zakładki Trening jako listę ćwiczeń
//    (jak zapisany trening „Plecy”): klikasz ćwiczenie, wpisujesz ciężar, „Dodaj”.
// =====================================================
const planyTresc = document.getElementById("plany-tresc");
const DNI_TYG = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];
 
let planyDni = Number(localStorage.getItem("planyDni")) || 3;
let otwartyPlan = null;     // id planu albo null = lista planów
let wersjaPlanu = null;     // "m" / "k" – tylko dla planu z wersją dla kobiet
 
function nowy(tag, klasa, tekst) {
  const e = document.createElement(tag);
  if (klasa) e.className = klasa;
  if (tekst != null) e.textContent = tekst;
  return e;
}
 
// Treningi planu (plan FBW WK ma osobną wersję dla kobiet)
function treningiPlanu(p, wersja) {
  return Array.isArray(p.treningi) ? p.treningi : p.treningi[wersja] || p.treningi.m;
}
 
// Ile serii tygodniowo dostaje każda grupa mięśni.
// Mięśnie główne ćwiczenia = cała seria, pomocnicze = pół serii (tak liczą badania nad objętością).
function seriePlanu(p, wersja) {
  const tr = treningiPlanu(p, wersja);
  const wynik = {};
  p.tydzien.forEach(i => {
    if (i == null) return;
    tr[i].cw.forEach(([nazwa, serie]) => {
      const c = znajdzCwiczenie(nazwa);
      if (!c) return;
      const glowne = grupyMiesni(c.glowne);
      glowne.forEach(g => (wynik[g] = (wynik[g] || 0) + serie));
      grupyMiesni(c.dodatkowe).filter(g => !glowne.includes(g)).forEach(g => (wynik[g] = (wynik[g] || 0) + serie / 2));
    });
  });
  delete wynik.Cardio;
  return wynik;
}
 
function pokazPlany() {
  planyTresc.innerHTML = "";
  if (otwartyPlan) return pokazPlan(PLANY.find(p => p.id === otwartyPlan));
 
  planyTresc.appendChild(nowy("p", "plany-pytanie", "Ile dni w tygodniu trenujesz?"));
  const wybor = nowy("div", "dni-wybor");
  [3, 4, 5, 6].forEach(n => {
    const b = nowy("button", n === planyDni ? "wybrany" : "", "");
    b.type = "button";
    b.append(nowy("b", "", n), nowy("small", "", "dni"));
    b.addEventListener("click", () => {
      planyDni = n;
      localStorage.setItem("planyDni", n);
      pokazPlany();
    });
    wybor.appendChild(b);
  });
  planyTresc.appendChild(wybor);
 
  PLANY.filter(p => p.dni === planyDni).forEach(p => {
    const karta = nowy("button", "plan-karta");
    karta.type = "button";
    const gora = nowy("div", "plan-karta-gora");
    gora.append(nowy("b", "", p.nazwa), nowy("span", "tag", p.poziom));
    karta.append(gora, nowy("p", "", p.krotko), miniTydzien(p));
    if (p.wk) karta.appendChild(nowy("span", "tag wk", "📘 z ebooka WK"));
    karta.addEventListener("click", () => {
      otwartyPlan = p.id;
      wersjaPlanu = plecUzytkownika();
      pokazPlany();
      window.scrollTo(0, 0);
    });
    planyTresc.appendChild(karta);
  });
 
  planyTresc.appendChild(zasadyIZrodla());
}
 
// Pn Wt Śr... z zaznaczonymi dniami treningowymi
function miniTydzien(p, tr) {
  const box = nowy("div", "mini-tydzien");
  p.tydzien.forEach((i, d) => {
    const s = nowy("span", i == null ? "" : "tak", DNI_TYG[d]);
    if (tr && i != null) s.title = tr[i].nazwa;
    box.appendChild(s);
  });
  return box;
}
 
function zasadyIZrodla() {
  const box = nowy("details", "plany-zasady");
  box.appendChild(nowy("summary", "", "📚 Na czym opierają się te plany?"));
  ZASADY_PLANOW.forEach(([ikona, tytul, tekst]) => {
    const w = nowy("p", "zasada");
    w.append(nowy("span", "", ikona), nowy("b", "", tytul + " – "), document.createTextNode(tekst));
    box.appendChild(w);
  });
  box.appendChild(nowy("p", "zrodla-tytul", "Źródła"));
  const ul = nowy("ul", "zrodla");
  ZRODLA_PLANOW.forEach(([tekst, link]) => {
    const li = nowy("li");
    const a = nowy("a", "", tekst);
    a.href = link;
    a.target = "_blank";
    a.rel = "noopener";
    li.appendChild(a);
    ul.appendChild(li);
  });
  box.appendChild(ul);
  box.appendChild(nowy("p", "zrodla-uwaga",
    "To ogólne plany dla zdrowych osób. Ćwiczenia możesz wymieniać na podobne (ta sama partia), " +
    "jeśli czegoś nie ma na siłowni albo coś boli."));
  return box;
}
 
function pokazPlan(p) {
  if (!p) { otwartyPlan = null; return pokazPlany(); }
  const tr = treningiPlanu(p, wersjaPlanu);
 
  const wstecz = nowy("button", "plany-wstecz", "‹ Wszystkie plany");
  wstecz.type = "button";
  wstecz.addEventListener("click", () => { otwartyPlan = null; pokazPlany(); window.scrollTo(0, 0); });
  planyTresc.appendChild(wstecz);
 
  planyTresc.appendChild(nowy("h2", "plan-tytul", p.nazwa));
  const tagi = nowy("div", "tagi");
  tagi.append(nowy("span", "tag", `${p.dni} dni w tygodniu`), nowy("span", "tag", p.poziom));
  if (p.wk) tagi.appendChild(nowy("span", "tag wk", "📘 z ebooka WK"));
  planyTresc.append(tagi, nowy("p", "plan-opis", p.opis));
 
  // Plan z dwiema wersjami (kobiety / mężczyźni)
  if (!Array.isArray(p.treningi)) {
    const w = nowy("div", "wersja-planu");
    [["m", "👨 Wersja dla mężczyzn"], ["k", "👩 Wersja dla kobiet"]].forEach(([kod, tekst]) => {
      const b = nowy("button", kod === wersjaPlanu ? "wybrany" : "", tekst);
      b.type = "button";
      b.addEventListener("click", () => { wersjaPlanu = kod; pokazPlany(); });
      w.appendChild(b);
    });
    planyTresc.appendChild(w);
  }
 
  // Tydzień: który dzień jaki trening
  planyTresc.appendChild(nowy("h2", "", "Twój tydzień"));
  const tydzien = nowy("div", "plan-tydzien");
  p.tydzien.forEach((i, d) => {
    const k = nowy("div", i == null ? "wolne" : "trening");
    k.append(nowy("b", "", DNI_TYG[d]), nowy("small", "", i == null ? "wolne" : tr[i].nazwa));
    tydzien.appendChild(k);
  });
  planyTresc.appendChild(tydzien);
  if (p.zmianaTygodnia) planyTresc.appendChild(nowy("p", "plan-uwaga", "🔄 " + p.zmianaTygodnia));
  planyTresc.appendChild(nowy("p", "plan-uwaga", "Dni tygodnia to tylko przykład – ważne, żeby między treningami tych samych partii był dzień przerwy."));
 
  // Każdy trening osobno
  tr.forEach((t, i) => {
    const dni = p.tydzien.map((x, d) => (x === i ? DNI_TYG[d] : null)).filter(Boolean).join(", ");
    const karta = nowy("div", "plan-dzien");
    const gora = nowy("div", "plan-dzien-gora");
    const tytul = nowy("div");
    tytul.append(nowy("b", "", t.nazwa), nowy("small", "", `${dni} · ${t.cw.length} ćw. · ${t.cw.reduce((s, c) => s + c[1], 0)} serii`));
    gora.appendChild(tytul);
    karta.appendChild(gora);
 
    const ul = nowy("ul", "plan-cwiczenia");
    t.cw.forEach(([nazwa, serie, powt, uwaga]) => {
      const li = nowy("li");
      const opis = nowy("div", "opis");
      const tekst = nowy("div");
      tekst.appendChild(nowy("b", "", nazwa));
      if (uwaga) tekst.appendChild(nowy("small", "", uwaga));
      opis.append(ikonaCwiczenia(nazwa), tekst);
      li.append(opis, nowy("span", "serie-powt", `${serie} × ${powt}`));
      ul.appendChild(li);
    });
    karta.appendChild(ul);
 
    const start = nowy("button", "przycisk", "▶ Ćwicz to dziś");
    start.type = "button";
    start.addEventListener("click", () => cwiczDzis(p, t));
    karta.appendChild(start);
    planyTresc.appendChild(karta);
  });
 
  // Mięśnie i serie na partię w tygodniu
  planyTresc.appendChild(nowy("h2", "", "Mięśnie w tym planie (cały tydzień)"));
  const cialo = nowy("div", "cialo");
  const wszystkie = [];
  p.tydzien.forEach(i => { if (i != null) tr[i].cw.forEach(c => wszystkie.push(c[0])); });
  rysujCialo(cialo, wszystkie);
  planyTresc.appendChild(cialo);
 
  const serie = Object.entries(seriePlanu(p, wersjaPlanu)).sort((a, b) => b[1] - a[1]);
  if (serie.length) {
    planyTresc.appendChild(nowy("h2", "", "Serie na partię w tygodniu"));
    const max = Math.max(20, serie[0][1]);
    serie.forEach(([grupa, ile]) => {
      const w = nowy("div", "pasek");
      w.appendChild(nowy("span", "", grupa));
      const tor = nowy("div");
      const i = nowy("i");
      i.style.width = (ile / max) * 100 + "%";
      i.style.background = kolorGrupy(grupa);
      tor.appendChild(i);
      w.append(tor, nowy("b", "", liczbaPL(ile)));
      planyTresc.appendChild(w);
    });
    planyTresc.appendChild(nowy("p", "pominiete",
      "Pomocnicze mięśnie liczone jako pół serii. Cel dla większości partii: ok. 10–20 serii tygodniowo " +
      "(początkujący mogą mniej). Małe mięśnie (np. biceps) dużo pracują też w ćwiczeniach wielostawowych."));
  }
 
  const prog = nowy("div", "plan-progresja");
  prog.append(nowy("b", "", "📈 Jak robić postępy"), nowy("p", "", p.progresja));
  planyTresc.appendChild(prog);
 
  planyTresc.appendChild(zasadyIZrodla());
}
 
// Przenosi trening z planu do zakładki Trening (lista ćwiczeń jak przy zapisanym treningu)
function cwiczDzis(p, t) {
  const lista = t.cw.map(([nazwa, serie, powt, uwaga]) => ({
    cwiczenie: nazwa,
    // w formularzu: tyle wierszy, ile serii, z powtórzeniami (dolna granica). Ciężar wpisujesz sam.
    szczegoly: Array.from({ length: serie }, () => [parseInt(powt, 10) || 0, 0]),
    opis: `${serie} × ${powt}` + (uwaga ? ` · ${uwaga}` : ""),
  }));
  document.querySelector('nav button[data-tab="tab-trening"]').click();
  const dzien = poleData.value;
  // Dzień dostaje nazwę treningu (np. „Push”), chyba że ma już inną nazwę i ćwiczenia
  if (!nazwyDni[dzien] || !cwiczeniaDnia(dzien).length) {
    nazwyDni[dzien] = t.nazwa;
    zapisz();
  }
  nazwaPole.value = nazwyDni[dzien];
  plan = {
    nazwa: t.nazwa, lista, auto: false, ikona: "🗓️",
    opis: `Plan: ${p.nazwa}`,
    wskazowka: "Kliknij ćwiczenie: serie i powtórzenia wpiszą się niżej. Wpisz swój ciężar (pod nazwą widać, ile było ostatnio) i kliknij „Dodaj”.",
  };
  wybraneZPlanu = null;
  planZamkniety = null;
  rysujPlan();
  window.scrollTo(0, 0);
}
 
document.querySelector('nav button[data-tab="tab-plany"]').addEventListener("click", pokazPlany);
pokazPlany();
 