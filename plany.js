// =====================================================
// PLANY TRENINGOWE (krok 23) – DANE
//
// Każdy plan: ile dni w tygodniu, dla kogo, opis, w które dni tygodnia trenować
// i treningi z ćwiczeniami [nazwa z listy ćwiczeń, serie, powtórzenia, uwaga].
// Nazwy ćwiczeń są DOKŁADNIE takie jak w cwiczenia.js (sylwetka i wyszukiwarka je znają).
//
// Skąd to jest (szczegóły w ŹRÓDŁA na dole pliku):
// - plany „WK”: M. Sakowski, „Fundamenty treningu siłowego kobiet i mężczyzn” (Warszawski Koks):
//   FBW dla początkujących (str. 94–96) i plan dla średnio zaawansowanych (str. 97–98),
// - reszta to popularne podziały (FBW, Góra/Dół, Push/Pull/Nogi, split), ułożone według badań:
//   każda partia najlepiej ok. 2× w tygodniu, ok. 10–20 serii na partię tygodniowo,
//   głównie 6–12 powtórzeń, 1–3 powtórzenia „w zapasie” (szczegóły w opisach).
// =====================================================
 
// tydzien: 7 pól Pn..Nd, w każdym numer treningu (0 = pierwszy) albo null = wolne
const PLANY = [
  // ======================= 3 DNI =======================
  {
    id: "wk-fbw", dni: 3, poziom: "Początkujący", wk: true,
    nazwa: "FBW Sakera (WK)",
    krotko: "Całe ciało 3× w tygodniu, treningi A i B na zmianę. Głównie 5 serii po 5.",
    opis: "Plan dla początkujących z ebooka Michała Sakowskiego (Warszawski Koks). Dużo serii po mało powtórzeń, " +
      "żeby nauczyć się techniki podstawowych bojów. Treningi A i B robisz na zmianę: w jednym tygodniu A-B-A, " +
      "w następnym B-A-B. Między treningami ok. 48 h przerwy, raz w tygodniu 72 h.",
    progresja: "Co trening dokładaj ciężar: martwy ciąg i przysiad +5 kg, reszta 5×5 +2,5 kg (kobiety: +2,5 kg i +1 kg). " +
      "Gdy stanie (nie zrobisz 5×5), zdejmij 10% ciężaru i progresuj od nowa. Gdy stoi prawie stale – czas na plan dla średnio zaawansowanych.",
    tydzien: [0, null, 1, null, 0, null, null],
    zmianaTygodnia: "W kolejnym tygodniu na odwrót: Pn B, Śr A, Pt B.",
    // Wersja dla kobiet różni się tylko akcesoriami (w ebooku są dwie tabelki)
    treningi: {
      m: [
        { nazwa: "FBW A", cw: [
          ["Przysiad ze sztangą", 5, "5"],
          ["Wyciskanie sztangi na ławce płaskiej", 5, "5"],
          ["Wiosłowanie sztangą", 5, "5", "podchwytem, tułów ok. 45°"],
          ["Unoszenie hantli bokiem", 3, "8"],
          ["Uginanie ramion z hantlami", 3, "8", "biceps – dowolne ćwiczenie, które czujesz"],
          ["Prostowanie ramion na wyciągu", 3, "8", "triceps – dowolne ćwiczenie, które czujesz"],
          ["Allahy (spięcia na wyciągu)", 3, "8"],
          ["Wspięcia na palce", 3, "8", "noga wyprostowana w kolanie"],
        ] },
        { nazwa: "FBW B", cw: [
          ["Martwy ciąg", 5, "5"],
          ["Wyciskanie żołnierskie (OHP)", 5, "5"],
          ["Podciąganie podchwytem", 5, "5", "wąsko; za trudne? z gumą"],
          ["Wyciskanie wąskim chwytem", 3, "8"],
          ["Uginanie ramion ze sztangą", 3, "8"],
          ["Plank", 3, "max", "deska – jak najdłużej"],
          ["Wspięcia na palce", 3, "8"],
        ] },
      ],
      k: [
        { nazwa: "FBW A", cw: [
          ["Przysiad ze sztangą", 5, "5"],
          ["Wyciskanie sztangi na ławce płaskiej", 5, "5"],
          ["Wiosłowanie sztangą", 5, "5", "podchwytem, tułów ok. 45°"],
          ["Unoszenie hantli bokiem", 3, "8"],
          ["Hip thrust", 3, "8"],
          ["Allahy (spięcia na wyciągu)", 3, "8"],
          ["Wspięcia na palce", 3, "8", "noga wyprostowana w kolanie"],
        ] },
        { nazwa: "FBW B", cw: [
          ["Martwy ciąg", 5, "5"],
          ["Wyciskanie żołnierskie (OHP)", 5, "5"],
          ["Podciąganie podchwytem", 5, "5", "wąsko; za trudne? z gumą"],
          ["Zakroki", 3, "8", "na każdą nogę"],
          ["Odwodzenie nóg na maszynie", 3, "8"],
          ["Plank", 3, "max", "deska – jak najdłużej"],
          ["Wspięcia na palce", 3, "8"],
        ] },
      ],
    },
  },
  {
    id: "fbw-abc", dni: 3, poziom: "Początkujący i średni",
    nazwa: "FBW A / B / C",
    krotko: "Całe ciało 3× w tygodniu, za każdym razem inne ćwiczenia. Pod budowę mięśni.",
    opis: "Każda partia pracuje 3 razy w tygodniu, a ćwiczenia się nie powtarzają, więc mniej nudy i mniej " +
      "przeciążeń tych samych stawów. Badania: trenowanie partii co najmniej 2× w tygodniu daje lepsze efekty niż 1×. " +
      "Dobry wybór, gdy masz tylko 3 dni.",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach (np. 3×12), dołóż ciężar i wróć do dolnej (3×8). " +
      "Kończ serię 1–3 powtórzenia przed upadkiem mięśniowym.",
    tydzien: [0, null, 1, null, 2, null, null],
    treningi: [
      { nazwa: "FBW A", cw: [
        ["Przysiad ze sztangą", 3, "6–8"],
        ["Wyciskanie sztangi na ławce płaskiej", 3, "6–8"],
        ["Wiosłowanie hantlem", 3, "8–12"],
        ["Uginanie nóg leżąc", 2, "10–15"],
        ["Unoszenie hantli bokiem", 3, "12–15"],
        ["Uginanie ramion z hantlami", 2, "10–12"],
      ] },
      { nazwa: "FBW B", cw: [
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wyciskanie hantli nad głowę", 3, "8–10"],
        ["Ściąganie drążka wyciągu górnego", 3, "8–12"],
        ["Wykroki chodzone", 2, "10–12", "na każdą nogę"],
        ["Pompki na poręczach (dipy)", 2, "8–12"],
        ["Face pull", 2, "12–15"],
      ] },
      { nazwa: "FBW C", cw: [
        ["Wypychanie na suwnicy (leg press)", 3, "10–12"],
        ["Wyciskanie hantli na ławce skośnej", 3, "8–12"],
        ["Podciąganie na drążku", 3, "6–10", "za trudne? z gumą"],
        ["Hip thrust", 3, "8–12"],
        ["Prostowanie ramion na wyciągu", 2, "10–15"],
        ["Wspięcia na palce", 3, "10–15"],
      ] },
    ],
  },
  {
    id: "ppl-3", dni: 3, poziom: "Średni",
    nazwa: "Push / Pull / Nogi",
    krotko: "Dzień pchania, dzień ciągnięcia i dzień nóg. Każda partia raz w tygodniu.",
    opis: "Bardzo popularny podział: Push = klatka, barki, triceps; Pull = plecy, biceps, tył barków; Nogi = nogi i brzuch. " +
      "Przy 3 dniach każda partia pracuje tylko 1× w tygodniu – według badań to trochę słabsze niż 2×, " +
      "ale dużo osób tak lubi. Jeśli zależy Ci na maksymalnych efektach z 3 dni, wybierz FBW.",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż ciężar. Kończ serię 1–2 powtórzenia przed upadkiem.",
    tydzien: [0, null, 1, null, 2, null, null],
    treningi: [
      { nazwa: "Push", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "6–8"],
        ["Wyciskanie hantli na ławce skośnej", 3, "8–12"],
        ["Wyciskanie hantli nad głowę", 3, "8–12"],
        ["Unoszenie hantli bokiem", 3, "12–15"],
        ["Prostowanie ramion na wyciągu", 3, "10–12"],
        ["Prostowanie ramion na wyciągu zza głowy", 2, "10–12"],
      ] },
      { nazwa: "Pull", cw: [
        ["Podciąganie na drążku", 4, "6–10", "za trudne? z gumą albo ściąganie drążka"],
        ["Wiosłowanie sztangą", 3, "8–10"],
        ["Wiosłowanie na wyciągu dolnym", 3, "10–12"],
        ["Face pull", 3, "12–15"],
        ["Uginanie ramion ze sztangą", 3, "8–12"],
        ["Uginanie młotkowe", 2, "10–12"],
      ] },
      { nazwa: "Nogi", cw: [
        ["Przysiad ze sztangą", 4, "6–8"],
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wypychanie na suwnicy (leg press)", 3, "10–12"],
        ["Uginanie nóg leżąc", 3, "10–12"],
        ["Wspięcia na palce", 4, "10–15"],
        ["Allahy (spięcia na wyciągu)", 3, "10–15"],
      ] },
    ],
  },
 
  // ======================= 4 DNI =======================
  {
    id: "gora-dol", dni: 4, poziom: "Średni",
    nazwa: "Góra / Dół (Upper / Lower)",
    krotko: "2× góra ciała, 2× nogi. Jeden dzień cięższy (siła), drugi pod mięśnie.",
    opis: "Najpopularniejszy plan na 4 dni. Każda partia pracuje 2× w tygodniu, czyli tyle, ile zalecają badania. " +
      "Pierwsza połowa tygodnia jest cięższa (mniej powtórzeń, siła), druga lżejsza i z większą liczbą powtórzeń (masa mięśniowa).",
    progresja: "Ciężkie dni: gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż 2,5–5 kg. " +
      "Lżejsze dni: najpierw dokładaj powtórzenia, potem ciężar. Kończ serię 1–3 powtórzenia przed upadkiem.",
    tydzien: [0, 1, null, 2, 3, null, null],
    treningi: [
      { nazwa: "Góra A (ciężko)", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "5–6"],
        ["Wiosłowanie sztangą", 4, "6–8"],
        ["Wyciskanie żołnierskie (OHP)", 3, "6–8"],
        ["Podciąganie na drążku", 3, "6–10"],
        ["Uginanie ramion ze sztangą", 2, "8–10"],
        ["Wyciskanie wąskim chwytem", 2, "8–10"],
      ] },
      { nazwa: "Dół A (ciężko)", cw: [
        ["Przysiad ze sztangą", 4, "5–6"],
        ["Martwy ciąg rumuński", 3, "6–8"],
        ["Wypychanie na suwnicy (leg press)", 3, "8–10"],
        ["Uginanie nóg leżąc", 3, "8–10"],
        ["Wspięcia na palce", 4, "8–12"],
        ["Allahy (spięcia na wyciągu)", 3, "10–15"],
      ] },
      { nazwa: "Góra B (masa)", cw: [
        ["Wyciskanie hantli na ławce skośnej", 3, "8–12"],
        ["Ściąganie drążka wyciągu górnego", 3, "10–12"],
        ["Wiosłowanie na wyciągu dolnym", 3, "10–12"],
        ["Rozpiętki na bramie", 3, "12–15"],
        ["Unoszenie hantli bokiem", 3, "12–15"],
        ["Uginanie ramion z hantlami", 3, "10–12"],
        ["Prostowanie ramion na wyciągu", 3, "10–12"],
      ] },
      { nazwa: "Dół B (masa)", cw: [
        ["Przysiad bułgarski", 3, "8–12", "na każdą nogę"],
        ["Hip thrust", 3, "8–12"],
        ["Prostowanie nóg na maszynie", 3, "12–15"],
        ["Uginanie nóg siedząc", 3, "10–15"],
        ["Wspięcia na palce siedząc", 3, "12–15"],
        ["Unoszenie nóg w zwisie", 3, "10–15"],
      ] },
    ],
  },
  {
    id: "wk-sredni", dni: 4, poziom: "Średnio zaawansowany", wk: true,
    nazwa: "Plan średnio zaawansowany (WK)",
    krotko: "4 różne dni: siła na całe ciało, masa nogi, masa góra i lżejsze FBW na koniec.",
    opis: "Plan z ebooka Michała Sakowskiego dla osób, które nie dokładają już ciężaru z treningu na trening. " +
      "W tygodniu jest dzień siłowy, dwa dni pod masę i dzień „wytrzymałościowy”, więc każda partia dostaje różne bodźce. " +
      "W ebooku ćwiczenia są opisane ogólnie (np. „push obunóż”, „przyciąganie pionowo”, „akcesorium”) – " +
      "konkretne ćwiczenia z listy aplikacji dobrałem tak, żeby pasowały. Możesz je wymieniać na podobne, " +
      "szczególnie pod swoje słabsze partie.",
    progresja: "Ciężar zwiększaj z tygodnia na tydzień, a nie z treningu na trening. Dzień 1: 4 serie po 3–5, " +
      "dni 2 i 3: 4×8–10, dzień 4: 2×12–15. Dbaj o równowagę: tyle samo ćwiczeń pchających, co ciągnących.",
    tydzien: [0, null, 1, 2, null, 3, null],
    treningi: [
      { nazwa: "1. Power FBW", cw: [
        ["Przysiad ze sztangą", 4, "3–5", "push obunóż"],
        ["Martwy ciąg", 4, "3–5", "pull obunóż"],
        ["Wyciskanie sztangi na ławce płaskiej", 4, "3–5", "wyciskanie poziomo"],
        ["Podciąganie na drążku", 4, "3–5", "przyciąganie pionowo; za łatwe? z obciążeniem"],
        ["Wyciskanie żołnierskie (OHP)", 4, "3–5", "wyciskanie pionowo"],
        ["Unoszenie hantli bokiem", 2, "8–10", "akcesorium"],
      ] },
      { nazwa: "2. Hyper Low", cw: [
        ["Przysiad przedni", 4, "8–10", "push obunóż"],
        ["Martwy ciąg rumuński", 4, "8–10", "pull obunóż"],
        ["Przysiad bułgarski", 4, "8–10", "push jednonóż"],
        ["Hip thrust", 4, "8–10", "pull dowolnie"],
        ["Uginanie nóg leżąc", 2, "8–10", "akcesorium"],
        ["Uginanie nordyckie (nordic curl)", 2, "8–10", "akcesorium (żurawie)"],
        ["Wspięcia na palce", 2, "8–10", "akcesorium"],
      ] },
      { nazwa: "3. Hyper Up", cw: [
        ["Wyciskanie hantli na ławce skośnej", 4, "8–10", "wyciskanie poziomo"],
        ["Ściąganie drążka wyciągu górnego", 4, "8–10", "przyciąganie pionowo"],
        ["Wyciskanie hantli nad głowę", 4, "8–10", "wyciskanie pionowo"],
        ["Wiosłowanie hantlem", 4, "8–10", "przyciąganie poziomo"],
        ["Uginanie ramion z hantlami", 2, "8–10", "biceps"],
        ["Prostowanie ramion na wyciągu", 2, "8–10", "triceps"],
        ["Face pull", 2, "8–10", "akcesorium"],
      ] },
      { nazwa: "4. Balans FBW", cw: [
        ["Wypychanie na suwnicy (leg press)", 2, "12–15", "push/pull dół"],
        ["Pompki na poręczach (dipy)", 2, "12–15", "wyciskanie dowolne"],
        ["Wiosłowanie na wyciągu dolnym", 2, "12–15", "przyciąganie dowolne"],
        ["Unoszenie hantli bokiem", 2, "8–10", "akcesorium"],
        ["Odwrotne rozpiętki w opadzie tułowia", 2, "8–10", "akcesorium (wznosy w opadzie)"],
        ["Unoszenie ramion w literę Y na ławce skośnej", 2, "8–10", "akcesorium (Y raise)"],
        ["Łódka (hollow body)", 2, "max", "akcesorium – brzuch"],
      ] },
    ],
  },
  {
    id: "split-4", dni: 4, poziom: "Średni",
    nazwa: "Split 4 dni (klasyczny)",
    krotko: "Klatka + triceps, plecy + biceps, nogi, barki + brzuch.",
    opis: "Klasyczny „kulturystyczny” podział: każdy dzień to inne partie. Każda partia pracuje mocno raz w tygodniu " +
      "(triceps, biceps i barki dodatkowo pomagają w innych dniach). Badania pokazują, że 2× w tygodniu jest trochę lepsze, " +
      "więc jeśli dopiero zaczynasz – lepiej Góra/Dół.",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż ciężar. Kończ serię 0–2 powtórzenia przed upadkiem.",
    tydzien: [0, 1, null, 2, 3, null, null],
    treningi: [
      { nazwa: "Klatka + triceps", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "6–8"],
        ["Wyciskanie hantli na ławce skośnej", 3, "8–10"],
        ["Rozpiętki na bramie", 3, "12–15"],
        ["Pompki na poręczach (dipy)", 3, "8–12"],
        ["Prostowanie ramion na wyciągu", 3, "10–12"],
        ["Prostowanie ramion na wyciągu zza głowy", 3, "10–12"],
      ] },
      { nazwa: "Plecy + biceps", cw: [
        ["Podciąganie na drążku", 4, "6–10"],
        ["Wiosłowanie sztangą", 4, "8–10"],
        ["Ściąganie uchwytu V na wyciągu górnym", 3, "10–12"],
        ["Wiosłowanie na wyciągu dolnym", 3, "10–12"],
        ["Uginanie ramion ze sztangą", 3, "8–12"],
        ["Uginanie młotkowe", 3, "10–12"],
      ] },
      { nazwa: "Nogi", cw: [
        ["Przysiad ze sztangą", 4, "6–8"],
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wypychanie na suwnicy (leg press)", 3, "10–12"],
        ["Uginanie nóg leżąc", 3, "10–12"],
        ["Prostowanie nóg na maszynie", 3, "12–15"],
        ["Wspięcia na palce", 4, "10–15"],
      ] },
      { nazwa: "Barki + brzuch", cw: [
        ["Wyciskanie żołnierskie (OHP)", 4, "6–8"],
        ["Unoszenie hantli bokiem", 4, "12–15"],
        ["Unoszenie ramienia bokiem na wyciągu", 3, "12–15"],
        ["Odwrotne rozpiętki na maszynie", 3, "12–15"],
        ["Face pull", 3, "12–15"],
        ["Allahy (spięcia na wyciągu)", 3, "10–15"],
        ["Unoszenie nóg w zwisie", 3, "10–15"],
      ] },
    ],
  },
 
  // ======================= 5 DNI =======================
  {
    id: "ppl-ul", dni: 5, poziom: "Średni i zaawansowany",
    nazwa: "PPL + Góra / Dół",
    krotko: "Push, Pull, Nogi, potem Góra i Dół. Każda partia 2× w tygodniu.",
    opis: "Połączenie dwóch najpopularniejszych podziałów: najpierw Push / Pull / Nogi, a pod koniec tygodnia " +
      "jeszcze raz cała góra i całe nogi. Dzięki temu każda partia pracuje 2× w tygodniu, a treningi nie są za długie.",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż ciężar. Kończ serię 1–2 powtórzenia przed upadkiem. " +
      "Środa i niedziela wolne – regeneracja też buduje mięśnie.",
    tydzien: [0, 1, 2, null, 3, 4, null],
    treningi: [
      { nazwa: "Push", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "6–8"],
        ["Wyciskanie hantli nad głowę", 3, "8–10"],
        ["Wyciskanie hantli na ławce skośnej", 3, "8–12"],
        ["Unoszenie hantli bokiem", 3, "12–15"],
        ["Prostowanie ramion na wyciągu zza głowy", 3, "10–12"],
      ] },
      { nazwa: "Pull", cw: [
        ["Podciąganie na drążku", 4, "6–10"],
        ["Wiosłowanie sztangą", 3, "8–10"],
        ["Wiosłowanie na wyciągu dolnym", 3, "10–12"],
        ["Face pull", 3, "12–15"],
        ["Uginanie ramion ze sztangą", 3, "8–12"],
      ] },
      { nazwa: "Nogi", cw: [
        ["Przysiad ze sztangą", 4, "6–8"],
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wypychanie na suwnicy (leg press)", 3, "10–12"],
        ["Uginanie nóg leżąc", 3, "10–12"],
        ["Wspięcia na palce", 4, "10–15"],
      ] },
      { nazwa: "Góra", cw: [
        ["Wyciskanie hantli na ławce płaskiej", 3, "8–12"],
        ["Ściąganie drążka wyciągu górnego", 3, "10–12"],
        ["Wiosłowanie hantlem", 3, "10–12"],
        ["Unoszenie ramienia bokiem na wyciągu", 3, "12–15"],
        ["Uginanie ramion z hantlami", 2, "10–12"],
        ["Prostowanie ramion na wyciągu", 2, "10–12"],
      ] },
      { nazwa: "Dół", cw: [
        ["Martwy ciąg", 3, "4–6"],
        ["Przysiad bułgarski", 3, "8–12", "na każdą nogę"],
        ["Hip thrust", 3, "8–12"],
        ["Uginanie nóg siedząc", 3, "10–15"],
        ["Wspięcia na palce siedząc", 3, "12–15"],
        ["Unoszenie nóg w zwisie", 3, "10–15"],
      ] },
    ],
  },
  {
    id: "split-5", dni: 5, poziom: "Zaawansowany",
    nazwa: "Split 5 dni (bro split)",
    krotko: "Klatka, plecy, nogi, barki, ręce – każdy dzień jedna partia.",
    opis: "Klasyczny plan kulturystów: jedna partia dziennie i dużo serii na nią. Każda partia mocno raz w tygodniu " +
      "(mniejsze mięśnie pomagają też w innych dniach). Według badań 2× w tygodniu jest trochę lepsze przy tej samej liczbie serii, " +
      "dlatego dla większości lepszy będzie PPL + Góra/Dół. Ten plan jest dla tych, którzy lubią „zajechać” jedną partię.",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż ciężar. Kończ serię 0–2 powtórzenia przed upadkiem.",
    tydzien: [0, 1, 2, 3, 4, null, null],
    treningi: [
      { nazwa: "Klatka", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "6–8"],
        ["Wyciskanie hantli na ławce skośnej", 4, "8–10"],
        ["Wyciskanie na maszynie (chest press)", 3, "10–12"],
        ["Rozpiętki na bramie", 3, "12–15"],
        ["Pompki na poręczach (dipy)", 3, "8–12"],
      ] },
      { nazwa: "Plecy", cw: [
        ["Martwy ciąg", 3, "4–6"],
        ["Podciąganie na drążku", 4, "6–10"],
        ["Wiosłowanie sztangą", 4, "8–10"],
        ["Ściąganie drążka wyciągu wąskim chwytem", 3, "10–12"],
        ["Wiosłowanie hantlem", 3, "10–12"],
        ["Szrugsy z hantlami", 3, "10–15"],
      ] },
      { nazwa: "Nogi", cw: [
        ["Przysiad ze sztangą", 4, "6–8"],
        ["Wypychanie na suwnicy (leg press)", 4, "10–12"],
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wykroki chodzone", 3, "10–12", "na każdą nogę"],
        ["Uginanie nóg leżąc", 3, "10–12"],
        ["Prostowanie nóg na maszynie", 3, "12–15"],
        ["Wspięcia na palce", 4, "10–15"],
      ] },
      { nazwa: "Barki", cw: [
        ["Wyciskanie żołnierskie (OHP)", 4, "6–8"],
        ["Arnoldki", 3, "8–12"],
        ["Unoszenie hantli bokiem", 4, "12–15"],
        ["Unoszenie ramion bokiem na wyciągu (oburącz)", 3, "12–15"],
        ["Odwrotne rozpiętki w opadzie tułowia", 3, "12–15"],
        ["Face pull", 3, "12–15"],
      ] },
      { nazwa: "Ręce + brzuch", cw: [
        ["Wyciskanie wąskim chwytem", 4, "6–8"],
        ["Uginanie ramion ze sztangą", 4, "8–10"],
        ["Prostowanie ramion na wyciągu zza głowy", 3, "10–12"],
        ["Uginanie ramion na modlitewniku", 3, "10–12"],
        ["Prostowanie ramion na wyciągu", 3, "12–15"],
        ["Uginanie młotkowe", 3, "10–12"],
        ["Allahy (spięcia na wyciągu)", 3, "10–15"],
        ["Unoszenie nóg w zwisie", 3, "10–15"],
      ] },
    ],
  },
 
  // ======================= 6 DNI =======================
  {
    id: "ppl-6", dni: 6, poziom: "Zaawansowany",
    nazwa: "Push / Pull / Nogi ×2",
    krotko: "PPL dwa razy w tygodniu: pierwsza runda cięższa, druga pod masę.",
    opis: "Najpopularniejszy plan na 6 dni. Każda partia pracuje 2× w tygodniu, za każdym razem trochę innymi ćwiczeniami. " +
      "Dużo pracy – dla osób, które mają czas i dobrze się regenerują (sen, jedzenie).",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż ciężar. Kończ serię 1–3 powtórzenia przed upadkiem – " +
      "przy 6 treningach w tygodniu zmęczenie szybko się zbiera. Co 6–8 tygodni zrób lżejszy tydzień.",
    tydzien: [0, 1, 2, 3, 4, 5, null],
    treningi: [
      { nazwa: "Push A", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "5–8"],
        ["Wyciskanie żołnierskie (OHP)", 3, "6–8"],
        ["Wyciskanie hantli na ławce skośnej", 3, "8–12"],
        ["Unoszenie hantli bokiem", 3, "12–15"],
        ["Prostowanie ramion na wyciągu", 3, "10–12"],
      ] },
      { nazwa: "Pull A", cw: [
        ["Martwy ciąg", 3, "4–6"],
        ["Podciąganie na drążku", 3, "6–10"],
        ["Wiosłowanie na wyciągu dolnym", 3, "10–12"],
        ["Face pull", 3, "12–15"],
        ["Uginanie ramion ze sztangą", 3, "8–12"],
      ] },
      { nazwa: "Nogi A", cw: [
        ["Przysiad ze sztangą", 4, "5–8"],
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wypychanie na suwnicy (leg press)", 3, "10–12"],
        ["Uginanie nóg leżąc", 3, "10–12"],
        ["Wspięcia na palce", 4, "10–15"],
      ] },
      { nazwa: "Push B", cw: [
        ["Wyciskanie sztangi na ławce skośnej", 4, "6–10"],
        ["Wyciskanie hantli nad głowę", 3, "8–12"],
        ["Rozpiętki na bramie", 3, "12–15"],
        ["Unoszenie ramienia bokiem na wyciągu", 3, "12–15"],
        ["Prostowanie ramion na wyciągu zza głowy", 3, "10–12"],
      ] },
      { nazwa: "Pull B", cw: [
        ["Wiosłowanie sztangą", 4, "6–10"],
        ["Ściąganie drążka wyciągu górnego", 3, "10–12"],
        ["Wiosłowanie hantlem", 3, "10–12"],
        ["Odwrotne rozpiętki na maszynie", 3, "12–15"],
        ["Uginanie młotkowe", 3, "10–12"],
      ] },
      { nazwa: "Nogi B", cw: [
        ["Hack przysiad (hack squat)", 3, "8–12"],
        ["Hip thrust", 3, "8–12"],
        ["Przysiad bułgarski", 3, "8–12", "na każdą nogę"],
        ["Uginanie nóg siedząc", 3, "10–15"],
        ["Wspięcia na palce siedząc", 3, "12–15"],
        ["Unoszenie nóg w zwisie", 3, "10–15"],
      ] },
    ],
  },
  {
    id: "arnold", dni: 6, poziom: "Zaawansowany",
    nazwa: "Arnold split",
    krotko: "Klatka + plecy, barki + ręce, nogi – dwa razy w tygodniu.",
    opis: "Podział, którym trenował Arnold Schwarzenegger: przeciwne mięśnie (klatka i plecy) w jeden dzień, potem barki z rękami, " +
      "potem nogi, i od nowa. Każda partia 2× w tygodniu. Treningi klatka + plecy są długie, ale bardzo „pompujące”. " +
      "W drugiej rundzie tygodnia możesz wymienić ćwiczenia na podobne (np. sztangę na hantle).",
    progresja: "Gdy zrobisz górną granicę powtórzeń we wszystkich seriach, dołóż ciężar. Kończ serię 1–3 powtórzenia przed upadkiem. " +
      "Co 6–8 tygodni zrób lżejszy tydzień.",
    tydzien: [0, 1, 2, 0, 1, 2, null],
    treningi: [
      { nazwa: "Klatka + plecy", cw: [
        ["Wyciskanie sztangi na ławce płaskiej", 4, "6–10"],
        ["Podciąganie na drążku", 4, "6–10"],
        ["Wyciskanie hantli na ławce skośnej", 3, "8–12"],
        ["Wiosłowanie sztangą", 3, "8–10"],
        ["Rozpiętki na bramie", 3, "12–15"],
        ["Ściąganie linki prostymi rękami (pullover na wyciągu)", 3, "12–15"],
      ] },
      { nazwa: "Barki + ręce", cw: [
        ["Wyciskanie żołnierskie (OHP)", 4, "6–8"],
        ["Unoszenie hantli bokiem", 4, "12–15"],
        ["Odwrotne rozpiętki w opadzie tułowia", 3, "12–15"],
        ["Uginanie ramion ze sztangą", 3, "8–12"],
        ["Francuskie wyciskanie", 3, "8–12"],
        ["Uginanie młotkowe", 2, "10–12"],
        ["Prostowanie ramion na wyciągu", 2, "10–15"],
      ] },
      { nazwa: "Nogi", cw: [
        ["Przysiad ze sztangą", 4, "6–8"],
        ["Martwy ciąg rumuński", 3, "8–10"],
        ["Wypychanie na suwnicy (leg press)", 3, "10–12"],
        ["Uginanie nóg leżąc", 3, "10–12"],
        ["Wspięcia na palce", 4, "10–15"],
        ["Unoszenie nóg w zwisie", 3, "10–15"],
      ] },
    ],
  },
];
 
