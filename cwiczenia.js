// =====================================================
// MIĘŚNIE
// Każdy mięsień: nazwa, partia (kolor i ikona), grupa (do podsumowania tygodnia)
// i słowa, po których go znajdziesz w wyszukiwarce (także potoczne: "dupa", "bica", "klata").
// Podział sprawdzony w kilku źródłach: podręczniki anatomii (StatPearls/NCBI, Kenhub),
// ExRx.net oraz „Fundamenty treningu siłowego” M. Sakowskiego.
// =====================================================
const PARTIE = {
  klatka: { nazwa: "Klatka",  ikona: "🫁", kolor: "#ef4444", slowa: "klata klatka piersi piersiowy cycki chest pecs" },
  plecy:  { nazwa: "Plecy",   ikona: "🦾", kolor: "#3b82f6", slowa: "plecy grzbiet back" },
  nogi:   { nazwa: "Nogi",    ikona: "🦵", kolor: "#22c55e", slowa: "nogi noga giry uda udo legs" },
  barki:  { nazwa: "Barki",   ikona: "🏋️", kolor: "#f59e0b", slowa: "barki bark bary naramienne naramienny shoulders delty" },
  rece:   { nazwa: "Ręce",    ikona: "💪", kolor: "#a855f7", slowa: "rece reka ramiona arms lapy" },
  brzuch: { nazwa: "Brzuch",  ikona: "🔥", kolor: "#ec4899", slowa: "brzuch core kaloryfer szesciopak sixpack abs" },
  cardio: { nazwa: "Cardio",  ikona: "🏃", kolor: "#06b6d4", slowa: "kondycja aerobowe cardio kardio wytrzymalosc" },
  inne:   { nazwa: "Inne",    ikona: "⭐", kolor: "#6b7280", slowa: "" },
};

// [id, nazwa, partia, grupa, słowa do wyszukiwarki]
const MIESNIE = Object.fromEntries([
  // Klatka: mięsień piersiowy większy ma 3 części
  ["kl_g", "Klatka górna (cz. obojczykowa)", "klatka", "Klatka", "gorna klata gora klatki obojczykowa upper chest"],
  ["kl_s", "Klatka środkowa (cz. mostkowo-żebrowa)", "klatka", "Klatka", "klata srodek klatki mostkowa"],
  ["kl_d", "Klatka dolna (cz. brzuszna)", "klatka", "Klatka", "dolna klata dol klatki brzuszna lower chest"],
  ["zebaty", "Zębaty przedni", "klatka", "Zębaty przedni", "zebaty serratus zebra boki klatki"],
  // Barki: mięsień naramienny ma 3 akty (części)
  ["bark_p", "Przedni akton barku", "barki", "Przedni bark", "przedni bark przod barku front delt obojczykowa"],
  ["bark_b", "Środkowy (boczny) akton barku", "barki", "Środkowy bark", "boczny bark srodkowy bark bok barku side delt lateral barkowa szerokie bary"],
  ["bark_t", "Tylny akton barku", "barki", "Tylny bark", "tylny bark tyl barku rear delt grzebieniowa"],
  ["rotatory", "Rotatory barku (podgrzebieniowy, obły mniejszy)", "barki", "Rotatory barku", "rotatory rotator cuff stozek podgrzebieniowy obly mniejszy rotacja"],
  // Ręce
  ["biceps_dl", "Biceps – głowa długa", "rece", "Biceps", "biceps bic bica bicek dwuglowy ramienia dluga glowa zewnetrzna"],
  ["biceps_kr", "Biceps – głowa krótka", "rece", "Biceps", "biceps bic bica bicek dwuglowy ramienia krotka glowa wewnetrzna"],
  ["ramienny", "Ramienny", "rece", "Ramienny", "ramienny brachialis zginacz lokcia"],
  ["tri_dl", "Triceps – głowa długa", "rece", "Triceps", "triceps tric trica tricek trojglowy ramienia dluga glowa"],
  ["tri_bok", "Triceps – głowa boczna", "rece", "Triceps", "triceps tric trica tricek trojglowy ramienia boczna glowa"],
  ["tri_przys", "Triceps – głowa przyśrodkowa", "rece", "Triceps", "triceps tric trica tricek trojglowy ramienia przysrodkowa glowa"],
  ["ramprom", "Ramienno-promieniowy", "rece", "Przedramiona", "ramienno promieniowy przedramie przedramiona brachioradialis"],
  ["przedr_zg", "Zginacze przedramienia (nadgarstka)", "rece", "Przedramiona", "przedramie przedramiona zginacze nadgarstek nadgarstki chwyt forearm"],
  ["przedr_pr", "Prostowniki przedramienia (nadgarstka)", "rece", "Przedramiona", "przedramie przedramiona prostowniki nadgarstek nadgarstki"],
  // Plecy
  ["kaptur_g", "Czworoboczny – część górna (kaptury)", "plecy", "Czworoboczny (kaptury)", "kaptur kaptury trapez trapy czworoboczny gorny traps szyja"],
  ["kaptur_s", "Czworoboczny – część środkowa", "plecy", "Czworoboczny (kaptury)", "czworoboczny trapez srodkowy"],
  ["kaptur_d", "Czworoboczny – część dolna", "plecy", "Czworoboczny (kaptury)", "czworoboczny trapez dolny"],
  ["srodek", "Równoległoboczne (środek pleców)", "plecy", "Środek pleców", "srodek plecow romboidy rownolegloboczne lopatki"],
  ["najsz", "Najszerszy grzbietu", "plecy", "Najszerszy grzbietu", "najszerszy lats skrzydla szerokie plecy"],
  ["prost", "Prostowniki grzbietu", "plecy", "Prostowniki grzbietu", "prostowniki dolne plecy ledzwia ledzwiowy krzyz"],
  // Brzuch i biodro
  ["brzuch", "Prosty brzucha", "brzuch", "Prosty brzucha", "brzuch prosty kaloryfer szesciopak abs"],
  ["skosne", "Skośne brzucha", "brzuch", "Skośne brzucha", "skosne skosny boki talia obliques"],
  ["biodrowy", "Biodrowo-lędźwiowy (zginacz biodra)", "nogi", "Zginacze biodra", "biodrowo ledzwiowy zginacz biodra iliopsoas"],
  // Pośladki: wielki, średni, mały (+ napinacz powięzi szerokiej, który z nimi odwodzi udo)
  ["posl_w", "Pośladkowy wielki", "nogi", "Pośladki", "posladki posladek pupa dupa dupsko tylek pośladkowy wielki glute glutes"],
  ["posl_s", "Pośladkowy średni", "nogi", "Pośladki", "posladki posladek pupa dupa tylek sredni odwodziciel odwodziciele glute medius bok biodra"],
  ["posl_m", "Pośladkowy mały (pod średnim)", "nogi", "Pośladki", "posladki posladek pupa dupa tylek maly odwodziciel glute minimus"],
  ["napinacz", "Napinacz powięzi szerokiej", "nogi", "Pośladki", "napinacz powiezi szerokiej tfl odwodziciel bok uda"],
  // Uda i podudzia
  ["czw_prosty", "Czworogłowy – prosty uda", "nogi", "Czworogłowy uda", "czworoglowy czworki quady przod uda prosty"],
  ["czw_boczny", "Czworogłowy – obszerny boczny", "nogi", "Czworogłowy uda", "czworoglowy czworki quady przod uda obszerny boczny zewnetrzna"],
  ["czw_przys", "Czworogłowy – obszerny przyśrodkowy", "nogi", "Czworogłowy uda", "czworoglowy czworki quady przod uda obszerny przysrodkowy lezka kropla vmo"],
  ["dwug_b", "Dwugłowy uda", "nogi", "Tył uda", "dwuglowy tyl uda dwojki hamstringi"],
  ["dwug_p", "Półścięgnisty i półbłoniasty", "nogi", "Tył uda", "polsciegnisty polblonisty tyl uda dwojki hamstringi"],
  ["przyw", "Przywodziciele", "nogi", "Przywodziciele", "przywodziciele przywodziciel wewnetrzna uda adduktory pachwina"],
  ["brzuchaty", "Brzuchaty łydki", "nogi", "Łydki", "lydki lydka lydy brzuchaty calves"],
  ["plaszczk", "Płaszczkowaty", "nogi", "Łydki", "lydki lydka lydy plaszczkowaty soleus"],
  ["piszcz", "Piszczelowy przedni", "nogi", "Piszczelowy przedni", "piszczelowy piszczel golen przod podudzia"],
  ["serce", "Cardio", "cardio", "Cardio", "cardio kardio serce"],
].map(([id, nazwa, partia, grupa, slowa]) => [id, { nazwa, partia, grupa, slowa }]));

