// =====================================================
// ZDJĘCIA ĆWICZEŃ (krok 24)
// Każde ćwiczenie ma 2 zdjęcia: pozycja startowa (_0) i końcowa (_1), w folderze zdjecia/.
// Zdjęcia: otwarta baza free-exercise-db (github.com/yuhonas/free-exercise-db, domena publiczna).
// Ćwiczenia, których tam nie ma, mają prosty rysunek (pliki rys_*).
// =====================================================
const ZDJECIA = {
  "Wyciskanie sztangi na ławce płaskiej": "Barbell_Bench_Press_-_Medium_Grip",
  "Wyciskanie sztangi na ławce skośnej": "Barbell_Incline_Bench_Press_-_Medium_Grip",
  "Wyciskanie hantli na ławce płaskiej": "Dumbbell_Bench_Press",
  "Wyciskanie hantli na ławce skośnej": "Incline_Dumbbell_Press",
  "Wyciskanie sztangi na ławce ujemnej": "Decline_Barbell_Bench_Press",
  "Wyciskanie hantli na ławce ujemnej": "Decline_Dumbbell_Bench_Press",
  "Wyciskanie na maszynie (chest press)": "Machine_Bench_Press",
  "Wyciskanie na maszynie skośnej (incline press)": "Leverage_Incline_Chest_Press",
  "Wyciskanie na suwnicy Smitha": "Smith_Machine_Bench_Press",
  "Wyciskanie na suwnicy Smitha na ławce skośnej": "Smith_Machine_Incline_Bench_Press",
  "Wyciskanie hantli chwytem neutralnym (squeeze press)": "Dumbbell_Bench_Press_with_Neutral_Grip",
  "Wyciskanie leżąc na podłodze (floor press)": "Floor_Press",
  "Rozpiętki z hantlami": "Dumbbell_Flyes",
  "Rozpiętki z hantlami na ławce skośnej": "Incline_Dumbbell_Flyes",
  "Rozpiętki na bramie": "Cable_Crossover",
  "Rozpiętki na bramie od dołu do góry": "Low_Cable_Crossover",
  "Rozpiętki na bramie od góry do dołu": "Cable_Crossover",
  "Rozpiętki na bramie na wysokości klatki": "Cable_Iron_Cross",
  "Rozpiętki na maszynie (butterfly)": "Butterfly",
  "Pompki": "Pushups",
  "Pompki szerokie": "Push-Up_Wide",
  "Pompki na kolanach": "rys_pompki_kolana",
  "Pompki z nogami na podwyższeniu": "Push-Ups_With_Feet_Elevated",
  "Pompki na poręczach (dipy)": "Dips_-_Chest_Version",
  "Pullover z hantlem": "Bent-Arm_Dumbbell_Pullover",
  "Wyciskanie talerza przed sobą (Svend press)": "Svend_Press",
  "Martwy ciąg": "Barbell_Deadlift",
  "Rack pull (martwy ciąg z podwyższenia)": "Rack_Pulls",
  "Podciąganie na drążku": "Pullups",
  "Podciąganie szerokim chwytem": "Wide-Grip_Rear_Pull-Up",
  "Podciąganie podchwytem": "Chin-Up",
  "Podciąganie chwytem neutralnym": "V-Bar_Pullup",
  "Podciąganie z gumą / na maszynie": "Band_Assisted_Pull-Up",
  "Przyciąganie łopatek w zwisie (scap pull-up)": "Scapular_Pull-Up",
  "Ściąganie drążka wyciągu górnego": "Wide-Grip_Lat_Pulldown",
  "Ściąganie drążka wyciągu wąskim chwytem": "Close-Grip_Front_Lat_Pulldown",
  "Ściąganie drążka wyciągu podchwytem": "Underhand_Cable_Pulldowns",
  "Ściąganie uchwytu V na wyciągu górnym": "V-Bar_Pulldown",
  "Ściąganie jednorącz na wyciągu górnym": "One_Arm_Lat_Pulldown",
  "Ściąganie linki prostymi rękami (pullover na wyciągu)": "Rope_Straight-Arm_Pulldown",
  "Wiosłowanie sztangą": "Bent_Over_Barbell_Row",
  "Wiosłowanie sztangą podchwytem": "Reverse_Grip_Bent-Over_Rows",
  "Wiosłowanie Pendlay": "Bent_Over_Barbell_Row",
  "Wiosłowanie hantlem": "One-Arm_Dumbbell_Row",
  "Wiosłowanie hantlami w opadzie (oburącz)": "Bent_Over_Two-Dumbbell_Row",
  "Wiosłowanie w podporze na ławce skośnej": "Dumbbell_Incline_Row",
  "Wiosłowanie T-sztangą": "T-Bar_Row_with_Handle",
  "Wiosłowanie na wyciągu dolnym": "Seated_Cable_Rows",
  "Wiosłowanie jednorącz na wyciągu": "Seated_One-arm_Cable_Pulley_Rows",
  "Wiosłowanie na maszynie": "Leverage_Iso_Row",
  "Wiosłowanie odwrotne (podciąganie australijskie)": "Inverted_Row",
  "Face pull": "Face_Pull",
  "Szrugsy ze sztangą": "Barbell_Shrug",
  "Szrugsy z hantlami": "Dumbbell_Shrug",
  "Szrugsy na maszynie / wyciągu": "Leverage_Shrug",
  "Unoszenie ramion w literę Y na ławce skośnej": "rys_y_raise",
  "Prostowanie tułowia na ławce rzymskiej": "Hyperextensions_Back_Extensions",
  "Superman (unoszenie rąk i nóg leżąc)": "rys_superman",
  "Bird dog (wyprost ręki i nogi w klęku)": "rys_bird_dog",
  "Przysiad ze sztangą": "Barbell_Squat",
  "Przysiad przedni": "Front_Barbell_Squat",
  "Przysiad na suwnicy Smitha": "Smith_Machine_Squat",
  "Przysiad goblet": "Goblet_Squat",
  "Przysiad sumo": "Plie_Dumbbell_Squat",
  "Przysiad bez obciążenia": "Bodyweight_Squat",
  "Przysiad bułgarski": "Split_Squat_with_Dumbbells",
  "Przysiad na jednej nodze (pistolet)": "Kettlebell_Pistol_Squat",
  "Hack przysiad (hack squat)": "Hack_Squat",
  "Przysiad na maszynie wahadłowej (pendulum)": "Lying_Machine_Squat",
  "Przysiad z pasem (belt squat)": "rys_belt_squat",
  "Sissy squat": "Weighted_Sissy_Squat",
  "Wypychanie na suwnicy (leg press)": "Leg_Press",
  "Wypychanie na suwnicy – stopy wysoko": "Leg_Press",
  "Wypychanie na suwnicy jednonóż": "Leg_Press",
  "Prostowanie nóg na maszynie": "Leg_Extensions",
  "Wykroki": "Dumbbell_Lunges",
  "Wykroki chodzone": "Bodyweight_Walking_Lunge",
  "Zakroki": "Dumbbell_Rear_Lunge",
  "Wykroki w bok": "Barbell_Side_Split_Squat",
  "Wejścia na skrzynię": "Dumbbell_Step_Ups",
  "Martwy ciąg rumuński": "Romanian_Deadlift",
  "Martwy ciąg rumuński z hantlami": "Stiff-Legged_Dumbbell_Deadlift",
  "Martwy ciąg rumuński na jednej nodze": "Kettlebell_One-Legged_Deadlift",
  "Martwy ciąg na prostych nogach": "Stiff-Legged_Barbell_Deadlift",
  "Martwy ciąg sumo": "Sumo_Deadlift",
  "Skłon ze sztangą na karku (good morning)": "Good_Morning",
  "Uginanie nóg na maszynie": "Lying_Leg_Curls",
  "Uginanie nóg leżąc": "Lying_Leg_Curls",
  "Uginanie nóg siedząc": "Seated_Leg_Curl",
  "Uginanie nogi stojąc": "Standing_Leg_Curl",
  "Uginanie nordyckie (nordic curl)": "Natural_Glute_Ham_Raise",
  "Hip thrust": "Barbell_Hip_Thrust",
  "Hip thrust na maszynie": "Smith_Machine_Hip_Raise",
  "Hip thrust jednonóż": "Single_Leg_Glute_Bridge",
  "Mostek biodrowy (glute bridge)": "Barbell_Glute_Bridge",
  "Kopnięcia w tył na wyciągu": "One-Legged_Cable_Kickback",
  "Kopnięcia w tył w klęku (donkey kick)": "Glute_Kickback",
  "Odwodzenie nóg na maszynie": "Thigh_Abductor",
  "Odwodzenie nogi na wyciągu": "rys_odw_wyciag",
  "Odwodzenie nogi leżąc bokiem": "rys_odw_lezac",
  "Muszelka (clamshell)": "rys_muszelka",
  "Odwodzenie nogi w klęku podpartym (fire hydrant)": "rys_fire_hydrant",
  "Chodzenie bokiem z gumą (monster walk)": "Monster_Walk",
  "Przywodzenie nóg na maszynie": "Thigh_Adductor",
  "Przywodzenie nogi na wyciągu": "Cable_Hip_Adduction",
  "Plank kopenhaski": "rys_kopenhaski",
  "Wspięcia na palce": "Standing_Calf_Raises",
  "Wspięcia na palce siedząc": "Seated_Calf_Raise",
  "Wspięcia na palce na suwnicy": "Calf_Press_On_The_Leg_Press_Machine",
  "Wspięcia na palce jednonóż": "Standing_Dumbbell_Calf_Raise",
  "Unoszenie palców stóp (tibialis raise)": "rys_tibialis",
  "Skoki na skrzynię": "Front_Box_Jump",
  "Swing kettlebell": "One-Arm_Kettlebell_Swings",
  "Wyciskanie żołnierskie (OHP)": "Standing_Military_Press",
  "Wyciskanie hantli nad głowę": "Dumbbell_Shoulder_Press",
  "Wyciskanie sztangi zza karku": "Standing_Barbell_Press_Behind_Neck",
  "Wyciskanie na maszynie barkowej": "Machine_Shoulder_Military_Press",
  "Arnoldki": "Arnold_Dumbbell_Press",
  "Push press (wycisko-podrzut)": "Push_Press",
  "Wyciskanie landmine": "Landmine_Linear_Jammer",
  "Pompki w pozycji pike": "rys_pike",
  "Pompki w staniu na rękach": "Handstand_Push-Ups",
  "Unoszenie hantli bokiem": "Side_Lateral_Raise",
  "Unoszenie hantli bokiem siedząc w pochyleniu": "Seated_Bent-Over_Rear_Delt_Raise",
  "Unoszenie hantla bokiem leżąc na boku": "Lying_One-Arm_Lateral_Raise",
  "Unoszenie ramienia bokiem na wyciągu": "Standing_Low-Pulley_Deltoid_Raise",
  "Unoszenie ramion bokiem na wyciągu (oburącz)": "Cable_Seated_Lateral_Raise",
  "Unoszenie ramion bokiem na maszynie": "rys_bok_maszyna",
  "Unoszenie hantli w przód": "Front_Dumbbell_Raise",
  "Unoszenie talerza w przód": "Front_Plate_Raise",
  "Unoszenie ramienia w przód na wyciągu": "Front_Cable_Raise",
  "Podciąganie sztangi wzdłuż tułowia": "Upright_Barbell_Row",
  "Odwrotne rozpiętki": "Reverse_Flyes",
  "Odwrotne rozpiętki w opadzie tułowia": "Seated_Bent-Over_Rear_Delt_Raise",
  "Odwrotne rozpiętki na bramie": "Cable_Rear_Delt_Fly",
  "Odwrotne rozpiętki na maszynie": "Reverse_Machine_Flyes",
  "Rotacja zewnętrzna ramienia na wyciągu": "External_Rotation_with_Cable",
  "Rotacja zewnętrzna z hantlem leżąc na boku": "External_Rotation",
  "Uginanie ramion ze sztangą": "Barbell_Curl",
  "Uginanie ramion ze sztangą łamaną": "EZ-Bar_Curl",
  "Uginanie ramion z hantlami": "Dumbbell_Bicep_Curl",
  "Uginanie ramion z hantlami z supinacją": "Dumbbell_Alternate_Bicep_Curl",
  "Uginanie ramion z hantlami na ławce skośnej": "Incline_Dumbbell_Curl",
  "Uginanie ramion na modlitewniku": "Preacher_Curl",
  "Uginanie ramion na ławce skośnej przodem (spider curl)": "Spider_Curl",
  "Uginanie koncentryczne": "Concentration_Curls",
  "Uginanie ramion na wyciągu dolnym": "Standing_Biceps_Cable_Curl",
  "Uginanie ramienia na wyciągu za plecami (bayesian)": "Standing_One-Arm_Cable_Curl",
  "Uginanie ramion na bramie (biceps górny)": "High_Cable_Curls",
  "Uginanie ramion na maszynie": "Machine_Bicep_Curl",
  "Uginanie młotkowe": "Hammer_Curls",
  "Uginanie młotkowe w poprzek tułowia": "Cross_Body_Hammer_Curl",
  "Uginanie ramion z linką na wyciągu (młotkowe)": "Cable_Hammer_Curls_-_Rope_Attachment",
  "Uginanie ramion nachwytem": "Reverse_Barbell_Curl",
  "Uginanie Zottmana": "Zottman_Curl",
  "Prostowanie ramion na wyciągu": "Triceps_Pushdown",
  "Prostowanie ramion na wyciągu z linką": "Triceps_Pushdown_-_Rope_Attachment",
  "Prostowanie ramion na wyciągu z drążkiem": "Triceps_Pushdown",
  "Prostowanie ramion na wyciągu podchwytem": "Reverse_Grip_Triceps_Pushdown",
  "Prostowanie ramienia jednorącz na wyciągu": "Cable_One_Arm_Tricep_Extension",
  "Prostowanie ramion na wyciągu zza głowy": "Triceps_Overhead_Extension_with_Rope",
  "Prostowanie ramienia z hantlem zza głowy": "Standing_One-Arm_Dumbbell_Triceps_Extension",
  "Francuskie wyciskanie sztangi łamanej siedząc (zza głowy)": "Standing_Overhead_Barbell_Triceps_Extension",
  "Francuskie wyciskanie": "EZ-Bar_Skullcrusher",
  "Francuskie wyciskanie hantlami leżąc": "Lying_Dumbbell_Tricep_Extension",
  "Prostowanie ramienia z hantlem w opadzie (kickback)": "Tricep_Dumbbell_Kickback",
  "Prostowanie ramion na maszynie": "Machine_Triceps_Extension",
  "Wyciskanie wąskim chwytem": "Close-Grip_Barbell_Bench_Press",
  "Pompki diamentowe (wąskie)": "Push-Ups_-_Close_Triceps_Position",
  "Pompki na ławce (dipy na triceps)": "Bench_Dips",
  "Pompki na poręczach na maszynie": "Dip_Machine",
  "Uginanie nadgarstków": "Seated_Palm-Up_Barbell_Wrist_Curl",
  "Uginanie nadgarstków nachwytem": "Seated_Palms-Down_Barbell_Wrist_Curl",
  "Zwijanie linki z ciężarkiem (wrist roller)": "Wrist_Roller",
  "Spacer farmera": "Farmers_Walk",
  "Zwis na drążku": "rys_zwis",
  "Ściskacz do dłoni": "rys_sciskacz",
  "Plank": "Plank",
  "Plank boczny": "Side_Bridge",
  "Brzuszki": "Crunches",
  "Brzuszki na ławce skośnej": "Decline_Crunch",
  "Brzuszki odwrotne": "Reverse_Crunch",
  "Brzuszki rowerek (skośne)": "Cross-Body_Crunch",
  "Spięcia brzucha na piłce": "Exercise_Ball_Crunch",
  "Allahy (spięcia na wyciągu)": "Cable_Crunch",
  "Skłony na maszynie": "Ab_Crunch_Machine",
  "Unoszenie nóg w zwisie": "Hanging_Leg_Raise",
  "Unoszenie kolan w zwisie": "Hanging_Pike",
  "Unoszenie nóg na poręczach": "Knee_Hip_Raise_On_Parallel_Bars",
  "Unoszenie nóg leżąc": "Flat_Bench_Lying_Leg_Raise",
  "Nożyce": "Flutter_Kicks",
  "Scyzoryki": "Jackknife_Sit-Up",
  "Łódka (hollow body)": "rys_hollow",
  "Martwy robak (dead bug)": "Dead_Bug",
  "Kółko do ćwiczeń (ab wheel)": "Ab_Roller",
  "Wspinaczka (mountain climbers)": "Mountain_Climbers",
  "Russian twist": "Russian_Twist",
  "Woodchopper na wyciągu": "Standing_Cable_Wood_Chop",
  "Pallof press": "Pallof_Press",
  "Skłony boczne z hantlem": "Dumbbell_Side_Bend",
  "Bieżnia": "Running_Treadmill",
  "Marsz na bieżni pod górę": "Walking_Treadmill",
  "Bieganie w terenie": "Trail_Running_Walking",
  "Spacer": "Walking_Treadmill",
  "Rowerek": "Bicycling_Stationary",
  "Rower spinningowy": "Bicycling_Stationary",
  "Rower powietrzny (air bike)": "rys_air_bike",
  "Orbitrek": "Elliptical_Trainer",
  "Wioślarz": "Rowing_Stationary",
  "Ergometr narciarski (SkiErg)": "rys_skierg",
  "Skakanka": "Rope_Jumping",
  "Stepper / schody": "Stairmaster",
  "Pływanie": "rys_plywanie",
  "Pajacyki": "rys_pajacyki",
  "Burpees": "rys_burpees",
  "Pchanie sań": "Sled_Push",
  "Wyciskanie na maszynie Hammer (płaskie)": "Leverage_Chest_Press",
  "Wyciskanie na maszynie Hammer skośne (incline)": "Leverage_Incline_Chest_Press",
  "Wyciskanie na maszynie Hammer ujemne (decline)": "Leverage_Decline_Chest_Press",
  "Wyciskanie na maszynie Hammer jednorącz": "Leverage_Chest_Press",
  "Wyciskanie na maszynie Hammer szerokie (wide chest)": "Leverage_Chest_Press",
  "Wyciskanie na wyciągu siedząc na ławce": "Cable_Chest_Press",
  "Wyciskanie na wyciągu na ławce skośnej": "Incline_Cable_Chest_Press",
  "Wyciskanie na wyciągu stojąc": "Standing_Cable_Chest_Press",
  "Rozpiętki na wyciągu na ławce płaskiej": "Flat_Bench_Cable_Flyes",
  "Rozpiętki na wyciągu na ławce skośnej": "Incline_Cable_Flye",
  "Rozpiętki jednorącz na bramie": "Single-Arm_Cable_Crossover",
  "Rozpiętki z hantlami na ławce ujemnej": "Decline_Dumbbell_Flyes",
  "Wyciskanie hantli na ławce skośnej chwytem neutralnym": "Hammer_Grip_Incline_DB_Bench_Press",
  "Wyciskanie sztangi szerokim chwytem": "Wide-Grip_Barbell_Bench_Press",
  "Wyciskanie gilotynowe (do szyi)": "Barbell_Guillotine_Bench_Press",
  "Wyciskanie na suwnicy Smitha na ławce ujemnej": "Smith_Machine_Decline_Press",
  "Wyciskanie hantla jednorącz na ławce": "One_Arm_Dumbbell_Bench_Press",
  "Pompki pochyłe (ręce na ławce)": "Incline_Push-Up",
  "Pompki plyometryczne (z klaśnięciem)": "Plyo_Push-up",
  "Pullover ze sztangą": "Bent-Arm_Barbell_Pullover",
  "Pompki na kółkach gimnastycznych (ring dips)": "Ring_Dips",
  "Wiosłowanie na maszynie Hammer (iso-row)": "Leverage_Iso_Row",
  "Wiosłowanie na maszynie Hammer z góry (high row)": "Leverage_High_Row",
  "Ściąganie na maszynie Hammer (pulldown)": "Leverage_High_Row",
  "Wiosłowanie na maszynie Hammer z dołu (low row)": "Leverage_Iso_Row",
  "Wiosłowanie T-sztangą w podporze (na maszynie)": "Lying_T-Bar_Row",
  "Wiosłowanie landmine jednorącz (Meadows row)": "One-Arm_Long_Bar_Row",
  "Wiosłowanie sztangą leżąc na ławce (seal row)": "Lying_Cambered_Barbell_Row",
  "Wiosłowanie na suwnicy Smitha": "Smith_Machine_Bent_Over_Row",
  "Wiosłowanie na wyciągu górnym w klęku": "Kneeling_High_Pulley_Row",
  "Wiosłowanie na wyciągu do twarzy (wysoko)": "Low_Pulley_Row_To_Neck",
  "Ściąganie drążka zza karku": "Wide-Grip_Pulldown_Behind_The_Neck",
  "Podciąganie z obciążeniem": "Weighted_Pull_Ups",
  "Martwy ciąg ze sztangą heksagonalną (trap bar)": "Trap_Bar_Deadlift",
  "Martwy ciąg na maszynie Hammer": "Leverage_Deadlift",
  "Martwy ciąg z deficytu": "Deficit_Deadlift",
  "Szrugsy na suwnicy Smitha": "Smith_Machine_Behind_the_Back_Shrug",
  "Rozciąganie gumy przed sobą (band pull apart)": "Band_Pull_Apart",
  "Odwrotne unoszenie nóg (reverse hyper)": "Reverse_Hyperextension",
  "Przysiad na maszynie Hammer (V-squat)": "Hack_Squat",
  "Wypychanie na suwnicy – stopy wąsko": "Narrow_Stance_Leg_Press",
  "Hack przysiad ze sztangą (sztanga za nogami)": "Barbell_Hack_Squat",
  "Hack przysiad – stopy wąsko": "Narrow_Stance_Hack_Squats",
  "Przysiad ze sztangą szeroko": "Wide_Stance_Barbell_Squat",
  "Przysiad do skrzyni (box squat)": "Box_Squat",
  "Przysiad Zerchera": "Zercher_Squats",
  "Przysiad ze sztangą nad głową (overhead squat)": "Overhead_Squat",
  "Przysiad z hantlami": "Dumbbell_Squat",
  "Przysiad z wyskokiem (jump squat)": "Freehand_Jump_Squat",
  "Wykroki ze sztangą": "Barbell_Lunge",
  "Wykroki chodzone ze sztangą": "Barbell_Walking_Lunge",
  "Przysiad wykroczny na suwnicy Smitha": "Smith_Single-Leg_Split_Squat",
  "Przysiad bułgarski ze sztangą": "One_Leg_Barbell_Squat",
  "Wejścia na skrzynię ze sztangą": "Barbell_Step_Ups",
  "Martwy ciąg rumuński na suwnicy Smitha": "Smith_Machine_Stiff-Legged_Deadlift",
  "Przeciąganie linki między nogami (pull through)": "Pull_Through",
  "Unoszenie tułowia na GHD (glute ham raise)": "Glute_Ham_Raise",
  "Uginanie nóg na piłce": "Ball_Leg_Curl",
  "Prostowanie nogi jednonóż na maszynie": "Single-Leg_Leg_Extension",
  "Wspięcia na palce na suwnicy Smitha": "Smith_Machine_Calf_Raise",
  "Wspięcia na palce w opadzie (osiołek)": "Donkey_Calf_Raises",
  "Mostek biodrowy jednonóż": "Single_Leg_Glute_Bridge",
  "Zarzut sztangi (power clean)": "Power_Clean",
  "Thruster z kettlebell": "Kettlebell_Thruster",
  "Tureckie wstawanie (Turkish get-up)": "Kettlebell_Turkish_Get-Up_Squat_style",
  "Wyciskanie na maszynie Hammer barkowej": "Leverage_Shoulder_Press",
  "Wyciskanie sztangi siedząc": "Seated_Barbell_Military_Press",
  "Wyciskanie hantli stojąc": "Standing_Dumbbell_Press",
  "Wyciskanie na suwnicy Smitha nad głowę": "Smith_Machine_Overhead_Shoulder_Press",
  "Wyciskanie hantla jednorącz nad głowę": "Dumbbell_One-Arm_Shoulder_Press",
  "Wyciskanie na wyciągu nad głowę": "Cable_Shoulder_Press",
  "Unoszenie hantli bokiem siedząc": "Seated_Side_Lateral_Raise",
  "Unoszenie hantla bokiem na ławce skośnej": "One-Arm_Incline_Lateral_Raise",
  "Unoszenie sztangi w przód": "Standing_Front_Barbell_Raise_Over_Head",
  "Unoszenie hantli w przód leżąc na ławce skośnej": "Front_Incline_Dumbbell_Raise",
  "Podciąganie hantli wzdłuż tułowia": "Standing_Dumbbell_Upright_Row",
  "Podciąganie wzdłuż tułowia na wyciągu": "Upright_Cable_Row",
  "Podciąganie wzdłuż tułowia na suwnicy Smitha": "Smith_Machine_Upright_Row",
  "Odwrotne rozpiętki leżąc na ławce skośnej": "Lying_Rear_Delt_Raise",
  "Wiosłowanie linką na tylny bark": "Cable_Rope_Rear-Delt_Rows",
  "Wiosłowanie sztangą na tylny bark": "Barbell_Rear_Delt_Row",
  "Wyciskanie kubańskie (cuban press)": "Cuban_Press",
  "Rotacja wewnętrzna ramienia na wyciągu": "Cable_Internal_Rotation",
  "Unoszenie hantli w płaszczyźnie łopatki (scaption)": "Dumbbell_Scaption",
  "Unoszenie ramion bokiem z gumą": "Lateral_Raise_-_With_Bands",
  "Uginanie ramion z hantlami naprzemiennie": "Dumbbell_Alternate_Bicep_Curl",
  "Uginanie ramion z hantlami siedząc": "Seated_Dumbbell_Curl",
  "Uginanie ramienia na modlitewniku hantlem (jednorącz)": "One_Arm_Dumbbell_Preacher_Curl",
  "Uginanie ramion na modlitewniku z hantlami": "Two-Arm_Dumbbell_Preacher_Curl",
  "Uginanie ramion na modlitewniku na wyciągu": "Cable_Preacher_Curl",
  "Uginanie ramion na modlitewniku na maszynie": "Machine_Preacher_Curls",
  "Uginanie młotkowe na modlitewniku": "Preacher_Hammer_Dumbbell_Curl",
  "Uginanie młotkowe naprzemiennie": "Alternate_Hammer_Curl",
  "Uginanie młotkowe na ławce skośnej": "Incline_Hammer_Curls",
  "Uginanie ramion przy tułowiu (drag curl)": "Drag_Curl",
  "Uginanie ramion na wyciągu górnym (double biceps)": "Overhead_Cable_Curl",
  "Uginanie ramion leżąc na wyciągu": "Lying_Cable_Curl",
  "Uginanie ramion ze sztangą wąskim chwytem": "Close-Grip_Standing_Barbell_Curl",
  "Uginanie ramion ze sztangą szerokim chwytem": "Wide-Grip_Standing_Barbell_Curl",
  "Uginanie ramion ze sztangą łamaną wąsko": "Close-Grip_EZ_Bar_Curl",
  "Uginanie ramion nachwytem na modlitewniku": "Reverse_Barbell_Preacher_Curls",
  "Uginanie ramion nachwytem na wyciągu": "Reverse_Cable_Curl",
  "Uginanie ramion z hantlami leżąc na ławce": "Lying_Supine_Dumbbell_Curl",
  "Uginanie ramion ze sztangą leżąc przodem na ławce": "Lying_High_Bench_Barbell_Curl",
  "Uginanie ramion 21 (7+7+7)": "Barbell_Curl",
  "Uginanie ramion z hantlami na zewnątrz": "Standing_Inner-Biceps_Curl",
  "Uginanie koncentryczne stojąc w opadzie": "Standing_Concentration_Curl",
  "Uginanie Zottmana na modlitewniku": "Zottman_Preacher_Curl",
  "Uginanie ramion ekscentryczne (powolne opuszczanie)": "Barbell_Curl",
  "Wyciskanie JM (JM press)": "JM_Press",
  "Wyciskanie Tate'a (Tate press)": "Tate_Press",
  "Pompki na poręczach (wersja na triceps)": "Dips_-_Triceps_Version",
  "Pompki na ławce z obciążeniem": "Weighted_Bench_Dip",
  "Prostowanie ramion na wyciągu z uchwytem V": "Triceps_Pushdown_-_V-Bar_Attachment",
  "Prostowanie ramion leżąc na wyciągu": "Cable_Lying_Triceps_Extension",
  "Prostowanie ramion na wyciągu w klęku (zza głowy)": "Kneeling_Cable_Triceps_Extension",
  "Francuskie wyciskanie na ławce ujemnej": "Decline_EZ_Bar_Triceps_Extension",
  "Francuskie wyciskanie na ławce skośnej": "Incline_Barbell_Triceps_Extension",
  "Prostowanie ramion z hantlem oburącz zza głowy": "Standing_Dumbbell_Triceps_Extension",
  "Wyciskanie wąskim chwytem na suwnicy Smitha": "Smith_Machine_Close-Grip_Bench_Press",
  "Wyciskanie hantli wąsko (do siebie)": "Close-Grip_Dumbbell_Press",
  "Uginanie palców ze sztangą": "Finger_Curls",
  "Trzymanie talerzy w palcach (plate pinch)": "Plate_Pinch",
  "Uginanie nadgarstków za plecami": "Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl",
  "Spięcia brzucha na wyciągu stojąc": "Standing_Rope_Crunch",
  "Brzuszki z obciążeniem": "Weighted_Crunches",
  "Brzuszki skośne": "Oblique_Crunches_-_On_The_Floor",
  "Skłony boczne na wyciągu górnym": "One-Arm_High-Pulley_Cable_Side_Bends",
  "Przyciąganie kolan siedząc na ławce": "Flat_Bench_Leg_Pull-In",
  "Siady z leżenia (sit-up)": "Sit-Up",
  "Rolowanie sztangi (rollout)": "Barbell_Ab_Rollout_-_On_Knees",
  "Przyciąganie kolan na piłce": "Exercise_Ball_Pull-In",
  "Brzuszki odwrotne na wyciągu": "Cable_Reverse_Crunch",
  "Russian twist na wyciągu": "Cable_Russian_Twists",
  "Dotykanie pięt leżąc (heel touches)": "Alternate_Heel_Touchers",
  "Liny bojowe (battle ropes)": "Battling_Ropes",
  "Rower poziomy (leżący)": "Recumbent_Bike",
  "Schody ruchome (stepmill)": "Step_Mill",
  "Ciągnięcie sań": "Sled_Drag_-_Harness",
  "Walka z cieniem (shadow boxing)": "rys_boks",
  "Rzuty piłką lekarską o ziemię (slam)": "Overhead_Slam",
};

