// =====================================================
// ZAPISANE TRENINGI (krok 18)
//
// Każdy dzień może mieć nazwę, np. "Plecy" (zapis w nazwyDni – patrz app.js).
// Gdy wpiszesz nazwę, której już używałeś, pokazuje się lista ćwiczeń
// z OSTATNIEGO treningu o tej nazwie. Klikasz ćwiczenie, a w formularzu
// wpisują się jego serie z ostatniego razu (kg × powt.). Zmieniasz, co chcesz
// (progres, gorszy dzień), i klikasz zwykłe „Dodaj”. Każde ćwiczenie osobno.
// =====================================================
const nazwaPole = document.getElementById("nazwa-treningu");
const nazwyPodp = document.getElementById("nazwy-podp");
const planBox = document.getElementById("plan");
 
// plan = { nazwa, zDnia, auto } – trening, z którego bierzemy listę ćwiczeń
// Krok 22: plan może też mieć gotową listę ćwiczeń (trening z kodu od znajomego):
//          { nazwa, lista: [{ cwiczenie, szczegoly, w }], ikona, opis, kod }
let plan = null;
let wybraneZPlanu = null;  // nazwa ćwiczenia ostatnio klikniętego na liście
let planZamkniety = null;  // data, na której ktoś zamknął listę (żeby sama się nie otwierała)
 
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
 
// Otwiera listę ćwiczeń z ostatniego treningu o tej nazwie
function wczytajTrening(nazwa, auto = false) {
  const z = treningDokladnie(nazwa);
  if (!z) return;
  if (!auto) nazwaPole.value = z.nazwa;
  plan = { nazwa: z.nazwa, zDnia: z.data, auto };
  wybraneZPlanu = null;
  planZamkniety = null;
  rysujPlan();
  if (!auto) planBox.scrollIntoView({ behavior: "smooth", block: "start" });
}
 
function zamknijPlan() {
  plan = null;
  planBox.classList.remove("obcy");
  planBox.hidden = true;
  planBox.innerHTML = "";
}
 
// -----------------------------------------------------
// Pole „Nazwa treningu”
// -----------------------------------------------------
function zapiszNazweDnia() {
  const data = poleData.value;
  // Krok 22: wpisano kod treningu (np. K7M-P2Q), a nie nazwę – wczytujemy trening z kodu
  if (typeof kodZTekstu === "function" && kodZTekstu(nazwaPole.value) && !treningDokladnie(nazwaPole.value)) {
    wczytajKod(kodZTekstu(nazwaPole.value));
    return;
  }
  const z = treningDokladnie(nazwaPole.value);
  const nazwa = z ? z.nazwa : nazwaPole.value.trim(); // "plecy" -> "Plecy", jak wcześniej
  if (z) nazwaPole.value = z.nazwa;
  if ((nazwyDni[data] || "") === nazwa) return;
  if (nazwa) nazwyDni[data] = nazwa;
  else delete nazwyDni[data];
  zapisz();
}
 
// Wywoływane z odswiezTrening() (app.js): po zmianie daty, po dodaniu ćwiczenia itd.
function pokazNazweDnia() {
  const data = poleData.value;
  // nie nadpisujemy tego, co ktoś właśnie wpisuje
  if (document.activeElement !== nazwaPole) nazwaPole.value = nazwyDni[data] || "";
  // Dzień ma nazwę, której już używałeś? Lista ćwiczeń otwiera się sama.
  const z = treningDokladnie(nazwaPole.value);
  if (z && planZamkniety !== data && (!plan || normNazwa(plan.nazwa) !== normNazwa(z.nazwa))) {
    plan = { nazwa: z.nazwa, zDnia: z.data, auto: true };
  } else if (!z && plan && plan.auto) {
    plan = null;
  }
  if (plan) rysujPlan();
  else zamknijPlan();
  if (typeof pokazUdostepnijDzien === "function") pokazUdostepnijDzien(); // kody.js
}
 
