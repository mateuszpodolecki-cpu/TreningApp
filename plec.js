// =====================================================
// PŁEĆ → SYLWETKA (krok 21)
//
// - Przy zakładaniu konta wybierasz: mężczyzna / kobieta.
// - Wybór jest zapisany przy koncie w Supabase (user_metadata.plec = "m" / "k"),
//   więc na każdym urządzeniu po zalogowaniu widać tę samą sylwetkę.
// - W telefonie pamiętamy go w localStorage "plec" (działa bez internetu).
// - Brak wyboru (stare konta, np. Twoje) = mężczyzna, czyli wszystko jak dotąd.
// - Zmiana w zakładce Konto: przełącznik „Sylwetka”.
//
// Nie trzeba nic zmieniać w bazie – user_metadata to wbudowane pole kont w Supabase.
// Ten plik ładujemy na końcu (po konto.js i zegarek.js).
// =====================================================
 
let zmieniamPlec = false;
 
// Ustawia płeć na tym urządzeniu i rysuje sylwetki od nowa
function ustawPlec(plec) {
  plec = plec === "k" ? "k" : "m";
  const bylo = plecUzytkownika();
  localStorage.setItem("plec", plec);
  if (bylo === plec) return;
  odswiezTrening();
  if (document.getElementById("tab-kalendarz").classList.contains("active")) rysujKalendarz();
  // okno „Moje ćwiczenia” (podgląd mięśni) – jeśli jest otwarte
  const podglad = document.getElementById("wlasne-podglad");
  if (podglad && !document.getElementById("wlasne").hidden && typeof wybraneMiesnie === "function")
    rysujMiesnie(podglad, wybraneMiesnie(), "Kliknij mięsień na sylwetce albo na liście wyżej");
  pokazKonto();
}
 
// Po zalogowaniu bierzemy płeć z konta (jeśli jest tam zapisana)
const zalogowanoBezPlci = zalogowano;
zalogowano = function (user) {
  const meta = (user && user.user_metadata) || {};
  if (meta.plec === "m" || meta.plec === "k") ustawPlec(meta.plec);
  zalogowanoBezPlci(user);
};
 
// Kliknięcie w zakładce Konto
async function zmienPlec(plec) {
  if (plec === plecUzytkownika() || zmieniamPlec) return;
  const stara = plecUzytkownika();
  ustawPlec(plec);
  if (!uzytkownik || !klient) return; // bez konta – tylko na tym urządzeniu
 
  zmieniamPlec = true;
  pokazKonto();
  try {
    const { error } = await klient.auth.updateUser({ data: { plec } });
    if (error) throw error;
    komunikat(plec === "k" ? "👩 Sylwetka kobiety" : "👨 Sylwetka mężczyzny");
  } catch (e) {
    ustawPlec(stara); // nie udało się zapisać na koncie – wracamy do poprzedniej
    komunikat("⚠️ Nie udało się zapisać (brak internetu?). Spróbuj jeszcze raz.");
  } finally {
    zmieniamPlec = false;
    pokazKonto();
  }
}
 
function sekcjaPlci() {
  const box = document.createElement("div");
  box.className = "przelacznik-wiersz plec-konto";
  const opis = document.createElement("div");
  const b = document.createElement("b");
  b.textContent = "🧍 Sylwetka";
  const small = document.createElement("small");
  small.textContent = "Mięśnie na rysunku pokazujemy dla wybranej płci.";
  opis.append(b, small);
 
  const przyciski = document.createElement("div");
  przyciski.className = "plec-przyciski";
  przyciski.setAttribute("role", "radiogroup");
  przyciski.setAttribute("aria-label", "Płeć");
  [["m", "👨 Mężczyzna"], ["k", "👩 Kobieta"]].forEach(([wartosc, tekst]) => {
    const btn = document.createElement("button");
    btn.textContent = tekst;
    const wybrana = plecUzytkownika() === wartosc;
    btn.className = wybrana ? "wybrana" : "";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", wybrana ? "true" : "false");
    btn.disabled = zmieniamPlec;
    btn.addEventListener("click", () => zmienPlec(wartosc));
    przyciski.appendChild(btn);
  });
 
  box.append(opis, przyciski);
  return box;
}
 
// Wstawiamy wybór płci w zakładce Konto – nad sekcją Apple Watch
const pokazKontoBezPlci = pokazKonto;
pokazKonto = function () {
  pokazKontoBezPlci();
  const info = document.getElementById("konto-info");
  const zegarekBox = info.querySelector(".zegarek-auto");
  if (zegarekBox) info.insertBefore(sekcjaPlci(), zegarekBox);
  else info.appendChild(sekcjaPlci());
};
 
pokazKonto();
 