// Adres zdjęcia: id z bazy -> "zdjecia/<id>_0.jpg"; własne zdjęcie (data:...) zostaje jak jest
function adresyZdjec(ref) {
  if (!ref) return null;
  if (ref.startsWith("data:")) return [ref];
  return [`zdjecia/${ref}_0.jpg`, `zdjecia/${ref}_1.jpg`];
}

// Zdjęcia ćwiczenia po nazwie: wbudowane z ZDJECIA, własne z zdjeciaWlasne
function zdjecieCwiczenia(nazwa) {
  const c = znajdzCwiczenie(nazwa || "");
  if (!c) return null;
  return adresyZdjec(c.wlasne ? zdjeciaWlasne[c.nazwa] : ZDJECIA[c.nazwa]);
}

// Mała miniatura (zamiast emotki). Kliknięcie = powiększenie z opisem.
function miniaturaCwiczenia(nazwa, naWybor) {
  const zdj = zdjecieCwiczenia(nazwa);
  if (!zdj) return null;
  const el = document.createElement("span");
  el.className = "ikona foto";
  el.style.borderColor = PARTIE[partiaCwiczenia(nazwa)].kolor;
  const img = document.createElement("img");
  img.src = zdj[zdj.length - 1]; // pozycja końcowa – lepiej widać, co się robi
  img.alt = "";
  img.loading = "lazy";
  el.appendChild(img);
  // mousedown: w podpowiedziach wiersz reaguje właśnie na mousedown, więc zatrzymujemy go tutaj
  const otworz = e => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "click") pokazCwiczenie(nazwa, naWybor);
  };
  el.addEventListener("mousedown", otworz);
  el.addEventListener("click", otworz);
  return el;
}