function pokazNazwyPodp() {
  nazwyPodp.innerHTML = "";
  const tekst = nazwaPole.value.trim();
  // Krok 22: wygląda na kod treningu? Na górze: „Wczytaj trening z kodu”
  if (typeof podpowiedzKodu === "function") podpowiedzKodu(tekst);
  const lista = tekst ? treningiONazwie(tekst) : zapisaneTreningi();
  // Wpisano już dokładnie tę nazwę i lista jest otwarta – nie ma czego podpowiadać
  if (plan && lista.length === 1 && normNazwa(lista[0].nazwa) === normNazwa(tekst)) return;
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
  if (z && (!plan || normNazwa(plan.nazwa) !== normNazwa(z.nazwa))) {
    wczytajTrening(z.nazwa, true); // wpisałeś nazwę, której już używałeś -> od razu lista ćwiczeń
  } else if (!z && plan && plan.auto) {
    zamknijPlan(); // pisze dalej ("Plecy B") – chowamy listę
  }
  pokazNazwyPodp();
});
 
// -----------------------------------------------------
// Lista ćwiczeń z ostatniego treningu
// -----------------------------------------------------
function el(tag, klasa, tekst) {
  const e = document.createElement(tag);
  if (klasa) e.className = klasa;
  if (tekst != null) e.textContent = tekst;
  return e;
}
 
function rysujPlan() {
  if (!plan) return zamknijPlan();
  planBox.hidden = false;
  planBox.innerHTML = "";
 
  const dzis = poleData.value;
  const zrobione = new Set(cwiczeniaDnia(dzis).map(t => t.cwiczenie.toLowerCase()));
  const cwiczenia = plan.lista || cwiczeniaDnia(plan.zDnia);
  const ileZrobionych = cwiczenia.filter(t => zrobione.has(t.cwiczenie.toLowerCase())).length;
  planBox.classList.toggle("obcy", !!plan.lista);
 
  const gora = el("div", "plan-gora");
  const tytul = el("div");
  tytul.append(el("b", "", `${plan.ikona || "📋"} ${plan.nazwa}`),
    el("small", "", `${plan.lista ? plan.opis : "Ostatnio " + krotkaData(plan.zDnia)} · dodane ${ileZrobionych}/${cwiczenia.length}`));
  const akcje = el("div", "plan-akcje");
  // Krok 22: swój zapisany trening można udostępnić kodem
  if (!plan.lista && typeof udostepnijTrening === "function") {
    const u = el("button", "plan-udostepnij", "🔗 Kod");
    u.type = "button";
    u.title = "Udostępnij ten trening kodem";
    const { nazwa, zDnia } = plan;
    u.addEventListener("click", () => udostepnijTrening(nazwa, zDnia));
    akcje.appendChild(u);
  }
  const x = el("button", "plan-zamknij", "✕");
  x.type = "button";
  x.title = "Schowaj listę";
  x.addEventListener("click", () => { planZamkniety = dzis; zamknijPlan(); });
  akcje.appendChild(x);
  gora.append(tytul, akcje);
  planBox.appendChild(gora);
  planBox.appendChild(el("p", "plan-wskazowka", plan.wskazowka ||
    "Kliknij ćwiczenie: serie z ostatniego razu wpiszą się niżej. Zmień, jeśli jest progres, i kliknij „Dodaj”."));
 
  const ul = el("ul", "plan-lista");
  cwiczenia.forEach(t => {
    const li = el("li");
    const dodane = zrobione.has(t.cwiczenie.toLowerCase());
    if (dodane) li.classList.add("dodane");
    if (wybraneZPlanu === t.cwiczenie && !dodane) li.classList.add("wybrane");
    const opis = el("div", "opis");
    const tekst = el("div");
    tekst.append(el("b", "", t.cwiczenie), el("small", "", t.opis || opisSerii(t))); // opis: np. "4 × 8–10" z planu
    opis.append(ikonaCwiczenia(t.cwiczenie), tekst);
    li.append(opis, el("span", "plan-stan", dodane ? "✓" : "＋"));
    li.addEventListener("click", () => {
      // Krok 22: ćwiczenie własne znajomego, którego nie masz? Dopisujemy je do „Moich ćwiczeń”
      // (z jego mięśniami), żeby sylwetka i podsumowania wiedziały, co pracowało.
      if (t.w && !znajdzCwiczenie(t.cwiczenie)) {
        wlasne.push({ nazwa: t.cwiczenie, partia: t.w.partia, glowne: t.w.glowne, dodatkowe: t.w.dodatkowe });
        zapiszWlasne();
      }
      wybraneZPlanu = t.cwiczenie;
      wypelnijFormularz(t.cwiczenie, listaSerii(t));
      rysujPlan();
      document.getElementById("formularz").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    ul.appendChild(li);
  });
  planBox.appendChild(ul);
}
 
pokazNazweDnia();
 