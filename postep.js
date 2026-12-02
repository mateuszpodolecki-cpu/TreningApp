// =====================================================
// ZAKŁADKA POSTĘP – wykres jednego ćwiczenia w czasie
//
// Jeden punkt = jeden dzień (jeśli tego dnia ćwiczenie było wpisane 2 razy,
// serie się sumują). Do wyboru, co pokazuje wykres:
//   Ciężar      – największy ciężar tego dnia (kg)
//   Serie       – ile serii
//   Powtórzenia – suma powtórzeń ze wszystkich serii
// Wykres to zwykły SVG rysowany ręcznie – bez żadnych bibliotek.
// =====================================================
const MIARY = {
  ciezar: { nazwa: "Ciężar",      opis: "Największy ciężar w dniu", jedn: " kg", z: d => d.maxKg },
  serie:  { nazwa: "Serie",       opis: "Liczba serii w dniu",      jedn: "",    z: d => d.serie },
  powt:   { nazwa: "Powtórzenia", opis: "Suma powtórzeń w dniu",    jedn: "",    z: d => d.powt },
};
const ZAKRESY = { m1: ["1 mies.", 31], m3: ["3 mies.", 92], rok: ["Rok", 366], all: ["Wszystko", Infinity] };
 
let postepCw = null;          // nazwa wybranego ćwiczenia
let postepMiara = "ciezar";
let postepZakres = "all";
 
const postepSelect = document.getElementById("postep-cw");
postepSelect.addEventListener("change", () => { postepCw = postepSelect.value; rysujPostep(); });
 
// Wywoływane z listy ćwiczeń (przycisk 📈)
function otworzPostep(nazwa) {
  postepCw = nazwa;
  document.querySelector('nav button[data-tab="tab-postep"]').click();
  window.scrollTo(0, 0);
}
 
// Ćwiczenia, które kiedykolwiek wpisano – najpierw te robione ostatnio
function cwiczeniaZHistorii() {
  const ostatnio = {};
  const ile = {};
  treningi.forEach(t => {
    const n = t.cwiczenie;
    if (!ostatnio[n] || t.data > ostatnio[n]) ostatnio[n] = t.data;
    ile[n] = (ile[n] || 0) + 1;
  });
  return Object.keys(ostatnio)
    .sort((a, b) => (ostatnio[a] === ostatnio[b] ? a.localeCompare(b, "pl") : ostatnio[a] < ostatnio[b] ? 1 : -1))
    .map(n => ({ nazwa: n, ile: ile[n] }));
}
 
// Dni z danym ćwiczeniem: [{ data, serie: [{powt, kg}], maxKg, serie, powt }]
function historiaCwiczenia(nazwa) {
  const dni = {};
  treningi
    .filter(t => t.cwiczenie === nazwa)
    .sort((a, b) => a.id - b.id)
    .forEach(t => (dni[t.data] = (dni[t.data] || []).concat(listaSerii(t))));
  return Object.keys(dni).sort().map(data => {
    const s = dni[data];
    return {
      data,
      lista: s,
      maxKg: Math.max(0, ...s.map(x => x.kg)),
      serie: s.length,
      powt: s.reduce((suma, x) => suma + x.powt, 0),
    };
  });
}
 
function pokazPostep() {
  const lista = cwiczeniaZHistorii();
  postepSelect.innerHTML = "";
  if (!lista.length) {
    postepSelect.hidden = true;
    document.getElementById("postep-tresc").innerHTML =
      `<p class="pominiete">Dodaj pierwsze ćwiczenie w zakładce Trening, a tu pojawi się wykres postępu.</p>`;
    return;
  }
  postepSelect.hidden = false;
  if (!postepCw || !lista.some(c => c.nazwa === postepCw)) postepCw = lista[0].nazwa;
  lista.forEach(c => {
    const o = document.createElement("option");
    o.value = c.nazwa;
    o.textContent = `${c.nazwa} (${c.ile}×)`;
    postepSelect.appendChild(o);
  });
  postepSelect.value = postepCw;
  rysujPostep();
}
 