// -----------------------------------------------------
// Powiększenie: 2 zdjęcia (start i koniec ruchu) na zmianę, mięśnie, sylwetka
// -----------------------------------------------------
let oknoCw = null;
function pokazCwiczenie(nazwa, naWybor) {
  const c = znajdzCwiczenie(nazwa);
  if (!c) return;
  const zdj = zdjecieCwiczenia(nazwa) || [];
  if (!oknoCw) {
    oknoCw = document.createElement("div");
    oknoCw.className = "okno-cw";
    oknoCw.addEventListener("click", e => { if (e.target === oknoCw) zamknijCwiczenie(); });
    document.body.appendChild(oknoCw);
  }
  const rysunek = zdj[0] && zdj[0].includes("/rys_");
  oknoCw.innerHTML = `
    <div class="okno-karta">
      <div class="okno-zdj ${zdj.length > 1 ? "ruch" : ""}">
        ${zdj.map((a, i) => `<img src="${a}" alt="" class="kl${i}">`).join("")}
        ${zdj.length > 1 ? `<span class="okno-etap"></span>` : ""}
      </div>
      <h3></h3>
      ${zdj.length > 1 ? `<p class="okno-info">Zdjęcia zmieniają się: start ↔ koniec ruchu${rysunek ? " (rysunek)" : ""}</p>` : ""}
      <p class="okno-miesnie"></p>
      <div class="okno-cialo cialo"></div>
      <div class="przyciski">
        <button class="drugi okno-zamknij">Zamknij</button>
        ${naWybor ? `<button class="przycisk okno-wybierz">Wybierz</button>` : ""}
      </div>
    </div>`;
  oknoCw.querySelector("h3").textContent = c.nazwa;
  const m = oknoCw.querySelector(".okno-miesnie");
  m.innerHTML = `<b>Główne:</b> <span></span>` + (c.dodatkowe.length ? `<br><b>Pomocnicze:</b> <span></span>` : "");
  const sp = m.querySelectorAll("span");
  sp[0].textContent = opisMiesni(c.glowne) || "—";
  if (sp[1]) sp[1].textContent = opisMiesni(c.dodatkowe);
  rysujMiesnie(oknoCw.querySelector(".okno-cialo"), { glowne: c.glowne, dodatkowe: c.dodatkowe });
  oknoCw.querySelector(".okno-zamknij").addEventListener("click", zamknijCwiczenie);
  const w = oknoCw.querySelector(".okno-wybierz");
  if (w) w.addEventListener("click", () => { zamknijCwiczenie(); naWybor(); });
  oknoCw.hidden = false;
  document.body.classList.add("bez-przewijania");
}
function zamknijCwiczenie() {
  if (oknoCw) oknoCw.hidden = true;
  document.body.classList.remove("bez-przewijania");
}
document.addEventListener("keydown", e => { if (e.key === "Escape") zamknijCwiczenie(); });