// Stare identyfikatory (do kroku 16) -> nowe, dokładniejsze.
// Dzięki temu Twoje własne ćwiczenia zapisane wcześniej działają dalej.
// Te same skróty można używać w liście niżej (np. "triceps" = wszystkie 3 głowy).
const STARE_ID = {
  biceps:  ["biceps_dl", "biceps_kr"],
  triceps: ["tri_dl", "tri_bok", "tri_przys"],
  przedr:  ["przedr_zg", "przedr_pr"],
  kaptur:  ["kaptur_g", "kaptur_s"],
  posl:    ["posl_w"],
  odw:     ["posl_s", "posl_m"],
  czworo:  ["czw_prosty", "czw_boczny", "czw_przys"],
  dwug:    ["dwug_b", "dwug_p"],
  lydki:   ["brzuchaty", "plaszczk"],
};

// Zamienia listę id (stare i nowe, z powtórzeniami) na listę samych nowych id
function rozwinMiesnie(lista) {
  const wynik = [];
  (lista || []).forEach(id => {
    (STARE_ID[id] || [id]).forEach(m => {
      if (MIESNIE[m] && !wynik.includes(m)) wynik.push(m);
    });
  });
  return wynik;
}

// =====================================================
// BAZA ĆWICZEŃ: [nazwa, partia, mięśnie główne, mięśnie pomocnicze, inne nazwy do wyszukiwarki]
// - główne świecą mocno, pomocnicze słabiej. "Główne" = gdzie ćwiczenie daje największy akcent.
// - NIE zmieniamy nazw, które już były (Twoje zapisane treningi są po nich rozpoznawane).
// =====================================================
const WBUDOWANE = [
  // ---------- KLATKA ----------
  ["Wyciskanie sztangi na ławce płaskiej", "klatka", "kl_s", "kl_g kl_d bark_p triceps", "lawa bench press wyciskanie lezac klata"],
  ["Wyciskanie sztangi na ławce skośnej", "klatka", "kl_g", "kl_s bark_p triceps", "lawa skos incline bench press"],
  ["Wyciskanie hantli na ławce płaskiej", "klatka", "kl_s", "kl_g kl_d bark_p triceps", "lawa hantle dumbbell bench press"],
  ["Wyciskanie hantli na ławce skośnej", "klatka", "kl_g", "kl_s bark_p triceps", "lawa skos incline dumbbell press"],
  ["Wyciskanie sztangi na ławce ujemnej", "klatka", "kl_d", "kl_s triceps bark_p", "lawa decline bench press"],
  ["Wyciskanie hantli na ławce ujemnej", "klatka", "kl_d", "kl_s triceps bark_p", "lawa decline dumbbell press"],
  ["Wyciskanie na maszynie (chest press)", "klatka", "kl_s", "kl_d bark_p triceps", "maszyna chest press"],
  ["Wyciskanie na maszynie skośnej (incline press)", "klatka", "kl_g", "kl_s bark_p triceps", "maszyna incline chest press"],
  ["Wyciskanie na suwnicy Smitha", "klatka", "kl_s", "kl_g bark_p triceps", "smith lawa bench"],
  ["Wyciskanie na suwnicy Smitha na ławce skośnej", "klatka", "kl_g", "kl_s bark_p triceps", "smith incline lawa"],
  ["Wyciskanie hantli chwytem neutralnym (squeeze press)", "klatka", "kl_s", "triceps bark_p", "squeeze press hex press"],
  ["Wyciskanie leżąc na podłodze (floor press)", "klatka", "kl_s triceps", "bark_p", "floor press"],
  ["Rozpiętki z hantlami", "klatka", "kl_s", "kl_g kl_d bark_p", "dumbbell fly flyes"],
  ["Rozpiętki z hantlami na ławce skośnej", "klatka", "kl_g", "kl_s bark_p", "incline fly"],
  ["Rozpiętki na bramie", "klatka", "kl_s", "kl_d bark_p", "cable fly crossover krzyzowanie linek brama"],
  ["Rozpiętki na bramie od dołu do góry", "klatka", "kl_g", "bark_p", "low to high cable fly"],
  ["Rozpiętki na bramie od góry do dołu", "klatka", "kl_d", "kl_s", "high to low cable fly"],
  ["Rozpiętki na bramie na wysokości klatki", "klatka", "kl_s", "bark_p", "cable fly"],
  ["Rozpiętki na maszynie (butterfly)", "klatka", "kl_s", "kl_g kl_d bark_p", "butterfly pec deck motylek"],
  ["Pompki", "klatka", "kl_s", "kl_d bark_p triceps brzuch zebaty", "push up pompka"],
  ["Pompki szerokie", "klatka", "kl_s", "kl_g bark_p triceps zebaty", "wide push up"],
  ["Pompki na kolanach", "klatka", "kl_s", "bark_p triceps", "damskie pompki knee push up"],
  ["Pompki z nogami na podwyższeniu", "klatka", "kl_g", "kl_s bark_p triceps zebaty", "decline push up nogi wyzej"],
  ["Pompki na poręczach (dipy)", "klatka", "kl_d triceps", "kl_s bark_p", "dipy dipsy dips porecze"],
  ["Pullover z hantlem", "klatka", "kl_s najsz", "tri_dl zebaty", "pullover przenoszenie hantla za glowe"],
  ["Wyciskanie talerza przed sobą (Svend press)", "klatka", "kl_s", "kl_g bark_p", "svend press talerz"],

  // ---------- PLECY ----------
  ["Martwy ciąg", "plecy", "posl_w prost dwug", "czworo przyw plaszczk kaptur najsz przedr_zg brzuch", "mc deadlift martwy klasyczny"],
  ["Rack pull (martwy ciąg z podwyższenia)", "plecy", "posl_w prost", "kaptur dwug przedr_zg najsz", "rack pull"],
  ["Podciąganie na drążku", "plecy", "najsz", "srodek kaptur_d biceps ramienny ramprom bark_t", "pull up drazek nachwyt"],
  ["Podciąganie szerokim chwytem", "plecy", "najsz", "srodek kaptur_d bark_t biceps ramienny", "wide grip pull up drazek"],
  ["Podciąganie podchwytem", "plecy", "najsz biceps", "srodek ramienny", "chin up drazek"],
  ["Podciąganie chwytem neutralnym", "plecy", "najsz", "biceps ramienny ramprom srodek", "neutral grip pull up drazek mlotkowy"],
  ["Podciąganie z gumą / na maszynie", "plecy", "najsz", "srodek biceps", "assisted pull up guma"],
  ["Przyciąganie łopatek w zwisie (scap pull-up)", "plecy", "kaptur_d", "najsz srodek", "scap pull up lopatki drazek"],
  ["Ściąganie drążka wyciągu górnego", "plecy", "najsz", "srodek kaptur_d biceps ramienny bark_t", "lat pulldown sciaganie do klatki wyciag"],
  ["Ściąganie drążka wyciągu wąskim chwytem", "plecy", "najsz", "srodek biceps ramienny", "close grip pulldown wyciag"],
  ["Ściąganie drążka wyciągu podchwytem", "plecy", "najsz", "biceps", "reverse grip pulldown wyciag"],
  ["Ściąganie uchwytu V na wyciągu górnym", "plecy", "najsz", "srodek biceps ramienny", "v bar pulldown trojkat wyciag"],
  ["Ściąganie jednorącz na wyciągu górnym", "plecy", "najsz", "srodek biceps", "single arm pulldown wyciag"],
  ["Ściąganie linki prostymi rękami (pullover na wyciągu)", "plecy", "najsz", "tri_dl kl_s", "straight arm pulldown wyciag"],
  ["Wiosłowanie sztangą", "plecy", "najsz srodek kaptur_s", "kaptur_d bark_t biceps ramienny prost", "barbell row wioslowanie w opadzie"],
  ["Wiosłowanie sztangą podchwytem", "plecy", "najsz srodek", "kaptur_s bark_t biceps ramienny prost", "yates row podchwyt"],
  ["Wiosłowanie Pendlay", "plecy", "najsz srodek kaptur_s", "bark_t biceps prost", "pendlay row"],
  ["Wiosłowanie hantlem", "plecy", "najsz srodek", "kaptur_s bark_t biceps ramienny", "dumbbell row jednoracz"],
  ["Wiosłowanie hantlami w opadzie (oburącz)", "plecy", "najsz srodek", "kaptur_s bark_t biceps prost", "dumbbell row oburacz"],
  ["Wiosłowanie w podporze na ławce skośnej", "plecy", "srodek kaptur_s najsz", "bark_t biceps", "chest supported row lawka"],
  ["Wiosłowanie T-sztangą", "plecy", "srodek najsz", "kaptur_s bark_t biceps prost", "t bar row"],
  ["Wiosłowanie na wyciągu dolnym", "plecy", "srodek najsz", "kaptur_s bark_t biceps ramienny", "seated cable row wyciag"],
  ["Wiosłowanie jednorącz na wyciągu", "plecy", "najsz srodek", "bark_t biceps", "single arm cable row wyciag"],
  ["Wiosłowanie na maszynie", "plecy", "srodek najsz", "bark_t biceps", "machine row maszyna"],
  ["Wiosłowanie odwrotne (podciąganie australijskie)", "plecy", "srodek najsz", "kaptur_s bark_t biceps", "inverted row australijskie"],
  ["Face pull", "plecy", "bark_t rotatory", "srodek kaptur_s kaptur_d", "face pull przyciaganie liny do twarzy"],
  ["Szrugsy ze sztangą", "plecy", "kaptur_g", "przedr_zg", "shrugs szrugi wzruszanie ramion"],
  ["Szrugsy z hantlami", "plecy", "kaptur_g", "przedr_zg", "shrugs szrugi wzruszanie ramion"],
  ["Szrugsy na maszynie / wyciągu", "plecy", "kaptur_g", "przedr_zg", "shrugs szrugi wzruszanie ramion"],
  ["Unoszenie ramion w literę Y na ławce skośnej", "plecy", "kaptur_d", "bark_b bark_t kaptur_s", "y raise"],
  ["Prostowanie tułowia na ławce rzymskiej", "plecy", "prost", "posl_w dwug", "hyperextension wyprosty laweczka rzymska"],
  ["Superman (unoszenie rąk i nóg leżąc)", "plecy", "prost", "posl_w kaptur_d", "superman"],
  ["Bird dog (wyprost ręki i nogi w klęku)", "plecy", "prost", "posl_w brzuch skosne", "bird dog ptak pies"],

  // ---------- NOGI ----------
  ["Przysiad ze sztangą", "nogi", "czworo posl_w", "przyw plaszczk prost", "squat przysiady back squat"],
  ["Przysiad przedni", "nogi", "czworo", "posl_w przyw prost brzuch", "front squat"],
  ["Przysiad na suwnicy Smitha", "nogi", "czworo posl_w", "przyw", "smith squat"],
  ["Przysiad goblet", "nogi", "czworo posl_w", "przyw brzuch", "goblet squat"],
  ["Przysiad sumo", "nogi", "przyw posl_w czworo", "dwug", "sumo squat"],
  ["Przysiad bez obciążenia", "nogi", "czworo posl_w", "przyw", "bodyweight squat przysiady"],
  ["Przysiad bułgarski", "nogi", "czworo posl_w", "przyw posl_s dwug", "bulgarian split squat bulgar"],
  ["Przysiad na jednej nodze (pistolet)", "nogi", "czworo posl_w", "posl_s przyw", "pistol squat"],
  ["Hack przysiad (hack squat)", "nogi", "czworo", "posl_w przyw", "hack squat maszyna"],
  ["Przysiad na maszynie wahadłowej (pendulum)", "nogi", "czworo", "posl_w przyw", "pendulum squat"],
  ["Przysiad z pasem (belt squat)", "nogi", "czworo posl_w", "przyw", "belt squat"],
  ["Sissy squat", "nogi", "czw_prosty czw_boczny czw_przys", "", "sissy squat"],
  ["Wypychanie na suwnicy (leg press)", "nogi", "czworo", "posl_w przyw", "leg press suwnica prasa"],
  ["Wypychanie na suwnicy – stopy wysoko", "nogi", "posl_w czworo", "dwug przyw", "leg press wysoko"],
  ["Wypychanie na suwnicy jednonóż", "nogi", "czworo posl_w", "posl_s przyw", "single leg press"],
  ["Prostowanie nóg na maszynie", "nogi", "czworo", "", "leg extension wyprosty nog"],
  ["Wykroki", "nogi", "czworo posl_w", "przyw posl_s dwug plaszczk", "lunges wypady"],
  ["Wykroki chodzone", "nogi", "czworo posl_w", "przyw posl_s dwug", "walking lunges wypady"],
  ["Zakroki", "nogi", "posl_w czworo", "przyw posl_s dwug", "reverse lunges wykroki w tyl wypady"],
  ["Wykroki w bok", "nogi", "przyw czworo posl_w", "posl_s", "side lunges lateral lunge wypady"],
  ["Wejścia na skrzynię", "nogi", "czworo posl_w", "posl_s dwug", "step up wchodzenie na skrzynie"],
  ["Martwy ciąg rumuński", "nogi", "dwug posl_w", "prost przyw przedr_zg", "rdl romanian deadlift"],
  ["Martwy ciąg rumuński z hantlami", "nogi", "dwug posl_w", "prost przyw przedr_zg", "rdl hantle"],
  ["Martwy ciąg rumuński na jednej nodze", "nogi", "dwug posl_w posl_s", "prost przyw", "single leg rdl"],
  ["Martwy ciąg na prostych nogach", "nogi", "dwug posl_w", "prost przyw", "stiff leg deadlift sldl"],
  ["Martwy ciąg sumo", "nogi", "posl_w przyw czworo", "dwug prost kaptur_g przedr_zg", "sumo deadlift mc"],
  ["Skłon ze sztangą na karku (good morning)", "nogi", "dwug posl_w", "prost przyw", "good morning dzien dobry"],
  ["Uginanie nóg na maszynie", "nogi", "dwug", "brzuchaty", "leg curl"],
  ["Uginanie nóg leżąc", "nogi", "dwug", "brzuchaty", "lying leg curl uginanie podudzi"],
  ["Uginanie nóg siedząc", "nogi", "dwug", "brzuchaty", "seated leg curl uginanie podudzi"],
  ["Uginanie nogi stojąc", "nogi", "dwug", "brzuchaty", "standing leg curl"],
  ["Uginanie nordyckie (nordic curl)", "nogi", "dwug", "brzuchaty posl_w", "nordic hamstring curl"],
  ["Hip thrust", "nogi", "posl_w", "dwug przyw posl_s czworo", "hip thrust unoszenie bioder wypychanie bioder"],
  ["Hip thrust na maszynie", "nogi", "posl_w", "dwug posl_s", "hip thrust maszyna"],
  ["Hip thrust jednonóż", "nogi", "posl_w posl_s", "dwug", "single leg hip thrust"],
  ["Mostek biodrowy (glute bridge)", "nogi", "posl_w", "dwug", "glute bridge unoszenie bioder lezac"],
  ["Kopnięcia w tył na wyciągu", "nogi", "posl_w", "dwug", "glute kickback wyciag"],
  ["Kopnięcia w tył w klęku (donkey kick)", "nogi", "posl_w", "dwug", "donkey kick osle kopniecia"],
  ["Odwodzenie nóg na maszynie", "nogi", "posl_s posl_m", "napinacz posl_w", "hip abduction abduktor odwodziciele maszyna"],
  ["Odwodzenie nogi na wyciągu", "nogi", "posl_s posl_m", "napinacz posl_w", "cable hip abduction odwodziciele"],
  ["Odwodzenie nogi leżąc bokiem", "nogi", "posl_s posl_m", "napinacz", "side lying leg raise odwodziciele"],
  ["Muszelka (clamshell)", "nogi", "posl_s", "posl_w posl_m", "clamshell"],
  ["Odwodzenie nogi w klęku podpartym (fire hydrant)", "nogi", "posl_s posl_m", "posl_w", "fire hydrant"],
  ["Chodzenie bokiem z gumą (monster walk)", "nogi", "posl_s posl_m", "napinacz posl_w", "monster walk band walk guma"],
  ["Przywodzenie nóg na maszynie", "nogi", "przyw", "", "hip adduction adduktor przywodziciele maszyna"],
  ["Przywodzenie nogi na wyciągu", "nogi", "przyw", "", "cable hip adduction przywodziciele"],
  ["Plank kopenhaski", "nogi", "przyw", "skosne", "copenhagen plank"],
  ["Wspięcia na palce", "nogi", "brzuchaty", "plaszczk", "standing calf raise lydki wspiecia stojac"],
  ["Wspięcia na palce siedząc", "nogi", "plaszczk", "brzuchaty", "seated calf raise lydki"],
  ["Wspięcia na palce na suwnicy", "nogi", "brzuchaty", "plaszczk", "leg press calf raise lydki"],
  ["Wspięcia na palce jednonóż", "nogi", "brzuchaty", "plaszczk", "single leg calf raise lydki"],
  ["Unoszenie palców stóp (tibialis raise)", "nogi", "piszcz", "", "tibialis raise piszczel"],
  ["Skoki na skrzynię", "nogi", "czworo posl_w", "brzuchaty plaszczk", "box jump"],
  ["Swing kettlebell", "nogi", "posl_w dwug", "prost bark_p przedr_zg serce", "kettlebell swing kettla odwazniki"],

  // ---------- BARKI ----------
  ["Wyciskanie żołnierskie (OHP)", "barki", "bark_p", "bark_b kl_g triceps kaptur_g zebaty", "ohp overhead press wyciskanie sztangi stojac nad glowe"],
  ["Wyciskanie hantli nad głowę", "barki", "bark_p", "bark_b kl_g triceps zebaty", "dumbbell shoulder press siedzac"],
  ["Wyciskanie sztangi zza karku", "barki", "bark_p bark_b", "triceps kaptur_g", "behind the neck press"],
  ["Wyciskanie na maszynie barkowej", "barki", "bark_p", "bark_b triceps", "shoulder press maszyna"],
  ["Arnoldki", "barki", "bark_p", "bark_b triceps", "arnold press"],
  ["Push press (wycisko-podrzut)", "barki", "bark_p", "bark_b triceps czworo posl_w", "push press"],
  ["Wyciskanie landmine", "barki", "bark_p kl_g", "triceps zebaty", "landmine press"],
  ["Pompki w pozycji pike", "barki", "bark_p", "triceps kl_g", "pike push up"],
  ["Pompki w staniu na rękach", "barki", "bark_p", "triceps kaptur_g", "handstand push up hspu"],
  ["Unoszenie hantli bokiem", "barki", "bark_b", "bark_p kaptur_g zebaty", "lateral raise wznosy bokiem boki"],
  ["Unoszenie hantli bokiem siedząc w pochyleniu", "barki", "bark_b", "kaptur_g", "seated lateral raise wznosy bokiem"],
  ["Unoszenie hantla bokiem leżąc na boku", "barki", "bark_b", "", "lying lateral raise wznosy bokiem"],
  ["Unoszenie ramienia bokiem na wyciągu", "barki", "bark_b", "", "cable lateral raise wznosy"],
  ["Unoszenie ramion bokiem na wyciągu (oburącz)", "barki", "bark_b", "", "cable lateral raise wznosy"],
  ["Unoszenie ramion bokiem na maszynie", "barki", "bark_b", "", "machine lateral raise wznosy"],
  ["Unoszenie hantli w przód", "barki", "bark_p", "kl_g bark_b zebaty", "front raise wznosy w przod"],
  ["Unoszenie talerza w przód", "barki", "bark_p", "kl_g bark_b", "plate front raise wznosy"],
  ["Unoszenie ramienia w przód na wyciągu", "barki", "bark_p", "kl_g", "cable front raise wznosy"],
  ["Podciąganie sztangi wzdłuż tułowia", "barki", "bark_b kaptur_g", "bark_p biceps", "upright row"],
  ["Odwrotne rozpiętki", "barki", "bark_t", "srodek kaptur_s rotatory", "reverse fly"],
  ["Odwrotne rozpiętki w opadzie tułowia", "barki", "bark_t", "srodek kaptur_s rotatory", "bent over reverse fly"],
  ["Odwrotne rozpiętki na bramie", "barki", "bark_t", "srodek kaptur_s", "cable reverse fly"],
  ["Odwrotne rozpiętki na maszynie", "barki", "bark_t", "srodek kaptur_s", "reverse pec deck butterfly odwrotny"],
  ["Rotacja zewnętrzna ramienia na wyciągu", "barki", "rotatory", "bark_t", "external rotation rotatory"],
  ["Rotacja zewnętrzna z hantlem leżąc na boku", "barki", "rotatory", "bark_t", "external rotation rotatory"],

  // ---------- RĘCE: biceps ----------
  ["Uginanie ramion ze sztangą", "rece", "biceps", "ramienny ramprom", "barbell curl bica biceps sztanga"],
  ["Uginanie ramion ze sztangą łamaną", "rece", "biceps", "ramienny ramprom", "ez bar curl lamana gryf lamany"],
  ["Uginanie ramion z hantlami", "rece", "biceps", "ramienny ramprom", "dumbbell curl bica"],
  ["Uginanie ramion z hantlami z supinacją", "rece", "biceps", "ramienny ramprom", "supinacja skret nadgarstka"],
  ["Uginanie ramion z hantlami na ławce skośnej", "rece", "biceps_dl", "biceps_kr ramienny", "incline curl skos lawka"],
  ["Uginanie ramion na modlitewniku", "rece", "biceps_kr biceps_dl ramienny", "ramprom", "preacher curl larry scott modlitewnik"],
  ["Uginanie ramion na ławce skośnej przodem (spider curl)", "rece", "biceps_kr biceps_dl", "ramienny", "spider curl"],
  ["Uginanie koncentryczne", "rece", "biceps ramienny", "ramprom", "concentration curl siedzac na lawce w opadzie lokiec na udzie jednoracz koncentracyjne skoncentrowane"],
  ["Uginanie ramion na wyciągu dolnym", "rece", "biceps", "ramienny ramprom", "cable curl wyciag"],
  ["Uginanie ramienia na wyciągu za plecami (bayesian)", "rece", "biceps_dl", "biceps_kr ramienny", "bayesian curl wyciag"],
  ["Uginanie ramion na bramie (biceps górny)", "rece", "biceps", "ramienny", "high cable curl"],
  ["Uginanie ramion na maszynie", "rece", "biceps", "ramienny", "machine curl maszyna"],
  ["Uginanie młotkowe", "rece", "ramprom ramienny", "biceps", "hammer curl mlotki mlotkowe biceps"],
  ["Uginanie młotkowe w poprzek tułowia", "rece", "ramprom ramienny", "biceps", "cross body hammer curl mlotki biceps"],
  ["Uginanie ramion z linką na wyciągu (młotkowe)", "rece", "ramprom ramienny", "biceps", "rope hammer curl mlotki biceps"],
  ["Uginanie ramion nachwytem", "rece", "ramprom ramienny", "biceps przedr_pr", "reverse curl nachwyt biceps"],
  ["Uginanie Zottmana", "rece", "biceps ramprom", "ramienny przedr_pr", "zottman curl"],

  // ---------- RĘCE: triceps ----------
  ["Prostowanie ramion na wyciągu", "rece", "tri_bok tri_przys", "tri_dl", "pushdown wyciag triceps"],
  ["Prostowanie ramion na wyciągu z linką", "rece", "tri_bok tri_przys", "tri_dl", "rope pushdown linka"],
  ["Prostowanie ramion na wyciągu z drążkiem", "rece", "tri_bok tri_przys", "tri_dl", "bar pushdown"],
  ["Prostowanie ramion na wyciągu podchwytem", "rece", "tri_przys tri_bok", "tri_dl", "reverse grip pushdown"],
  ["Prostowanie ramienia jednorącz na wyciągu", "rece", "tri_bok tri_przys", "tri_dl", "single arm pushdown"],
  ["Prostowanie ramion na wyciągu zza głowy", "rece", "tri_dl", "tri_bok tri_przys", "overhead cable extension nad glowa"],
  ["Prostowanie ramienia z hantlem zza głowy", "rece", "tri_dl", "tri_bok tri_przys", "overhead dumbbell extension nad glowa"],
  ["Francuskie wyciskanie sztangi łamanej siedząc (zza głowy)", "rece", "tri_dl", "tri_bok tri_przys", "francuz nad glowa siedzac"],
  ["Francuskie wyciskanie", "rece", "triceps", "", "francuz skull crusher lezac lamanie czaszki"],
  ["Francuskie wyciskanie hantlami leżąc", "rece", "triceps", "", "francuz hantle skull crusher"],
  ["Prostowanie ramienia z hantlem w opadzie (kickback)", "rece", "tri_bok tri_przys", "tri_dl", "kickback"],
  ["Prostowanie ramion na maszynie", "rece", "triceps", "", "triceps extension maszyna"],
  ["Wyciskanie wąskim chwytem", "rece", "triceps", "kl_s kl_g bark_p", "close grip bench press waskie lawa"],
  ["Pompki diamentowe (wąskie)", "rece", "triceps kl_s", "bark_p", "diamond push up waskie pompki"],
  ["Pompki na ławce (dipy na triceps)", "rece", "triceps", "bark_p kl_d", "bench dips pompki tylem"],
  ["Pompki na poręczach na maszynie", "rece", "triceps", "kl_d bark_p", "dip machine dipy"],

  // ---------- RĘCE: przedramiona i chwyt ----------
  ["Uginanie nadgarstków", "rece", "przedr_zg", "", "wrist curl nadgarstki"],
  ["Uginanie nadgarstków nachwytem", "rece", "przedr_pr", "", "reverse wrist curl nadgarstki"],
  ["Zwijanie linki z ciężarkiem (wrist roller)", "rece", "przedr_zg przedr_pr", "ramprom", "wrist roller"],
  ["Spacer farmera", "rece", "przedr_zg kaptur_g", "brzuch skosne czworo posl_w", "farmer walk farmers"],
  ["Zwis na drążku", "rece", "przedr_zg", "najsz", "dead hang wis"],
  ["Ściskacz do dłoni", "rece", "przedr_zg", "", "gripper"],

  // ---------- BRZUCH ----------
  ["Plank", "brzuch", "brzuch", "skosne", "deska plank podpor"],
  ["Plank boczny", "brzuch", "skosne", "brzuch posl_s", "side plank deska boczna"],
  ["Brzuszki", "brzuch", "brzuch", "", "crunch spiecia"],
  ["Brzuszki na ławce skośnej", "brzuch", "brzuch", "biodrowy", "decline sit up"],
  ["Brzuszki odwrotne", "brzuch", "brzuch", "skosne biodrowy", "reverse crunch"],
  ["Brzuszki rowerek (skośne)", "brzuch", "skosne brzuch", "biodrowy", "bicycle crunch"],
  ["Spięcia brzucha na piłce", "brzuch", "brzuch", "skosne", "swiss ball crunch pilka"],
  ["Allahy (spięcia na wyciągu)", "brzuch", "brzuch", "skosne", "kneeling cable crunch"],
  ["Skłony na maszynie", "brzuch", "brzuch", "", "ab crunch machine maszyna"],
  ["Unoszenie nóg w zwisie", "brzuch", "brzuch biodrowy", "skosne przedr_zg czw_prosty", "hanging leg raise wznosy nog drazek"],
  ["Unoszenie kolan w zwisie", "brzuch", "brzuch biodrowy", "skosne przedr_zg", "hanging knee raise drazek"],
  ["Unoszenie nóg na poręczach", "brzuch", "brzuch biodrowy", "skosne", "captain chair kapitanskie krzeslo"],
  ["Unoszenie nóg leżąc", "brzuch", "brzuch biodrowy", "czw_prosty", "lying leg raise"],
  ["Nożyce", "brzuch", "brzuch biodrowy", "", "scissors kicks"],
  ["Scyzoryki", "brzuch", "brzuch biodrowy", "", "v up jackknife"],
  ["Łódka (hollow body)", "brzuch", "brzuch", "biodrowy", "hollow hold"],
  ["Martwy robak (dead bug)", "brzuch", "brzuch", "skosne", "dead bug"],
  ["Kółko do ćwiczeń (ab wheel)", "brzuch", "brzuch", "najsz skosne zebaty", "ab wheel roller kolko"],
  ["Wspinaczka (mountain climbers)", "brzuch", "brzuch biodrowy", "bark_p czworo serce", "mountain climbers"],
  ["Russian twist", "brzuch", "skosne", "brzuch biodrowy", "skrety tulowia"],
  ["Woodchopper na wyciągu", "brzuch", "skosne", "brzuch", "drwal rabanie drewna"],
  ["Pallof press", "brzuch", "skosne", "brzuch", "antyrotacja pallof"],
  ["Skłony boczne z hantlem", "brzuch", "skosne", "prost", "side bend"],

  // ---------- CARDIO (serce + słabiej mięśnie, które pracują) ----------
  ["Bieżnia", "cardio", "serce", "czworo dwug lydki", "treadmill bieganie"],
  ["Marsz na bieżni pod górę", "cardio", "serce", "posl_w brzuchaty dwug", "incline walk spacer pod gore"],
  ["Bieganie w terenie", "cardio", "serce", "czworo dwug lydki", "running bieg jogging"],
  ["Spacer", "cardio", "serce", "lydki", "walking marsz chodzenie"],
  ["Rowerek", "cardio", "serce", "czworo", "rower stacjonarny bike"],
  ["Rower spinningowy", "cardio", "serce", "czworo lydki", "spinning"],
  ["Rower powietrzny (air bike)", "cardio", "serce", "czworo bark_p", "assault bike air bike"],
  ["Orbitrek", "cardio", "serce", "czworo posl_w", "elliptical"],
  ["Wioślarz", "cardio", "serce", "najsz czworo", "rowing ergometr"],
  ["Ergometr narciarski (SkiErg)", "cardio", "serce", "najsz triceps brzuch", "skierg narty"],
  ["Skakanka", "cardio", "serce", "lydki", "jump rope"],
  ["Stepper / schody", "cardio", "serce", "posl_w czworo", "stairmaster schody"],
  ["Pływanie", "cardio", "serce", "najsz bark_p bark_b triceps", "swimming basen"],
  ["Pajacyki", "cardio", "serce", "lydki bark_b", "jumping jacks"],
  ["Burpees", "cardio", "serce", "kl_s czworo posl_w triceps", "burpee padnij powstan"],
  ["Pchanie sań", "cardio", "serce", "czworo posl_w brzuchaty", "sled push sanie"],
  // ---- Krok 24: nowe ćwiczenia ----
  // Klatka: maszyny Hammer Strength (dźwigniowe, ładowane talerzami) i wyciągi
  ["Wyciskanie na maszynie Hammer (płaskie)", "klatka", "kl_s", "kl_g kl_d bark_p triceps", "hammer strength iso lateral chest press hammer na klate maszyna dzwigniowa talerze plaska"],
  ["Wyciskanie na maszynie Hammer skośne (incline)", "klatka", "kl_g", "kl_s bark_p triceps", "hammer strength incline chest press hammer na klate skos gorna klata maszyna dzwigniowa"],
  ["Wyciskanie na maszynie Hammer ujemne (decline)", "klatka", "kl_d", "kl_s triceps bark_p", "hammer strength decline chest press hammer na klate dolna klata maszyna dzwigniowa"],
  ["Wyciskanie na maszynie Hammer jednorącz", "klatka", "kl_s", "kl_g bark_p triceps", "hammer strength iso lateral jednoracz jedna reka hammer na klate"],
  ["Wyciskanie na maszynie Hammer szerokie (wide chest)", "klatka", "kl_s kl_d", "kl_g bark_p triceps", "hammer strength wide chest hammer na klate szeroko"],
  ["Wyciskanie na wyciągu siedząc na ławce", "klatka", "kl_s", "kl_g bark_p triceps", "cable chest press wyciag lawka"],
  ["Wyciskanie na wyciągu na ławce skośnej", "klatka", "kl_g", "kl_s bark_p triceps", "incline cable press wyciag skos"],
  ["Wyciskanie na wyciągu stojąc", "klatka", "kl_s", "kl_g bark_p triceps zebaty", "standing cable chest press brama"],
  ["Rozpiętki na wyciągu na ławce płaskiej", "klatka", "kl_s", "kl_g bark_p", "flat cable fly wyciag lawka"],
  ["Rozpiętki na wyciągu na ławce skośnej", "klatka", "kl_g", "kl_s bark_p", "incline cable fly wyciag skos"],
  ["Rozpiętki jednorącz na bramie", "klatka", "kl_s", "kl_d bark_p", "single arm cable crossover jedna reka"],
  ["Rozpiętki z hantlami na ławce ujemnej", "klatka", "kl_d", "kl_s bark_p", "decline dumbbell fly"],
  ["Wyciskanie hantli na ławce skośnej chwytem neutralnym", "klatka", "kl_g", "kl_s bark_p triceps", "incline hammer grip press mlotkowy chwyt"],
  ["Wyciskanie sztangi szerokim chwytem", "klatka", "kl_s", "kl_g bark_p triceps", "wide grip bench press lawa szeroko"],
  ["Wyciskanie gilotynowe (do szyi)", "klatka", "kl_g kl_s", "bark_p triceps", "guillotine press gilotyna"],
  ["Wyciskanie na suwnicy Smitha na ławce ujemnej", "klatka", "kl_d", "kl_s triceps bark_p", "smith decline lawa"],
  ["Wyciskanie hantla jednorącz na ławce", "klatka", "kl_s", "kl_g bark_p triceps skosne", "one arm dumbbell bench press jedna reka"],
  ["Pompki pochyłe (ręce na ławce)", "klatka", "kl_d kl_s", "triceps bark_p", "incline push up pompki na lawce latwiejsze"],
  ["Pompki plyometryczne (z klaśnięciem)", "klatka", "kl_s", "triceps bark_p", "plyo push up klasniecie wybuchowe"],
  ["Pullover ze sztangą", "klatka", "najsz kl_s", "tri_dl zebaty", "barbell pullover"],
  ["Pompki na kółkach gimnastycznych (ring dips)", "klatka", "kl_d triceps", "bark_p", "ring dips kolka gimnastyczne poręcze"],
  // Plecy: maszyny Hammer i nowe warianty
  ["Wiosłowanie na maszynie Hammer (iso-row)", "plecy", "najsz srodek", "bark_t kaptur_s biceps", "hammer strength iso lateral row hammer na plecy maszyna dzwigniowa"],
  ["Wiosłowanie na maszynie Hammer z góry (high row)", "plecy", "najsz", "srodek bark_t biceps", "hammer strength high row hammer na plecy z gory"],
  ["Ściąganie na maszynie Hammer (pulldown)", "plecy", "najsz", "srodek biceps bark_t", "hammer strength iso lateral pulldown hammer na plecy sciaganie maszyna"],
  ["Wiosłowanie na maszynie Hammer z dołu (low row)", "plecy", "srodek najsz", "bark_t kaptur_s biceps", "hammer strength low row hammer na plecy z dolu"],
  ["Wiosłowanie T-sztangą w podporze (na maszynie)", "plecy", "srodek najsz", "bark_t kaptur_s biceps", "chest supported t bar row lezac maszyna"],
  ["Wiosłowanie landmine jednorącz (Meadows row)", "plecy", "najsz srodek", "bark_t biceps przedr_zg", "meadows row landmine jednoracz"],
  ["Wiosłowanie sztangą leżąc na ławce (seal row)", "plecy", "srodek najsz", "bark_t kaptur_s biceps", "seal row lezac na lawce"],
  ["Wiosłowanie na suwnicy Smitha", "plecy", "najsz srodek", "bark_t biceps prost", "smith row wioslowanie"],
  ["Wiosłowanie na wyciągu górnym w klęku", "plecy", "najsz", "srodek biceps", "kneeling high pulley row"],
  ["Wiosłowanie na wyciągu do twarzy (wysoko)", "plecy", "srodek bark_t", "kaptur_s najsz biceps", "low pulley row to neck wiosłowanie wysoko"],
  ["Ściąganie drążka zza karku", "plecy", "najsz", "srodek biceps bark_t", "behind the neck pulldown"],
  ["Podciąganie z obciążeniem", "plecy", "najsz", "srodek biceps bark_t", "weighted pull up pas obciazenie"],
  ["Martwy ciąg ze sztangą heksagonalną (trap bar)", "plecy", "posl_w czworo prost", "dwug kaptur_g przedr_zg", "trap bar deadlift hex bar heksagonalna"],
  ["Martwy ciąg na maszynie Hammer", "plecy", "posl_w prost", "dwug czworo kaptur_g przedr_zg", "hammer strength deadlift maszyna"],
  ["Martwy ciąg z deficytu", "plecy", "prost posl_w dwug", "czworo kaptur_g przedr_zg", "deficit deadlift podwyzszenie pod stopami"],
  ["Szrugsy na suwnicy Smitha", "plecy", "kaptur_g", "kaptur_s", "smith shrug kaptury"],
  ["Rozciąganie gumy przed sobą (band pull apart)", "plecy", "bark_t srodek", "kaptur_s rotatory", "band pull apart guma"],
  ["Odwrotne unoszenie nóg (reverse hyper)", "plecy", "posl_w prost", "dwug", "reverse hyperextension"],
  // Nogi
  ["Przysiad na maszynie Hammer (V-squat)", "nogi", "czworo posl_w", "przyw dwug", "hammer strength v squat hammer na nogi maszyna przysiad"],
  ["Wypychanie na suwnicy – stopy wąsko", "nogi", "czworo", "posl_w", "narrow stance leg press waskie stopy"],
  ["Hack przysiad ze sztangą (sztanga za nogami)", "nogi", "czworo", "posl_w przyw", "barbell hack squat"],
  ["Hack przysiad – stopy wąsko", "nogi", "czworo", "posl_w", "narrow hack squat"],
  ["Przysiad ze sztangą szeroko", "nogi", "czworo posl_w przyw", "dwug prost", "wide stance squat szeroki przysiad"],
  ["Przysiad do skrzyni (box squat)", "nogi", "czworo posl_w", "dwug przyw prost", "box squat skrzynia"],
  ["Przysiad Zerchera", "nogi", "czworo posl_w", "prost brzuch biceps", "zercher squat"],
  ["Przysiad ze sztangą nad głową (overhead squat)", "nogi", "czworo posl_w", "bark_p kaptur_g brzuch prost", "overhead squat"],
  ["Przysiad z hantlami", "nogi", "czworo posl_w", "przyw dwug przedr_zg", "dumbbell squat hantle"],
  ["Przysiad z wyskokiem (jump squat)", "nogi", "czworo posl_w", "brzuchaty plaszczk", "jump squat wyskok"],
  ["Wykroki ze sztangą", "nogi", "czworo posl_w", "przyw posl_s dwug", "barbell lunge wypady sztanga"],
  ["Wykroki chodzone ze sztangą", "nogi", "czworo posl_w", "przyw posl_s dwug", "barbell walking lunge wypady"],
  ["Przysiad wykroczny na suwnicy Smitha", "nogi", "czworo posl_w", "przyw posl_s", "smith split squat"],
  ["Przysiad bułgarski ze sztangą", "nogi", "czworo posl_w", "przyw posl_s dwug", "bulgarian split squat sztanga"],
  ["Wejścia na skrzynię ze sztangą", "nogi", "czworo posl_w", "posl_s dwug", "barbell step up"],
  ["Martwy ciąg rumuński na suwnicy Smitha", "nogi", "dwug posl_w", "prost", "smith rdl stiff leg"],
  ["Przeciąganie linki między nogami (pull through)", "nogi", "posl_w dwug", "prost", "cable pull through"],
  ["Unoszenie tułowia na GHD (glute ham raise)", "nogi", "dwug", "posl_w brzuchaty", "glute ham raise ghd"],
  ["Uginanie nóg na piłce", "nogi", "dwug", "posl_w", "ball leg curl pilka"],
  ["Prostowanie nogi jednonóż na maszynie", "nogi", "czworo", "", "single leg extension jedna noga"],
  ["Wspięcia na palce na suwnicy Smitha", "nogi", "brzuchaty", "plaszczk", "smith calf raise lydki"],
  ["Wspięcia na palce w opadzie (osiołek)", "nogi", "brzuchaty", "plaszczk", "donkey calf raise lydki"],
  ["Mostek biodrowy jednonóż", "nogi", "posl_w posl_s", "dwug", "single leg glute bridge"],
  ["Zarzut sztangi (power clean)", "nogi", "posl_w czworo kaptur_g", "dwug prost bark_p przedr_zg", "power clean zarzut olimpijskie"],
  ["Thruster z kettlebell", "nogi", "czworo posl_w bark_p", "triceps brzuch", "thruster kettlebell przysiad z wyciskaniem"],
  ["Tureckie wstawanie (Turkish get-up)", "brzuch", "brzuch skosne bark_p", "posl_w czworo rotatory", "turkish get up kettlebell"],
  // Barki
  ["Wyciskanie na maszynie Hammer barkowej", "barki", "bark_p", "bark_b triceps", "hammer strength shoulder press hammer na barki maszyna"],
  ["Wyciskanie sztangi siedząc", "barki", "bark_p", "bark_b kl_g triceps", "seated barbell press ohp siedzac"],
  ["Wyciskanie hantli stojąc", "barki", "bark_p", "bark_b triceps brzuch", "standing dumbbell press"],
  ["Wyciskanie na suwnicy Smitha nad głowę", "barki", "bark_p", "bark_b triceps", "smith shoulder press"],
  ["Wyciskanie hantla jednorącz nad głowę", "barki", "bark_p", "bark_b triceps skosne", "one arm dumbbell press"],
  ["Wyciskanie na wyciągu nad głowę", "barki", "bark_p", "bark_b triceps", "cable shoulder press"],
  ["Unoszenie hantli bokiem siedząc", "barki", "bark_b", "bark_p kaptur_g", "seated lateral raise boczne siedzac"],
  ["Unoszenie hantla bokiem na ławce skośnej", "barki", "bark_b", "bark_t", "incline lateral raise"],
  ["Unoszenie sztangi w przód", "barki", "bark_p", "kl_g bark_b", "barbell front raise"],
  ["Unoszenie hantli w przód leżąc na ławce skośnej", "barki", "bark_p", "kl_g", "incline front raise"],
  ["Podciąganie hantli wzdłuż tułowia", "barki", "bark_b kaptur_g", "bark_p biceps", "dumbbell upright row"],
  ["Podciąganie wzdłuż tułowia na wyciągu", "barki", "bark_b kaptur_g", "bark_p biceps", "cable upright row"],
  ["Podciąganie wzdłuż tułowia na suwnicy Smitha", "barki", "bark_b kaptur_g", "bark_p biceps", "smith upright row"],
  ["Odwrotne rozpiętki leżąc na ławce skośnej", "barki", "bark_t", "srodek kaptur_s", "lying rear delt raise tylny bark"],
  ["Wiosłowanie linką na tylny bark", "barki", "bark_t", "srodek kaptur_s rotatory", "rope rear delt row tylny bark"],
  ["Wiosłowanie sztangą na tylny bark", "barki", "bark_t srodek", "kaptur_s biceps", "barbell rear delt row"],
  ["Wyciskanie kubańskie (cuban press)", "barki", "rotatory bark_t", "bark_b kaptur_s", "cuban press rotatory"],
  ["Rotacja wewnętrzna ramienia na wyciągu", "barki", "rotatory", "kl_s", "internal rotation"],
  ["Unoszenie hantli w płaszczyźnie łopatki (scaption)", "barki", "bark_p bark_b", "kaptur_d zebaty", "scaption litera y"],
  ["Unoszenie ramion bokiem z gumą", "barki", "bark_b", "bark_p kaptur_g", "band lateral raise guma"],
  // Ręce: biceps (dużo nowych wariantów uginania)
  ["Uginanie ramion z hantlami naprzemiennie", "rece", "biceps", "ramienny ramprom", "alternate dumbbell curl naprzemienne bica"],
  ["Uginanie ramion z hantlami siedząc", "rece", "biceps", "ramienny ramprom", "seated dumbbell curl siedzac bica"],
  ["Uginanie ramienia na modlitewniku hantlem (jednorącz)", "rece", "biceps_kr biceps_dl ramienny", "ramprom", "one arm preacher curl modlitewnik hantel"],
  ["Uginanie ramion na modlitewniku z hantlami", "rece", "biceps_kr biceps_dl ramienny", "ramprom", "dumbbell preacher curl modlitewnik"],
  ["Uginanie ramion na modlitewniku na wyciągu", "rece", "biceps_kr biceps_dl ramienny", "ramprom", "cable preacher curl modlitewnik wyciag"],
  ["Uginanie ramion na modlitewniku na maszynie", "rece", "biceps_kr biceps_dl ramienny", "ramprom", "machine preacher curl modlitewnik maszyna hammer"],
  ["Uginanie młotkowe na modlitewniku", "rece", "ramienny ramprom", "biceps", "preacher hammer curl mlotki modlitewnik"],
  ["Uginanie młotkowe naprzemiennie", "rece", "ramprom ramienny", "biceps", "alternate hammer curl mlotki"],
  ["Uginanie młotkowe na ławce skośnej", "rece", "ramprom ramienny biceps_dl", "biceps_kr", "incline hammer curl mlotki skos"],
  ["Uginanie ramion przy tułowiu (drag curl)", "rece", "biceps_dl", "biceps_kr ramienny", "drag curl"],
  ["Uginanie ramion na wyciągu górnym (double biceps)", "rece", "biceps_kr", "biceps_dl ramienny", "overhead cable curl double biceps brama gora"],
  ["Uginanie ramion leżąc na wyciągu", "rece", "biceps", "ramienny", "lying cable curl"],
  ["Uginanie ramion ze sztangą wąskim chwytem", "rece", "biceps_dl", "biceps_kr ramienny", "close grip barbell curl waski chwyt"],
  ["Uginanie ramion ze sztangą szerokim chwytem", "rece", "biceps_kr", "biceps_dl ramienny", "wide grip barbell curl szeroki chwyt"],
  ["Uginanie ramion ze sztangą łamaną wąsko", "rece", "biceps_dl", "biceps_kr ramienny", "close grip ez curl lamana"],
  ["Uginanie ramion nachwytem na modlitewniku", "rece", "ramprom ramienny", "biceps przedr_pr", "reverse preacher curl"],
  ["Uginanie ramion nachwytem na wyciągu", "rece", "ramprom ramienny", "biceps przedr_pr", "reverse cable curl"],
  ["Uginanie ramion z hantlami leżąc na ławce", "rece", "biceps_dl", "biceps_kr", "lying supine dumbbell curl"],
  ["Uginanie ramion ze sztangą leżąc przodem na ławce", "rece", "biceps_kr", "biceps_dl ramienny", "lying high bench barbell curl"],
  ["Uginanie ramion 21 (7+7+7)", "rece", "biceps", "ramienny ramprom", "21s dwudziestkajedynka siedem"],
  ["Uginanie ramion z hantlami na zewnątrz", "rece", "biceps_kr", "biceps_dl", "inner biceps curl na boki"],
  ["Uginanie koncentryczne stojąc w opadzie", "rece", "biceps ramienny", "ramprom", "standing concentration curl"],
  ["Uginanie Zottmana na modlitewniku", "rece", "biceps ramprom", "ramienny przedr_pr", "zottman preacher curl"],
  ["Uginanie ramion ekscentryczne (powolne opuszczanie)", "rece", "biceps", "ramienny ramprom", "negatywy ekscentryczne powolne opuszczanie eccentric curl"],
  // Ręce: triceps
  ["Wyciskanie JM (JM press)", "rece", "triceps", "kl_s bark_p", "jm press"],
  ["Wyciskanie Tate'a (Tate press)", "rece", "tri_bok tri_przys", "tri_dl", "tate press"],
  ["Pompki na poręczach (wersja na triceps)", "rece", "triceps", "kl_d bark_p", "dips triceps poręcze pionowo"],
  ["Pompki na ławce z obciążeniem", "rece", "triceps", "kl_d bark_p", "weighted bench dip talerz"],
  ["Prostowanie ramion na wyciągu z uchwytem V", "rece", "tri_bok tri_przys", "tri_dl", "v bar pushdown"],
  ["Prostowanie ramion leżąc na wyciągu", "rece", "triceps", "", "lying cable triceps extension"],
  ["Prostowanie ramion na wyciągu w klęku (zza głowy)", "rece", "tri_dl", "tri_bok tri_przys", "kneeling cable triceps extension"],
  ["Francuskie wyciskanie na ławce ujemnej", "rece", "triceps", "", "decline skull crusher"],
  ["Francuskie wyciskanie na ławce skośnej", "rece", "tri_dl", "tri_bok tri_przys", "incline skull crusher"],
  ["Prostowanie ramion z hantlem oburącz zza głowy", "rece", "tri_dl", "tri_bok tri_przys", "dumbbell overhead extension oburacz"],
  ["Wyciskanie wąskim chwytem na suwnicy Smitha", "rece", "triceps", "kl_s bark_p", "smith close grip"],
  ["Wyciskanie hantli wąsko (do siebie)", "rece", "triceps kl_s", "bark_p", "close grip dumbbell press"],
  // Ręce: przedramiona
  ["Uginanie palców ze sztangą", "rece", "przedr_zg", "", "finger curls palce chwyt"],
  ["Trzymanie talerzy w palcach (plate pinch)", "rece", "przedr_zg", "przedr_pr", "plate pinch chwyt talerze"],
  ["Uginanie nadgarstków za plecami", "rece", "przedr_zg", "", "behind the back wrist curl"],
  // Brzuch
  ["Spięcia brzucha na wyciągu stojąc", "brzuch", "brzuch", "skosne", "standing cable crunch allahy stojac"],
  ["Brzuszki z obciążeniem", "brzuch", "brzuch", "skosne", "weighted crunch talerz"],
  ["Brzuszki skośne", "brzuch", "skosne", "brzuch", "oblique crunch boki"],
  ["Skłony boczne na wyciągu górnym", "brzuch", "skosne", "brzuch", "cable side bend boki"],
  ["Przyciąganie kolan siedząc na ławce", "brzuch", "brzuch biodrowy", "skosne", "leg pull in seated knee tuck"],
  ["Siady z leżenia (sit-up)", "brzuch", "brzuch biodrowy", "skosne", "sit up siady"],
  ["Rolowanie sztangi (rollout)", "brzuch", "brzuch", "najsz skosne", "barbell rollout kolko sztanga"],
  ["Przyciąganie kolan na piłce", "brzuch", "brzuch", "biodrowy", "exercise ball pull in pilka"],
  ["Brzuszki odwrotne na wyciągu", "brzuch", "brzuch", "biodrowy", "cable reverse crunch"],
  ["Russian twist na wyciągu", "brzuch", "skosne", "brzuch", "cable russian twist skrety"],
  ["Dotykanie pięt leżąc (heel touches)", "brzuch", "skosne", "brzuch", "heel touchers piety"],
  // Cardio
  ["Liny bojowe (battle ropes)", "cardio", "serce", "bark_p bark_b brzuch", "battle ropes liny"],
  ["Rower poziomy (leżący)", "cardio", "serce", "czworo", "recumbent bike rower poziomy"],
  ["Schody ruchome (stepmill)", "cardio", "serce", "czworo posl_w", "stepmill schody"],
  ["Ciągnięcie sań", "cardio", "serce", "czworo posl_w dwug", "sled drag sanie"],
  ["Walka z cieniem (shadow boxing)", "cardio", "serce", "bark_p brzuch", "shadow boxing boks"],
  ["Rzuty piłką lekarską o ziemię (slam)", "cardio", "serce najsz brzuch", "bark_p posl_w", "medicine ball slam pilka lekarska"],
].map(([nazwa, partia, glowne, dodatkowe, slowa]) => {
  const g = rozwinMiesnie(glowne.split(" ").filter(Boolean));
  return {
    nazwa,
    partia,
    glowne: g,
    dodatkowe: rozwinMiesnie(dodatkowe.split(" ").filter(Boolean)).filter(m => !g.includes(m)),
    slowa: slowa || "",
  };
});

