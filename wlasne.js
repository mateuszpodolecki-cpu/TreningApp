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
let wybraneZdj = null; // krok 24: id zdjęcia z bazy albo "data:..." (własne zdjęcie)

document.getElementById("moje-cwiczenia").addEventListener("click", () => {
  if (wlasneBox.hidden) otworzWlasne();
  else wlasneBox.hidden = true;
});
document.getElementById("wlasne-anuluj").addEventListener("click", () => {
  wlasneBox.hidden = true;
  czekaNaWlasne = false;
});
document.getElementById("wlasne-zapisz").addEventListener("click", zapiszCwiczenie);

// Otwiera panel. nazwa – podpowiedziana nazwa, cw – ćwiczenie do edycji
function otworzWlasne(nazwa = "", cw = null) {
  edytowane = cw ? cw.nazwa : null;
  wybor = {};
  if (cw) {
    cw.glowne.forEach(m => (wybor[m] = "g"));
    cw.dodatkowe.forEach(m => (wybor[m] = "p"));
  }
  wybraneZdj = cw ? zdjeciaWlasne[cw.nazwa] || null : null;
  document.getElementById("wlasne-galeria").hidden = true;
  wlasneNazwa.value = cw ? cw.nazwa : nazwa;
  pokazZdjecieWlasne();
  pokazPodobne();
  document.getElementById("wlasne-tytul").textContent = cw ? "Edytuj ćwiczenie" : "Nowe ćwiczenie";
  wlasneBlad.textContent = "";
  wlasneBox.hidden = false;
  pokazListeWlasnych();
  pokazWybor();
  wlasneBox.scrollIntoView({ behavior: "smooth" });
  if (!cw && nazwa) wlasneNazwa.blur();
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

  // Zdjęcie: przy zmianie nazwy przenosimy je pod nową nazwę
  if (edytowane) delete zdjeciaWlasne[edytowane];
  if (wybraneZdj) zdjeciaWlasne[nazwa] = wybraneZdj;
  else delete zdjeciaWlasne[nazwa];

  if (edytowane) {
    wlasne = wlasne.map(w => (w.nazwa === edytowane ? nowe : w));
    // Zmieniona nazwa? Poprawiamy ją też w zapisanych treningach
    if (edytowane !== nazwa) {
      treningi.forEach(t => { if (t.cwiczenie === edytowane) t.cwiczenie = nazwa; });
      ulubione = ulubione.map(u => (u === edytowane ? nazwa : u)); // gwiazdka idzie za nową nazwą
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
  // Krok 24: kliknięto „Dodaj” z nieznanym ćwiczeniem? Teraz, gdy ma mięśnie, dodajemy serie
  if (czekaNaWlasne && !edytowane) {
    czekaNaWlasne = false;
    if (formularz.requestSubmit) formularz.requestSubmit();
    else formularz.dispatchEvent(new Event("submit", { cancelable: true }));
    document.getElementById("formularz").scrollIntoView({ behavior: "smooth" });
  }
}

function pokazListeWlasnych() {
  pokazBezMiesni();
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
      delete zdjeciaWlasne[w.nazwa];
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

// =====================================================
// Krok 24: zdjęcie własnego ćwiczenia
// =====================================================
const fotoPodglad = document.getElementById("wlasne-foto-podglad");
const galeria = document.getElementById("wlasne-galeria");
const galeriaSzukaj = document.getElementById("wlasne-galeria-szukaj");

function pokazZdjecieWlasne() {
  const a = adresyZdjec(wybraneZdj);
  fotoPodglad.innerHTML = "";
  if (a) {
    const img = document.createElement("img");
    img.src = a[a.length - 1];
    img.alt = "";
    fotoPodglad.appendChild(img);
  } else fotoPodglad.textContent = "📷";
  document.getElementById("wlasne-foto-usun").hidden = !a;
}

document.getElementById("wlasne-foto-baza").addEventListener("click", () => {
  galeria.hidden = !galeria.hidden;
  if (galeria.hidden) return;
  // Na start podpowiadamy zdjęcia pasujące do wpisanej nazwy
  galeriaSzukaj.value = galeriaSzukaj.value || wlasneNazwa.value;
  rysujGalerie();
});
galeriaSzukaj.addEventListener("input", rysujGalerie);
function rysujGalerie() {
  galeriaZdjec(document.getElementById("wlasne-galeria-lista"), galeriaSzukaj.value, ref => {
    wybraneZdj = ref;
    galeria.hidden = true;
    pokazZdjecieWlasne();
  });
}

document.getElementById("wlasne-foto-plik").addEventListener("change", async e => {
  const plik = e.target.files[0];
  e.target.value = "";
  if (!plik) return;
  try {
    wybraneZdj = await zmniejszZdjecie(plik);
    galeria.hidden = true;
    pokazZdjecieWlasne();
  } catch (blad) {
    wlasneBlad.textContent = blad.message;
  }
});

document.getElementById("wlasne-foto-usun").addEventListener("click", () => {
  wybraneZdj = null;
  pokazZdjecieWlasne();
});

// Wpisujesz nazwę własnego ćwiczenia, a podobne już jest w bazie? Podpowiadamy je (ze zdjęciem).
const podobneBox = document.getElementById("wlasne-podobne");
wlasneNazwa.addEventListener("input", pokazPodobne);
function pokazPodobne() {
  const tekst = wlasneNazwa.value.trim();
  const lista = tekst.length < 3 || edytowane ? [] :
    szukajCwiczen(tekst).filter(c => !c.wlasne && c.nazwa.toLowerCase() !== tekst.toLowerCase()).slice(0, 3);
  podobneBox.hidden = !lista.length;
  podobneBox.innerHTML = lista.length ? "Może chodzi o ćwiczenie z bazy? Kliknij, żeby go użyć:" : "";
  lista.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "podobne";
    b.append(ikonaCwiczenia(c.nazwa), document.createTextNode(c.nazwa));
    b.addEventListener("click", e => {
      if (e.target.closest(".foto")) return; // kliknięcie w zdjęcie tylko je powiększa
      uzyjZBazy(c.nazwa);
    });
    podobneBox.appendChild(b);
  });
}

// Zamiast tworzyć własne ćwiczenie – bierzemy to z bazy.
// Jeśli to była nazwa z wcześniejszych treningów (bez mięśni), zamieniamy ją w tych treningach.
function uzyjZBazy(nazwaZBazy) {
  const stara = wlasneNazwa.value.trim();
  const zmienione = treningi.filter(t => t.cwiczenie === stara && !znajdzCwiczenie(stara));
  if (zmienione.length) {
    if (!confirm(`Zamienić „${stara}” na „${nazwaZBazy}” w ${zmienione.length} zapisanych seriach?`)) return;
    zmienione.forEach(t => (t.cwiczenie = nazwaZBazy));
    zapisz();
  }
  poleCw.value = nazwaZBazy;
  wlasneBox.hidden = true;
  odswiezTrening();
  if (czekaNaWlasne) {
    czekaNaWlasne = false;
    if (formularz.requestSubmit) formularz.requestSubmit();
    else formularz.dispatchEvent(new Event("submit", { cancelable: true }));
  }
  document.getElementById("formularz").scrollIntoView({ behavior: "smooth" });
}

// =====================================================
// Krok 24: ćwiczenia z treningów, które nie mają mięśni (np. zapisane przed tą poprawką)
// =====================================================
function pokazBezMiesni() {
  const nazwy = [...new Set(treningi.map(t => t.cwiczenie))].filter(n => n && !znajdzCwiczenie(n));
  const box = document.getElementById("bez-miesni");
  const ul = document.getElementById("bez-miesni-lista");
  box.hidden = nazwy.length === 0;
  ul.innerHTML = "";
  nazwy.forEach(n => {
    const li = document.createElement("li");
    const b = document.createElement("b");
    b.textContent = n;
    const ile = document.createElement("small");
    ile.textContent = ` · ${treningi.filter(t => t.cwiczenie === n).length}×`;
    const opis = document.createElement("div");
    opis.append(b, ile);
    const przypisz = document.createElement("button");
    przypisz.className = "przypisz";
    przypisz.textContent = "Przypisz";
    przypisz.addEventListener("click", () => otworzWlasne(n));
    li.append(opis, przypisz);
    ul.appendChild(li);
  });
}