// -----------------------------------------------------
// Galeria do wyboru zdjęcia (dla własnych ćwiczeń)
// kontener – gdzie narysować, naWybor(ref) – po kliknięciu zdjęcia
// -----------------------------------------------------
function galeriaZdjec(kontener, tekst, naWybor) {
  kontener.innerHTML = "";
  let lista = (tekst.trim() ? szukajCwiczen(tekst) : WBUDOWANE).filter(c => ZDJECIA[c.nazwa]);
  // Cała nazwa nic nie dała (np. „Wyciskanie na mojej maszynie”)? Szukamy po pojedynczych słowach.
  if (!lista.length && tekst.trim()) {
    const zbior = new Set();
    tekst.split(/\s+/).filter(w => w.length >= 4).forEach(w =>
      szukajCwiczen(w).forEach(c => { if (ZDJECIA[c.nazwa]) zbior.add(c); }));
    lista = [...zbior];
  }
  lista = lista.slice(0, 60);
  if (!lista.length) {
    kontener.innerHTML = `<p class="wskazowka">Nic nie znaleziono. Spróbuj innego słowa, np. „maszyna”, „wyciąg”, „hantle”.</p>`;
    return;
  }
  lista.forEach(c => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "galeria-poz";
    const img = document.createElement("img");
    img.src = adresyZdjec(ZDJECIA[c.nazwa])[1];
    img.loading = "lazy";
    img.alt = "";
    const s = document.createElement("span");
    s.textContent = c.nazwa;
    b.append(img, s);
    b.addEventListener("click", () => naWybor(ZDJECIA[c.nazwa]));
    kontener.appendChild(b);
  });
}

// Zdjęcie z telefonu -> małe JPG (max 360 px), żeby zmieściło się w pamięci i na koncie
function zmniejszZdjecie(plik) {
  return new Promise((ok, blad) => {
    const img = new Image();
    img.onload = () => {
      const skala = Math.min(1, 360 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * skala);
      c.height = Math.round(img.height * skala);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      ok(c.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = () => blad(new Error("Nie udało się wczytać zdjęcia"));
    img.src = URL.createObjectURL(plik);
  });
}