// Zasady, na których opierają się plany (pokazujemy na górze zakładki)
const ZASADY_PLANOW = [
  ["🔁", "Każda partia ok. 2× w tygodniu", "daje trochę lepsze efekty niż raz w tygodniu (przy tej samej liczbie serii)."],
  ["📊", "10–20 serii na partię tygodniowo", "więcej serii = więcej mięśni, ale każda kolejna daje coraz mniej. Początkujący: dolna granica."],
  ["🎯", "Głównie 6–12 powtórzeń", "pod mięśnie; 3–6 pod siłę. Kończ serię 1–3 powtórzenia przed upadkiem."],
  ["📈", "Progresja", "co tydzień trochę więcej: ciężar albo powtórzenia. Zapisuj treningi – po to jest ta aplikacja 😉"],
];
 
const ZRODLA_PLANOW = [
  ["M. Sakowski (Warszawski Koks), „Fundamenty treningu siłowego kobiet i mężczyzn” – plany FBW i średnio zaawansowany",
    "https://drive.google.com/drive/folders/1RRv65k_q7_6Lw46ZCcpnuIWHXHzK-mEp"],
  ["Schoenfeld i in. 2016, Sports Medicine – częstotliwość: 2× w tygodniu lepiej niż 1×",
    "https://pubmed.ncbi.nlm.nih.gov/27102172/"],
  ["Schoenfeld i in. 2017, J. Sports Sciences – więcej serii tygodniowo = większy przyrost mięśni",
    "https://researchgate.net/publication/305455324"],
  ["Pelland i in. 2024 – metaanaliza 67 badań: objętość i częstotliwość a mięśnie i siła",
    "https://sportrxiv.org/index.php/server/preprint/view/460"],
  ["ACSM 2009 – zalecenia: początkujący 2–3 dni, średni 3–4, zaawansowani 4–5 dni w tygodniu",
    "https://pubmed.ncbi.nlm.nih.gov/19204579/"],
];
 