// Rząd przycisków-pigułek (miara albo zakres)
function pigulki(opcje, aktywna, poKliknieciu) {
  const box = document.createElement("div");
  box.className = "pigulki";
  Object.entries(opcje).forEach(([klucz, podpis]) => {
    const b = document.createElement("button");
    b.textContent = podpis;
    if (klucz === aktywna) b.className = "wl";
    b.addEventListener("click", () => poKliknieciu(klucz));
    box.appendChild(b);
  });
  return box;
}
 
function dataKrotko(data, rok = false) {
  return new Date(data + "T12:00").toLocaleDateString("pl-PL",
    rok ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });
}
 
function rysujPostep() {
  const box = document.getElementById("postep-tresc");
  box.innerHTML = "";
 
  const miary = {};
  Object.entries(MIARY).forEach(([k, m]) => (miary[k] = m.nazwa));
  box.appendChild(pigulki(miary, postepMiara, k => { postepMiara = k; rysujPostep(); }));
 
  const zakresy = {};
  Object.entries(ZAKRESY).forEach(([k, z]) => (zakresy[k] = z[0]));
  const zak = pigulki(zakresy, postepZakres, k => { postepZakres = k; rysujPostep(); });
  zak.classList.add("male");
  box.appendChild(zak);
 
  const m = MIARY[postepMiara];
  const odDnia = new Date();
  odDnia.setDate(odDnia.getDate() - ZAKRESY[postepZakres][1]);
  const wszystkie = historiaCwiczenia(postepCw);
  const dni = isFinite(ZAKRESY[postepZakres][1]) ? wszystkie.filter(d => d.data >= format(odDnia)) : wszystkie;
 
  if (!dni.length) {
    const p = document.createElement("p");
    p.className = "pominiete";
    p.textContent = "Brak treningów tego ćwiczenia w wybranym okresie.";
    box.appendChild(p);
    return;
  }
 
  const wartosci = dni.map(m.z);
  const pierwsza = wartosci[0];
  const ostatnia = wartosci[wartosci.length - 1];
  const rekord = Math.max(...wartosci);
 
  // 3 kafelki: ostatnio, rekord, zmiana od początku okresu
  const kafelki = document.createElement("div");
  kafelki.className = "kafelki";
  const kafelek = (wartosc, podpis) => {
    const d = document.createElement("div");
    const b = document.createElement("b");
    if (wartosc instanceof Node) b.appendChild(wartosc); else b.textContent = wartosc;
    const s = document.createElement("small");
    s.textContent = podpis;
    d.append(b, s);
    return d;
  };
  kafelki.append(
    kafelek(liczbaPL(ostatnia) + m.jedn, "ostatnio"),
    kafelek(liczbaPL(rekord) + m.jedn, "rekord"),
    kafelek(dni.length > 1 ? zmiana(ostatnia, pierwsza, m.jedn) : "–", "od początku"),
  );
  box.appendChild(kafelki);
 
  const tytul = document.createElement("p");
  tytul.className = "wykres-tytul";
  tytul.textContent = `${m.opis}${m.jedn ? " (kg)" : ""}`;
  box.appendChild(tytul);
  box.appendChild(wykres(dni, m));
 
  // Tabela: każdy dzień i jego serie (najnowsze na górze)
  const h = document.createElement("h2");
  h.textContent = "Historia";
  box.appendChild(h);
  const ul = document.createElement("ul");
  ul.className = "historia";
  [...dni].reverse().forEach(d => {
    const li = document.createElement("li");
    const lewa = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = dataKrotko(d.data, true);
    const s = document.createElement("small");
    s.textContent = d.lista.map(x => (x.kg ? `${liczbaPL(x.kg)} kg × ${x.powt}` : `${x.powt} powt.`)).join(" · ");
    lewa.append(b, s);
    const prawa = document.createElement("b");
    prawa.className = "wartosc";
    prawa.textContent = liczbaPL(m.z(d)) + m.jedn;
    if (m.z(d) === rekord) prawa.textContent += " 🏆";
    li.append(lewa, prawa);
    ul.appendChild(li);
  });
  box.appendChild(ul);
}
 
