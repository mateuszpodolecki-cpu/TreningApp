// =====================================================
// WYSZUKIWARKA ĆWICZEŃ
// Rozumie:
//  - nazwy ćwiczeń i ich inne nazwy (także angielskie: "bench", "rdl", "pull up"),
//  - mięśnie i partie, także potocznie ("dupa" -> pośladki, "bica" -> biceps, "ława" -> wyciskanie na ławce),
//  - brak polskich znaków ("zolnierskie") i literówki ("wyciksanie", "bicpes"),
//  - różne końcówki ("ławka", "ławce", "ławy").
// =====================================================
 
// Małe litery, bez polskich znaków: "Ławce" -> "lawce"
function bezOgonkow(s) {
  return s.toLowerCase().replace(/ł/g, "l").normalize("NFD").replace(/[̀-ͯ]/g, "");
}
 
// Słowa, które pomijamy w szukaniu ("wyciskanie NA ławce")
const POMIJANE = new Set(["na", "z", "ze", "w", "we", "do", "od", "i", "o", "po", "pod", "nad", "za", "przy", "dla"]);
 
function slowaTekstu(tekst) {
  return bezOgonkow(tekst).split(/[^a-z0-9]+/).filter(s => s && !POMIJANE.has(s));
}
 
// Prosty "rdzeń" słowa: odcinamy typowe polskie końcówki ("ławce", "ławka", "ława" -> "law")
const KONCOWKI = ["ami", "ach", "ego", "emu", "owi", "ych", "ymi", "iem", "ow", "om", "ie", "ce", "ka", "ki", "ke", "ek", "ej", "ym", "em", "a", "e", "i", "y", "o", "u"];
function rdzen(s) {
  for (const k of KONCOWKI) {
    if (s.length - k.length >= 3 && s.endsWith(k)) return s.slice(0, -k.length);
  }
  return s;
}
 
// Ile zmian (literówek) dzieli dwa słowa – zamiana sąsiednich liter liczy się jako 1
function odleglosc(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const koszt = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + koszt);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }
  return d[a.length][b.length];
}
 
// Jak dobrze wpisane słowo q pasuje do słowa t (0 = wcale)
function dopasowanie(q, t) {
  if (t === q) return 3;
  if (q.length >= 2 && t.startsWith(q)) return 2.5;
  const rq = rdzen(q);
  if (rq.length >= 3 && rq === rdzen(t)) return 2.2;
  if (q.length < 4) return 0;
  const limit = q.length >= 7 ? 2 : 1;
  if (odleglosc(q, t) <= limit) return 1.5;
  // literówka w początku dłuższego słowa: "wycsk" -> "wyciskanie"
  if (t.length > q.length && odleglosc(q, t.slice(0, q.length)) <= limit) return 1.2;
  return 0;
}
 
// Najlepsze dopasowanie słowa q w liście słów
function najlepsze(q, slowa) {
  let max = 0;
  for (const t of slowa) {
    const w = dopasowanie(q, t);
    if (w > max) max = w;
    if (max === 3) break;
  }
  return max;
}
 
// Słowa opisujące mięsień: nazwa + grupa + słowa potoczne
function slowaMiesnia(id) {
  const m = MIESNIE[id];
  return slowaTekstu(`${m.nazwa} ${m.grupa} ${m.slowa}`);
}
 
// Indeks: dla każdego ćwiczenia osobno słowa z nazwy, z innych nazw, z partii i z każdego mięśnia głównego.
// Budujemy raz na listę ćwiczeń.
let indeks = null, indeksDla = null;
function indeksCwiczen() {
  if (indeksDla === CWICZENIA) return indeks;
  indeksDla = CWICZENIA;
  indeks = CWICZENIA.map(c => {
    const p = PARTIE[c.partia] || PARTIE.inne;
    return {
      c,
      nazwa: bezOgonkow(c.nazwa),
      slowaNazwy: slowaTekstu(c.nazwa),
      slowaInne: slowaTekstu(c.slowa || ""),
      slowaPartii: slowaTekstu(p.nazwa + " " + p.slowa),
      miesnie: c.glowne.map(slowaMiesnia),
    };
  });
  return indeks;
}
 
// Dopasowanie po mięśniach: im bardziej ćwiczenie skupia się na szukanym mięśniu, tym wyżej.
// Np. "dupa": hip thrust (tylko pośladek) jest wyżej niż martwy ciąg (pośladek + plecy + tył uda).
function punktyMiesni(q, w) {
  let best = 0, ile = 0;
  w.miesnie.forEach(s => {
    const p = najlepsze(q, s);
    if (p > best + 0.01) { best = p; ile = 1; }
    else if (p > 0 && Math.abs(p - best) <= 0.01) ile++;
  });
  const skupienie = w.miesnie.length ? ile / w.miesnie.length : 0;
  // Cała partia ("nogi", "klata", "plecy") – pokazujemy wszystkie ćwiczenia z niej, w kolejności z listy
  const partia = najlepsze(q, w.slowaPartii);
  return Math.max(best * (0.55 + 0.3 * skupienie), partia === 3 ? 3.1 : partia * 0.6);
}
 
// Zwraca ćwiczenia pasujące do tekstu, najlepsze na górze
function szukajCwiczen(tekst) {
  const calosc = bezOgonkow(tekst.trim());
  const slowa = slowaTekstu(tekst);
  if (!calosc) return [];
  const wyniki = [];
  indeksCwiczen().forEach((w, i) => {
    let punkty = 0;
    let poNazwie = 0;
    if (slowa.length === 0) {
      if (!w.nazwa.includes(calosc)) return;
    } else {
      for (const q of slowa) {
        const n = Math.max(najlepsze(q, w.slowaNazwy), najlepsze(q, w.slowaInne) * 0.75);
        const m = punktyMiesni(q, w);
        if (n === 0 && m === 0) return; // każde wpisane słowo musi gdzieś pasować
        punkty += Math.max(n, m);
        if (n >= m) poNazwie++;
      }
    }
    // Premia za kawałek nazwy (krótkie słowa jak "nogi" pomijamy – to raczej partia)
    if (calosc.length < 5) {}
    else if (w.nazwa.startsWith(calosc)) punkty += 6;
    else if (w.nazwa.includes(calosc)) punkty += 4;
    wyniki.push({ c: w.c, punkty, poNazwie, i });
  });
  wyniki.sort((a, b) => b.punkty - a.punkty || b.poNazwie - a.poNazwie || a.i - b.i);
  return wyniki.map(w => w.c);
}
 
// Zwraca mięśnie pasujące do tekstu ("dupa" -> 3 pośladkowe + napinacz), pogrupowane
function szukajMiesni(tekst) {
  const slowa = slowaTekstu(tekst);
  if (!slowa.length) return [];
  return Object.keys(MIESNIE).filter(id => {
    if (id === "serce") return false;
    const s = slowaMiesnia(id);
    // tylko pewne trafienia (całe słowo albo ta sama końcówka), żeby "przys" nie pokazywało "przyśrodkowej"
    return slowa.every(q => s.some(t => t === q || (rdzen(q).length >= 3 && rdzen(q) === rdzen(t))));
  });
}
 