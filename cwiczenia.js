// Baza ćwiczeń: [nazwa, partia, mięśnie główne, mięśnie pomocnicze]
// - partia: grupa do ikony i koloru (patrz PARTIE niżej)
// - mięśnie: identyfikatory z MIESNIE, oddzielone spacją
//   główne świecą mocno, pomocnicze słabiej
const WBUDOWANE = [
  // Klatka
  ["Wyciskanie sztangi na ławce płaskiej", "klatka", "kl_s", "kl_g kl_d bark_p triceps"],
  ["Wyciskanie sztangi na ławce skośnej", "klatka", "kl_g", "kl_s bark_p triceps"],
  ["Wyciskanie hantli na ławce płaskiej", "klatka", "kl_s", "kl_g kl_d bark_p triceps"],
  ["Wyciskanie hantli na ławce skośnej", "klatka", "kl_g", "kl_s bark_p triceps"],
  ["Rozpiętki z hantlami", "klatka", "kl_s", "kl_g kl_d bark_p"],
  ["Rozpiętki na bramie", "klatka", "kl_s", "kl_d bark_p"],
  ["Pompki", "klatka", "kl_s", "kl_d bark_p triceps brzuch"],
  ["Pompki na poręczach (dipy)", "klatka", "kl_d triceps", "kl_s bark_p"],
  ["Rozpiętki na bramie od dołu do góry", "klatka", "kl_g", "bark_p"],
  ["Rozpiętki na bramie od góry do dołu", "klatka", "kl_d", "kl_s"],
  ["Rozpiętki na bramie na wysokości klatki", "klatka", "kl_s", "bark_p"],
  ["Rozpiętki na maszynie (butterfly)", "klatka", "kl_s", "kl_g kl_d bark_p"],
  ["Wyciskanie sztangi na ławce ujemnej", "klatka", "kl_d", "kl_s triceps bark_p"],
  ["Wyciskanie na maszynie (chest press)", "klatka", "kl_s", "kl_d bark_p triceps"],
  ["Wyciskanie na suwnicy Smitha", "klatka", "kl_s", "kl_g bark_p triceps"],
  ["Pullover z hantlem", "klatka", "kl_s najsz", "triceps"],
  // Plecy
  ["Martwy ciąg", "plecy", "prost posl dwug", "kaptur najsz czworo przedr"],
  ["Podciąganie na drążku", "plecy", "najsz", "srodek biceps bark_t przedr"],
  ["Wiosłowanie sztangą", "plecy", "najsz srodek", "kaptur bark_t biceps prost"],
  ["Wiosłowanie hantlem", "plecy", "najsz srodek", "bark_t biceps"],
  ["Ściąganie drążka wyciągu górnego", "plecy", "najsz", "srodek biceps"],
  ["Wiosłowanie na wyciągu dolnym", "plecy", "srodek najsz", "kaptur bark_t biceps"],
  ["Face pull", "plecy", "bark_t", "srodek kaptur"],
  ["Ściąganie drążka wyciągu wąskim chwytem", "plecy", "najsz", "srodek biceps"],
  ["Ściąganie drążka wyciągu podchwytem", "plecy", "najsz", "biceps"],
  ["Ściąganie linki prostymi rękami (pullover na wyciągu)", "plecy", "najsz", "triceps"],
  ["Wiosłowanie jednorącz na wyciągu", "plecy", "najsz srodek", "bark_t biceps"],
  ["Wiosłowanie na maszynie", "plecy", "srodek najsz", "bark_t biceps"],
  ["Wiosłowanie T-sztangą", "plecy", "srodek najsz", "bark_t biceps prost"],
  ["Podciąganie podchwytem", "plecy", "najsz biceps", "srodek"],
  ["Podciąganie z gumą / na maszynie", "plecy", "najsz", "srodek biceps"],
  ["Szrugsy ze sztangą", "plecy", "kaptur", "przedr"],
  ["Szrugsy z hantlami", "plecy", "kaptur", "przedr"],
  ["Prostowanie tułowia na ławce rzymskiej", "plecy", "prost", "posl dwug"],
  // Nogi
  ["Przysiad ze sztangą", "nogi", "czworo posl", "przyw prost"],
  ["Przysiad bułgarski", "nogi", "czworo posl", "przyw dwug"],
  ["Przysiad goblet", "nogi", "czworo posl", "przyw brzuch"],
  ["Wypychanie na suwnicy (leg press)", "nogi", "czworo", "posl przyw"],
  ["Wykroki", "nogi", "czworo posl", "przyw dwug"],
  ["Martwy ciąg rumuński", "nogi", "dwug posl", "prost przedr"],
  ["Prostowanie nóg na maszynie", "nogi", "czworo", ""],
  ["Uginanie nóg na maszynie", "nogi", "dwug", "lydki"],
  ["Hip thrust", "nogi", "posl", "dwug"],
  ["Wspięcia na palce", "nogi", "lydki", ""],
  ["Przysiad przedni", "nogi", "czworo", "posl brzuch"],
  ["Przysiad na suwnicy Smitha", "nogi", "czworo posl", "przyw"],
  ["Hack przysiad (hack squat)", "nogi", "czworo", "posl"],
  ["Wykroki chodzone", "nogi", "czworo posl", "przyw dwug"],
  ["Wejścia na skrzynię", "nogi", "czworo posl", "dwug"],
  ["Odwodzenie nóg na maszynie", "nogi", "odw", "posl"],
  ["Przywodzenie nóg na maszynie", "nogi", "przyw", ""],
  ["Odwodzenie nogi na wyciągu", "nogi", "odw", "posl"],
  ["Kopnięcia w tył na wyciągu", "nogi", "posl", "dwug"],
  ["Wspięcia na palce siedząc", "nogi", "lydki", ""],
  // Barki
  ["Wyciskanie żołnierskie (OHP)", "barki", "bark_p", "bark_b triceps kaptur"],
  ["Wyciskanie hantli nad głowę", "barki", "bark_p bark_b", "triceps"],
  ["Unoszenie hantli bokiem", "barki", "bark_b", "kaptur"],
  ["Unoszenie hantli w przód", "barki", "bark_p", ""],
  ["Odwrotne rozpiętki", "barki", "bark_t", "srodek"],
  ["Unoszenie ramienia bokiem na wyciągu", "barki", "bark_b", ""],
  ["Unoszenie ramion bokiem na wyciągu (oburącz)", "barki", "bark_b", ""],
  ["Unoszenie ramienia w przód na wyciągu", "barki", "bark_p", ""],
  ["Odwrotne rozpiętki na bramie", "barki", "bark_t", "srodek"],
  ["Odwrotne rozpiętki na maszynie", "barki", "bark_t", "srodek"],
  ["Wyciskanie na maszynie barkowej", "barki", "bark_p", "bark_b triceps"],
  ["Arnoldki", "barki", "bark_p bark_b", "triceps"],
  ["Podciąganie sztangi wzdłuż tułowia", "barki", "bark_b kaptur", "biceps"],
  // Ręce
  ["Uginanie ramion ze sztangą", "rece", "biceps", "przedr"],
  ["Uginanie ramion z hantlami", "rece", "biceps", "przedr"],
  ["Uginanie młotkowe", "rece", "biceps przedr", ""],
  ["Prostowanie ramion na wyciągu", "rece", "triceps", ""],
  ["Francuskie wyciskanie", "rece", "triceps", ""],
  ["Wyciskanie wąskim chwytem", "rece", "triceps", "kl_s bark_p"],
  ["Prostowanie ramion na wyciągu z linką", "rece", "triceps", ""],
  ["Prostowanie ramion na wyciągu z drążkiem", "rece", "triceps", ""],
  ["Prostowanie ramion na wyciągu podchwytem", "rece", "triceps", ""],
  ["Prostowanie ramienia jednorącz na wyciągu", "rece", "triceps", ""],
  ["Prostowanie ramion na wyciągu zza głowy", "rece", "triceps", ""],
  ["Prostowanie ramienia z hantlem zza głowy", "rece", "triceps", ""],
  ["Pompki na ławce (dipy na triceps)", "rece", "triceps", "bark_p kl_d"],
  ["Uginanie ramion na wyciągu dolnym", "rece", "biceps", "przedr"],
  ["Uginanie ramion na modlitewniku", "rece", "biceps", ""],
  ["Uginanie ramion na bramie (biceps górny)", "rece", "biceps", ""],
  ["Uginanie ramion z linką na wyciągu (młotkowe)", "rece", "biceps przedr", ""],
  ["Uginanie koncentryczne", "rece", "biceps", ""],
  ["Uginanie nadgarstków", "rece", "przedr", ""],
  // Brzuch
  ["Plank", "brzuch", "brzuch", "skosne"],
  ["Brzuszki", "brzuch", "brzuch", ""],
  ["Unoszenie nóg w zwisie", "brzuch", "brzuch", "skosne przedr"],
  ["Allahy (spięcia na wyciągu)", "brzuch", "brzuch", "skosne"],
  ["Russian twist", "brzuch", "skosne", "brzuch"],
  ["Skłony na maszynie", "brzuch", "brzuch", ""],
  ["Unoszenie nóg leżąc", "brzuch", "brzuch", ""],
  ["Plank boczny", "brzuch", "skosne", "brzuch"],
  ["Kółko do ćwiczeń (ab wheel)", "brzuch", "brzuch", "najsz skosne"],
  ["Woodchopper na wyciągu", "brzuch", "skosne", "brzuch"],
  // Cardio (serce + słabiej mięśnie, które pracują)
  ["Bieżnia", "cardio", "serce", "czworo dwug lydki"],
  ["Rowerek", "cardio", "serce", "czworo"],
  ["Orbitrek", "cardio", "serce", "czworo posl"],
  ["Wioślarz", "cardio", "serce", "najsz czworo"],
  ["Skakanka", "cardio", "serce", "lydki"],
  ["Stepper / schody", "cardio", "serce", "posl czworo"],
  ["Rower spinningowy", "cardio", "serce", "czworo lydki"],
].map(([nazwa, partia, glowne, dodatkowe]) => ({
  nazwa,
  partia,
  glowne: glowne.split(" ").filter(Boolean),
  dodatkowe: dodatkowe.split(" ").filter(Boolean),
}));
 