// Własne ćwiczenia użytkownika (zapisane w localStorage pod kluczem "wlasne"),
// ten sam format: { nazwa, partia, glowne: [...], dodatkowe: [...] }
let wlasne = JSON.parse(localStorage.getItem("wlasne")) || [];
// Krok 24: zdjęcia własnych ćwiczeń { nazwa: "id_zdjecia_z_bazy" albo "data:image/jpeg..." (własne zdjęcie) }
let zdjeciaWlasne = JSON.parse(localStorage.getItem("zdjeciaWlasne")) || {};

// Stare własne ćwiczenia mają ogólne mięśnie ("triceps", "posl"...).
// Zamieniamy je na dokładne (triceps -> 3 głowy), nic się nie gubi.
function ujednolicWlasne() {
  wlasne.forEach(w => {
    w.glowne = rozwinMiesnie(w.glowne);
    w.dodatkowe = rozwinMiesnie(w.dodatkowe).filter(m => !w.glowne.includes(m));
    if (!PARTIE[w.partia]) w.partia = w.glowne.length ? MIESNIE[w.glowne[0]].partia : "inne";
  });
}

// CWICZENIA = wbudowane + własne. Cała reszta aplikacji korzysta tylko z tej listy,
// więc własne ćwiczenia same pojawiają się w podpowiedziach, na sylwetce i w podsumowaniu.
let CWICZENIA = [];
function polaczCwiczenia() {
  ujednolicWlasne();
  CWICZENIA = [...WBUDOWANE, ...wlasne.map(w => ({ ...w, wlasne: true }))];
}
function zapiszWlasne() {
  ujednolicWlasne();
  localStorage.setItem("wlasne", JSON.stringify(wlasne));
  localStorage.setItem("zdjeciaWlasne", JSON.stringify(zdjeciaWlasne));
  polaczCwiczenia();
}
polaczCwiczenia();