// -----------------------------------------------------
// Wykres liniowy (SVG). Oś X = prawdziwe daty (przerwy między treningami widać),
// oś Y = zaokrąglone „ładne” liczby. Dotknij punkt, żeby zobaczyć szczegóły.
// -----------------------------------------------------
function ladnyKrok(zakres, ile) {
  const surowy = zakres / ile;
  const potega = Math.pow(10, Math.floor(Math.log10(surowy)));
  const ulamek = surowy / potega;
  return (ulamek <= 1 ? 1 : ulamek <= 2 ? 2 : ulamek <= 2.5 ? 2.5 : ulamek <= 5 ? 5 : 10) * potega;
}
 
function wykres(dni, m) {
  const W = 340, H = 210;
  const L = 38, R = 14, T = 16, B = 26; // marginesy na podpisy osi
  const SVG = "http://www.w3.org/2000/svg";
  const el = (tag, atr, tekst) => {
    const e = document.createElementNS(SVG, tag);
    Object.entries(atr).forEach(([k, v]) => e.setAttribute(k, v));
    if (tekst != null) e.textContent = tekst;
    return e;
  };
 
  const czas = d => new Date(d.data + "T12:00").getTime();
  const wart = dni.map(m.z);
  let min = Math.min(...wart), max = Math.max(...wart);
  // Serie i powtórzenia od zera (małe liczby), ciężar – z zapasem wokół danych
  if (postepMiara !== "ciezar" || min === max) min = Math.min(0, min);
  if (min === max) max = min + 1;
  const krok = ladnyKrok(max - min, 4);
  min = Math.floor(min / krok) * krok;
  max = Math.ceil(max / krok) * krok;
  if (max - min < krok * 2) max = min + krok * 2;
 
  const t0 = czas(dni[0]), t1 = czas(dni[dni.length - 1]);
  const x = d => (t1 === t0 ? L + (W - L - R) / 2 : L + ((czas(d) - t0) / (t1 - t0)) * (W - L - R));
  const y = v => T + (1 - (v - min) / (max - min)) * (H - T - B);
 
  const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "wykres", role: "img",
    "aria-label": `${m.opis}: od ${liczbaPL(wart[0])} do ${liczbaPL(wart[wart.length - 1])}${m.jedn}` });
 
  // Linie siatki + podpisy osi Y
  for (let v = min; v <= max + krok / 2; v += krok) {
    svg.appendChild(el("line", { x1: L, x2: W - R, y1: y(v), y2: y(v), class: "siatka" }));
    svg.appendChild(el("text", { x: L - 6, y: y(v) + 4, class: "os", "text-anchor": "end" }, liczbaPL(v)));
  }
  // Podpisy osi X: pierwsza i ostatnia data (+ środkowa przy dłuższym okresie)
  const podpisyX = dni.length === 1 ? [dni[0]] : dni.length > 4 ? [dni[0], dni[Math.floor((dni.length - 1) / 2)], dni[dni.length - 1]] : [dni[0], dni[dni.length - 1]];
  podpisyX.forEach((d, i) => {
    const kotwica = dni.length === 1 ? "middle" : i === 0 ? "start" : i === podpisyX.length - 1 ? "end" : "middle";
    svg.appendChild(el("text", { x: x(d), y: H - 6, class: "os", "text-anchor": kotwica }, dataKrotko(d.data)));
  });
 
  // Linia
  if (dni.length > 1) {
    const sciezka = dni.map((d, i) => `${i ? "L" : "M"}${x(d).toFixed(1)},${y(m.z(d)).toFixed(1)}`).join(" ");
    svg.appendChild(el("path", { d: sciezka, class: "linia" }));
  }
 
  // Punkty (przy wielu dniach mniejsze)
  const r = dni.length > 40 ? 2.5 : 4;
  const rekord = Math.max(...wart);
  // Rekord (żółty) – tylko ostatni dzień z najlepszym wynikiem, żeby nie świeciło pół wykresu
  const dzienRekordu = [...dni].reverse().find(d => m.z(d) === rekord);
  dni.forEach(d => {
    svg.appendChild(el("circle", { cx: x(d), cy: y(m.z(d)), r, class: "punkt" + (d === dzienRekordu ? " rekord" : "") }));
  });
 
  // Wartość przy ostatnim punkcie (jedyny podpis na wykresie – resztę pokazuje dymek)
  const ost = dni[dni.length - 1];
  if (dni.length > 1) {
  const yOst = y(m.z(ost));
  svg.appendChild(el("text", {
    x: x(ost) - (dni.length > 1 ? 4 : 0), y: yOst < T + 14 ? yOst + 18 : yOst - 10,
    class: "wartosc-ost", "text-anchor": dni.length > 1 ? "end" : "middle",
  }, liczbaPL(m.z(ost)) + m.jedn));
  }
 
  // Zaznaczenie po dotknięciu: pionowa linia + większy punkt
  const pion = el("line", { y1: T, y2: H - B, class: "pion", visibility: "hidden" });
  const akt = el("circle", { r: 6, class: "punkt aktywny", visibility: "hidden" });
  svg.append(pion, akt);
 
  const kontener = document.createElement("div");
  kontener.className = "wykres-box";
  const dymek = document.createElement("div");
  dymek.className = "dymek";
  dymek.hidden = true;
  kontener.append(svg, dymek);
 
  // Dotknięcie / najechanie: wybieramy najbliższy dzień w poziomie
  function pokaz(e) {
    const p = svg.getBoundingClientRect();
    const px = ((e.clientX - p.left) / p.width) * W;
    let najblizszy = dni[0];
    dni.forEach(d => { if (Math.abs(x(d) - px) < Math.abs(x(najblizszy) - px)) najblizszy = d; });
    const cx = x(najblizszy), cy = y(m.z(najblizszy));
    pion.setAttribute("x1", cx); pion.setAttribute("x2", cx);
    akt.setAttribute("cx", cx); akt.setAttribute("cy", cy);
    pion.setAttribute("visibility", "visible"); akt.setAttribute("visibility", "visible");
 
    dymek.innerHTML = "";
    const b = document.createElement("b");
    b.textContent = `${liczbaPL(m.z(najblizszy))}${m.jedn}`;
    const d1 = document.createElement("span");
    d1.textContent = dataKrotko(najblizszy.data, true);
    const d2 = document.createElement("small");
    d2.textContent = najblizszy.lista.map(s => (s.kg ? `${liczbaPL(s.kg)} kg × ${s.powt}` : `${s.powt} powt.`)).join(" · ");
    dymek.append(d1, b, d2);
    dymek.hidden = false;
    // Dymek po tej stronie punktu, gdzie jest więcej miejsca
    const lewo = (cx / W) * 100;
    dymek.style.left = lewo > 55 ? "auto" : `calc(${lewo}% + 10px)`;
    dymek.style.right = lewo > 55 ? `calc(${100 - lewo}% + 10px)` : "auto";
  }
  function schowaj() {
    pion.setAttribute("visibility", "hidden");
    akt.setAttribute("visibility", "hidden");
    dymek.hidden = true;
  }
  svg.addEventListener("pointermove", pokaz);
  svg.addEventListener("pointerdown", pokaz);
  svg.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") schowaj(); });
  return kontener;
}
 