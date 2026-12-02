// =====================================================
// WŁASNE ĆWICZENIA
// Użytkownik podaje nazwę i klika mięśnie: 1× główny, 2× pomocniczy, 3× wyłącz.
// Zapis w localStorage ("wlasne") – patrz zapiszWlasne() w cwiczenia.js.
// =====================================================
const wlasneBox = document.getElementById("wlasne");
const wlasneNazwa = document.getElementById("wlasne-nazwa");
const wlasneBlad = document.getElementById("wlasne-blad");
 
let wybor = {};        // { triceps: "g", kl_s: "p", ... }  g = główny, p = pomocniczy
let edytowane = null;  // nazwa ćwiczenia, które edytujemy (null = nowe)
 
document.getElementById("moje-cwiczenia").addEventListener("click", () => {
  if (wlasneBox.hidden) otworzWlasne();
  else wlasneBox.hidden = true;
});
document.getElementById("wlasne-anuluj").addEventListener("click", () => (wlasneBox.hidden = true));
document.getElementById("wlasne-zapisz").addEventListener("click", zapiszCwiczenie);
 
// Otwiera panel. nazwa – podpowiedziana nazwa, cw – ćwiczenie do edycji
function otworzWlasne(nazwa = "", cw = null) {
  edytowane = cw ? cw.nazwa : null;
  wybor = {};
  if (cw) {
    cw.glowne.forEach(m => (wybor[m] = "g"));
    cw.dodatkowe.forEach(m => (wybor[m] = "p"));
  }
  wlasneNazwa.value = cw ? cw.nazwa : nazwa;
  document.getElementById("wlasne-tytul").textContent = cw ? "Edytuj ćwiczenie" : "Nowe ćwiczenie";
  wlasneBlad.textContent = "";
  wlasneBox.hidden = false;
  pokazListeWlasnych();
  pokazWybor();
  wlasneBox.scrollIntoView({ behavior: "smooth" });
}
 
// Kolejne kliknięcie: brak -> główny -> pomocniczy -> brak
function przelacz(id) {
  if (!wybor[id]) wybor[id] = "g";
  else if (wybor[id] === "g") wybor[id] = "p";
  else delete wybor[id];
  pokazWybor();
}
 
function wybraneMiesnie() {
  const ids = Object.keys(wybor);
  return {
    glowne: ids.filter(id => wybor[id] === "g"),
    dodatkowe: ids.filter(id => wybor[id] === "p"),
  };
}
 
// Rysuje "chipy" z mięśniami pogrupowane po partiach + podgląd na sylwetce
function pokazWybor() {
  const box = document.getElementById("wlasne-miesnie");
  box.innerHTML = "";
  Object.keys(PARTIE).filter(p => p !== "inne").forEach(partia => {
    const grupa = document.createElement("div");
    grupa.className = "grupa";
    grupa.innerHTML = `<small>${PARTIE[partia].ikona} ${PARTIE[partia].nazwa}</small>`;
    const chipy = document.createElement("div");
    chipy.className = "chipy";
    grupa.appendChild(chipy);
    Object.keys(MIESNIE).filter(id => MIESNIE[id].partia === partia).forEach(id => {
      const chip = document.createElement("button");
      chip.className = "chip";
      chip.textContent = MIESNIE[id].nazwa;
      const kolor = PARTIE[partia].kolor;
      if (wybor[id] === "g") { chip.classList.add("g"); chip.style.background = kolor; }
      if (wybor[id] === "g") chip.style.borderColor = kolor;
      if (wybor[id] === "p") {
        chip.classList.add("p");
        chip.style.borderColor = kolor;
        chip.style.background = kolor + "33"; // ten sam kolor, ale przezroczysty
      }
      chip.addEventListener("click", () => przelacz(id));
      chipy.appendChild(chip);
    });
    box.appendChild(grupa);
  });
 
  const podglad = document.getElementById("wlasne-podglad");
  rysujMiesnie(podglad, wybraneMiesnie(), "Kliknij mięsień na sylwetce albo na liście wyżej");
  // Kliknięcie w mięsień na sylwetce też go przełącza
  podglad.querySelectorAll("[data-miesien]").forEach(el =>
    el.addEventListener("click", () => przelacz(el.dataset.miesien))
  );
}
 
function zapiszCwiczenie() {
  const nazwa = wlasneNazwa.value.trim();
  const { glowne, dodatkowe } = wybraneMiesnie();
 
  // Sprawdzamy dane
  if (!nazwa) return (wlasneBlad.textContent = "Podaj nazwę ćwiczenia.");
  if (glowne.length === 0) return (wlasneBlad.textContent = "Zaznacz co najmniej jeden mięsień główny.");
  const istnieje = znajdzCwiczenie(nazwa);
  if (istnieje && istnieje.nazwa !== edytowane) {
    return (wlasneBlad.textContent = "Ćwiczenie o tej nazwie już jest na liście.");
  }
 
  // Partia (ikona i kolor) = partia pierwszego mięśnia głównego
  const nowe = { nazwa, partia: MIESNIE[glowne[0]].partia, glowne, dodatkowe };
 
  if (edytowane) {
    wlasne = wlasne.map(w => (w.nazwa === edytowane ? nowe : w));
    // Zmieniona nazwa? Poprawiamy ją też w zapisanych treningach
    if (edytowane !== nazwa) {
      treningi.forEach(t => { if (t.cwiczenie === edytowane) t.cwiczenie = nazwa; });
      zapisz();
    }
  } else {
    wlasne.push(nowe);
  }
  zapiszWlasne();
 
  // Jeśli dodawaliśmy z pola "ćwiczenie", od razu je tam wpisujemy
  if (!edytowane) poleCw.value = nazwa;
  wlasneBox.hidden = true;
  odswiezTrening();
}
 
function pokazListeWlasnych() {
  const ul = document.getElementById("wlasne-lista");
  ul.innerHTML = "";
  document.getElementById("wlasne-lista-tytul").hidden = wlasne.length === 0;
  wlasne.forEach(w => {
    const li = document.createElement("li");
    const opis = document.createElement("div");
    opis.className = "opis";
    const tekst = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = w.nazwa;
    const s = document.createElement("small");
    s.textContent = opisMiesni(w.glowne);
    tekst.append(b, s);
    opis.append(ikonaCwiczenia(w.nazwa), tekst);
 
    const przyciski = document.createElement("div");
    const edytuj = document.createElement("button");
    edytuj.className = "edytuj";
    edytuj.textContent = "✎";
    edytuj.addEventListener("click", () => otworzWlasne("", w));
    const usun = document.createElement("button");
    usun.textContent = "✕";
    usun.addEventListener("click", () => {
      if (!confirm(`Usunąć „${w.nazwa}”? Zapisane treningi zostaną, ale bez mięśni na sylwetce.`)) return;
      wlasne = wlasne.filter(x => x.nazwa !== w.nazwa);
      zapiszWlasne();
      if (edytowane === w.nazwa) otworzWlasne();
      else pokazListeWlasnych();
      odswiezTrening();
    });
    przyciski.append(edytuj, usun);
 
    li.append(opis, przyciski);
    ul.appendChild(li);
  });
}
 