function znajdzCwiczenie(nazwa) {
  const n = nazwa.toLowerCase();
  return CWICZENIA.find(c => c.nazwa.toLowerCase() === n);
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

// Grupy mięśni (np. "Triceps" = 3 głowy) – do podsumowania tygodnia
function grupyMiesni(ids) {
  return [...new Set(ids.map(m => MIESNIE[m].grupa))];
}
function kolorGrupy(grupa) {
  const id = Object.keys(MIESNIE).find(m => MIESNIE[m].grupa === grupa);
  return PARTIE[MIESNIE[id].partia].kolor;
}

// Krótki opis mięśni: cała grupa -> sama nazwa grupy ("Triceps"), część -> dokładne nazwy.
// np. ["tri_dl"] -> "Triceps – głowa długa", ["tri_dl","tri_bok","tri_przys"] -> "Triceps"
// Zwraca listę [{ nazwa, kolor }] (do legendy) – opisMiesni() skleja ją w tekst.
function pozycjeMiesni(ids) {
  const wynik = [];
  grupyMiesni(ids).forEach(g => {
    const wGrupie = Object.keys(MIESNIE).filter(m => MIESNIE[m].grupa === g);
    const wybrane = ids.filter(m => MIESNIE[m].grupa === g);
    const kolor = PARTIE[MIESNIE[wybrane[0]].partia].kolor;
    if (wGrupie.length > 1 && wybrane.length === wGrupie.length) wynik.push({ nazwa: g, kolor });
    else {
      // "Triceps – głowa boczna" + "Triceps – głowa przyśrodkowa" -> "Triceps (głowa boczna, przyśrodkowa)"
      const czesci = wybrane.map(m => MIESNIE[m].nazwa.split(" – "));
      if (czesci.length > 1 && czesci.every(c => c.length === 2 && c[0] === czesci[0][0])) {
        const ogon = czesci.map((c, i) => (i > 0 ? c[1].replace(/^głowa /, "") : c[1]));
        wynik.push({ nazwa: `${czesci[0][0]} (${ogon.join(", ")})`, kolor });
      } else wybrane.forEach(m => wynik.push({ nazwa: MIESNIE[m].nazwa, kolor }));
    }
  });
  return wynik;
}
function opisMiesni(ids) {
  return pozycjeMiesni(ids).map(p => p.nazwa).join(", ");
}

// Ikona ćwiczenia: zdjęcie (krok 24, zdjecia.js), a gdy go nie ma – kółko z ikoną w kolorze partii.
// naWybor – co zrobić po kliknięciu „Wybierz” w powiększeniu (np. w podpowiedziach).
function ikonaCwiczenia(nazwa, naWybor) {
  if (typeof miniaturaCwiczenia === "function") {
    const m = miniaturaCwiczenia(nazwa, naWybor);
    if (m) return m;
  }
  const p = PARTIE[partiaCwiczenia(nazwa)];
  const el = document.createElement("span");
  el.className = "ikona";
  el.style.background = p.kolor;
  el.textContent = p.ikona;
  el.title = p.nazwa;
  return el;
}