// Własne ćwiczenia użytkownika (zapisane w localStorage pod kluczem "wlasne"),
// ten sam format: { nazwa, partia, glowne: [...], dodatkowe: [...] }
let wlasne = JSON.parse(localStorage.getItem("wlasne")) || [];
 
// CWICZENIA = wbudowane + własne. Cała reszta aplikacji korzysta tylko z tej listy,
// więc własne ćwiczenia same pojawiają się w podpowiedziach, na sylwetce i w podsumowaniu.
let CWICZENIA = [];
function polaczCwiczenia() {
  CWICZENIA = [...WBUDOWANE, ...wlasne.map(w => ({ ...w, wlasne: true }))];
}
function zapiszWlasne() {
  localStorage.setItem("wlasne", JSON.stringify(wlasne));
  polaczCwiczenia();
}
polaczCwiczenia();
 
const PARTIE = {
  klatka: { nazwa: "Klatka",  ikona: "🫁", kolor: "#ef4444" },
  plecy:  { nazwa: "Plecy",   ikona: "🦾", kolor: "#3b82f6" },
  nogi:   { nazwa: "Nogi",    ikona: "🦵", kolor: "#22c55e" },
  barki:  { nazwa: "Barki",   ikona: "🏋️", kolor: "#f59e0b" },
  rece:   { nazwa: "Ręce",    ikona: "💪", kolor: "#a855f7" },
  brzuch: { nazwa: "Brzuch",  ikona: "🔥", kolor: "#ec4899" },
  cardio: { nazwa: "Cardio",  ikona: "🏃", kolor: "#06b6d4" },
  inne:   { nazwa: "Inne",    ikona: "⭐", kolor: "#6b7280" },
};
 
// Konkretne mięśnie na sylwetce. Kolor bierzemy z partii, do której należą.
const MIESNIE = {
  kl_g:    { nazwa: "Klatka górna",      partia: "klatka" },
  kl_s:    { nazwa: "Klatka środkowa",   partia: "klatka" },
  kl_d:    { nazwa: "Klatka dolna",      partia: "klatka" },
  bark_p:  { nazwa: "Przedni akton barku", partia: "barki" },
  bark_b:  { nazwa: "Boczny akton barku",  partia: "barki" },
  bark_t:  { nazwa: "Tylny akton barku",   partia: "barki" },
  biceps:  { nazwa: "Biceps",            partia: "rece" },
  triceps: { nazwa: "Triceps",           partia: "rece" },
  przedr:  { nazwa: "Przedramiona",      partia: "rece" },
  kaptur:  { nazwa: "Czworoboczny (kaptury)", partia: "plecy" },
  najsz:   { nazwa: "Najszerszy grzbietu",    partia: "plecy" },
  srodek:  { nazwa: "Środek pleców",     partia: "plecy" },
  prost:   { nazwa: "Prostowniki grzbietu",  partia: "plecy" },
  brzuch:  { nazwa: "Brzuch prosty",     partia: "brzuch" },
  skosne:  { nazwa: "Skośne brzucha",    partia: "brzuch" },
  posl:    { nazwa: "Pośladki",          partia: "nogi" },
  odw:     { nazwa: "Odwodziciele (pośladek średni)", partia: "nogi" },
  czworo:  { nazwa: "Czworogłowy uda",   partia: "nogi" },
  dwug:    { nazwa: "Dwugłowy uda",      partia: "nogi" },
  przyw:   { nazwa: "Przywodziciele",    partia: "nogi" },
  lydki:   { nazwa: "Łydki",             partia: "nogi" },
  serce:   { nazwa: "Cardio",            partia: "cardio" },
};
 
// Dodatkowe słowa do wyszukiwarki: wpisanie któregoś z nich
// pokaże wszystkie ćwiczenia, w których ten mięsień / partia pracuje najmocniej.
const SLOWA_PARTII = {
  klatka: "klata piersi piersiowy",
  plecy:  "grzbiet",
  nogi:   "noga uda udo",
  barki:  "bark ramie",
  rece:   "rece ramiona",
  brzuch: "brzuch core kaloryfer",
  cardio: "kondycja aerobowe",
};
const SLOWA_MIESNI = {
  kl_g:   "gorna klata",
  kl_d:   "dolna klata",
  bark_p: "przedni bark",
  bark_b: "boczny bark",
  bark_t: "tylny bark",
  biceps: "dwuglowy ramienia bic",
  triceps:"trojglowy tric",
  przedr: "przedramie nadgarstki chwyt",
  kaptur: "kaptur trapez czworoboczny",
  najsz:  "najszerszy lats skrzydla",
  srodek: "rownolegloboczne romboidy",
  prost:  "prostowniki dolne plecy ledzwia",
  skosne: "skosny boki",
  posl:   "posladek pupa",
  odw:    "odwodziciel",
  czworo: "czworoglowy przod uda",
  dwug:   "dwuglowy uda tyl uda",
  przyw:  "przywodziciel",
  lydki:  "lydka",
};
 
// Wszystkie "tagi" ćwiczenia w jednym tekście: partia + mięśnie główne + synonimy
function tagiCwiczenia(c) {
  const czesci = [PARTIE[c.partia].nazwa, SLOWA_PARTII[c.partia] || ""];
  c.glowne.forEach(m => {
    czesci.push(MIESNIE[m].nazwa, SLOWA_MIESNI[m] || "");
  });
  return czesci.join(" ");
}
 
function znajdzCwiczenie(nazwa) {
  return CWICZENIA.find(c => c.nazwa.toLowerCase() === nazwa.toLowerCase());
}
 
// Zwraca partię dla nazwy ćwiczenia (własne ćwiczenia spoza listy -> "inne")
function partiaCwiczenia(nazwa) {
  const c = znajdzCwiczenie(nazwa);
  return c ? c.partia : "inne";
}
 
// Dla listy nazw ćwiczeń zwraca { glowne: [...], dodatkowe: [...] }.
// Mięsień, który był gdzieś główny, nie trafia już do pomocniczych.
function miesnieCwiczen(nazwy) {
  const glowne = new Set();
  const dodatkowe = new Set();
  nazwy.forEach(n => {
    const c = znajdzCwiczenie(n);
    if (!c) return;
    c.glowne.forEach(m => glowne.add(m));
    c.dodatkowe.forEach(m => dodatkowe.add(m));
  });
  glowne.forEach(m => dodatkowe.delete(m));
  return { glowne: [...glowne], dodatkowe: [...dodatkowe] };
}
 
// Tworzy kółko z ikoną w kolorze partii
function ikonaCwiczenia(nazwa) {
  const p = PARTIE[partiaCwiczenia(nazwa)];
  const el = document.createElement("span");
  el.className = "ikona";
  el.style.background = p.kolor;
  el.textContent = p.ikona;
  el.title = p.nazwa;
  return el;
}
 