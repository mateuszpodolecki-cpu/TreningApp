// Sylwetka człowieka (przód + tył) jako SVG.
// Każdy mięsień to osobny kształt z data-miesien (id z MIESNIE w cwiczenia.js).
// Rysujemy tylko LEWĄ połowę ciała, a prawą robimy lustrzanym odbiciem.
// rysujCialo() podświetla mięśnie z ćwiczeń danego dnia:
//   główne -> pełny kolor + pulsowanie, pomocnicze -> słabszy kolor.
 
// Odbicie lustrzane względem środka postaci (x = 50)
function lustro(ksztalty) {
  return `${ksztalty}<g transform="matrix(-1 0 0 1 100 0)">${ksztalty}</g>`;
}
 
// Szary kontur ciała (pod mięśniami)
const KONTUR = lustro(`
  <path class="neutral" d="M50 26 L45 27 L44 33 Q36 35 30 37 Q20 39 18 49 L17 62 Q16 74 17 82
    L13 104 L11 118 Q10 126 13 130 Q17 131 18 126 L19 117 L25 92 L28 76 L29 64
    L31 74 Q33 86 33 96 Q31 108 32 124 L33 150 L34 166 Q33 176 34 186 L35 206
    L33 215 Q38 218 46 215 L45 206 L47 186 Q48 176 47 168 L48 140 L49 122 L50 120 Z"/>
`);
 
const GLOWA = `
  <ellipse cx="50" cy="15" rx="9" ry="11" class="neutral"/>`;
 
// Mięśnie na sylwetce (lewa połowa, prawa to odbicie). Podział wg podręczników anatomii:
// piersiowy większy (3 części), naramienny (3 akty), biceps (2 głowy) + ramienny,
// triceps (3 głowy), czworoboczny (3 części), pośladkowe (wielki, średni, mały),
// czworogłowy (prosty, obszerny boczny i przyśrodkowy), tył uda, łydka (brzuchaty + płaszczkowaty).
const PRZOD = `
  ${KONTUR}${GLOWA}
  ${lustro(`
    <path data-miesien="kaptur_g" d="M45 28 L45 34 L35 37 Q40 31 45 28 Z"/>
    <path data-miesien="bark_b" d="M35 36.5 Q22 37 19.5 46 L19.5 56 Q23 54 26 52 Q26 43 35 36.5 Z"/>
    <path data-miesien="bark_p" d="M38 37.5 Q30 38 27.5 43 Q26 48 27 53 L29 56 Q31 48 34 43 Q35 40 38 37.5 Z"/>
    <path data-miesien="kl_g" d="M49.5 38.5 L38.5 38 Q35 40 34 43.5 L49.5 46 Z"/>
    <path data-miesien="kl_s" d="M34 43.5 L49.5 46 L49.5 53 L33.5 51.5 Q32.5 47 34 43.5 Z"/>
    <path data-miesien="kl_d" d="M33.5 51.5 L49.5 53 L49.5 58.5 Q44 62 38.5 60.5 Q34.5 57.5 33.5 51.5 Z"/>
    <path data-miesien="zebaty" d="M32.6 51 Q31 55.5 31.4 60.5 L34.3 61.5 Q33.6 59 33.3 55.5 Q33 53 32.6 51 Z"/>
    <path data-miesien="biceps_dl" d="M22 57 Q19 65 20 73 Q21.2 77.5 23.4 78.6 Q23 68 24.6 56.4 Q23.2 56.2 22 57 Z"/>
    <path data-miesien="biceps_kr" d="M24.6 56.4 Q23 68 23.4 78.6 Q24 79.5 24.5 79.5 Q28 73 28.5 64 Q28 58 25 56 Z"/>
    <path data-miesien="ramienny" d="M19.3 67 Q17.6 73 18.4 80.5 L21.6 81 Q19.6 77 19.3 67 Z"/>
    <path data-miesien="przedr_zg" d="M19.5 83 Q15.5 92 14 104 Q13.5 112 15 116 L18 116 Q21 104 24 93 Q25.5 86 23.5 82.5 Z"/>
    <path data-miesien="ramprom" d="M19.5 83 Q16.5 89 14.8 98 L17 98.5 Q18.6 90 21.4 83 Z"/>
    <path data-miesien="skosne" d="M34.5 61 Q38 62.5 41.5 63.5 L41.5 92 Q38 95.5 35.5 98 Q33.5 90 33.5 80 Q33.5 68 34.5 61 Z"/>
    <rect data-miesien="brzuch" x="42.5" y="62"   width="7" height="8" rx="2"/>
    <rect data-miesien="brzuch" x="42.5" y="71"   width="7" height="8" rx="2"/>
    <rect data-miesien="brzuch" x="42.5" y="80"   width="7" height="8" rx="2"/>
    <path data-miesien="brzuch" d="M42.5 89 L49.5 89 L49.5 101 Q45 99 42.5 95 Z"/>
    <path data-miesien="biodrowy" d="M41.6 96.5 Q44 101 47.5 104.5 L45.5 107.5 Q41 103.5 38.6 99.5 Z"/>
    <path data-miesien="napinacz" d="M33.5 100 Q32.5 106 33 113 L36.5 109 Q36 104 36.5 99 Z"/>
    <path data-miesien="czw_boczny" d="M37 104 Q33 116 33.5 140 Q34.5 157 40.5 164.5 L43.5 160 Q46.5 140 45.5 118 Q43 108 37 104 Z"/>
    <path data-miesien="czw_prosty" d="M39.6 106.5 Q37.4 124 38.4 144 Q39.4 154 41.6 158.5 Q43.8 150 44.3 135 Q44.6 115 39.6 106.5 Z"/>
    <path data-miesien="czw_przys" d="M45.5 143 Q48.5 150 47.5 159 Q45 165 42 163 Q44.5 154 45.5 143 Z"/>
    <path data-miesien="przyw" d="M45 112 L49 119 L48.5 136 Q47 140 46 140 Q46.5 125 45 112 Z"/>
    <path data-miesien="piszcz" d="M36 174 Q34 187 36.5 201 L39.5 201 Q40.5 187 39 174 Z"/>
    <path data-miesien="brzuchaty" d="M45 175 Q47.5 186 46 200 L43.5 200 Q42 188 45 175 Z"/>
  `)}
  <!-- serce: świeci przy cardio -->
  <path data-miesien="serce" class="serce" d="M55 47 c0-3 4-4 5-1 c1-3 5-2 5 1 c0 3-5 6-5 7 c0-1-5-4-5-7z"/>
`;
 
const TYL = `
  ${KONTUR}${GLOWA}
  ${lustro(`
    <path data-miesien="kaptur_g" d="M50 26.5 L45 27.5 Q43.5 33.5 35 37 Q38.5 38.3 40.2 40.5 L50 40.5 Z"/>
    <path data-miesien="kaptur_s" d="M40.2 40.5 Q41 42.5 41.3 45.5 L42.8 51 L50 51 L50 40.5 Z"/>
    <path data-miesien="kaptur_d" d="M42.8 51 L45.8 61 L50 72 L50 51 Z"/>
    <path data-miesien="bark_b" d="M35 36.5 Q22 37 19.5 46 L19.5 56 Q23 54 26 52 Q26 43 35 36.5 Z"/>
    <path data-miesien="bark_t" d="M35.5 37.5 Q28 39 26.5 45 L28 54 Q31 46 38 41 Z"/>
    <path data-miesien="rotatory" d="M38.5 42 Q33.5 45.5 33.5 51.5 Q38.5 55.5 44.5 58 L41 47 Z"/>
    <path data-miesien="srodek" d="M41.3 45.5 L42.8 51 L44.6 57.6 L46.2 57.6 Q45 51 43.6 44.6 Z"/>
    <path data-miesien="najsz" d="M33.5 53.5 Q38.5 57.5 45 60.5 L47 70 Q45.5 82 44 93 Q38.5 89 36 79 Q33 66 33.5 53.5 Z"/>
    <path data-miesien="prost" d="M47.5 73 L49.5 74 L49.5 99 L45 99 Q45.5 86 47.5 73 Z"/>
    <path data-miesien="tri_bok" d="M22 56 Q18.5 64 19 72 L22.6 72 Q22.8 63 24.8 54.3 Q23 54.8 22 56 Z"/>
    <path data-miesien="tri_dl" d="M24.8 54.3 Q22.8 63 22.6 72 L27.2 72 Q28.3 67 28.5 62 Q27.5 56 25 54 Z"/>
    <path data-miesien="tri_przys" d="M19 72 L27.2 72 Q26.2 77 24.5 80 Q20.5 80 19 72 Z"/>
    <path data-miesien="przedr_pr" d="M19.5 83 Q15.5 92 14 104 Q13.5 112 15 116 L18 116 Q21 104 24 93 Q25.5 86 23.5 82.5 Z"/>
    <path data-miesien="posl_s" d="M34 96.5 Q38.5 94.5 44 97 L42.5 102.5 Q37.5 101.5 33.5 104 Z"/>
    <path data-miesien="posl_m" d="M35.2 99.2 Q37.8 98 40.6 98.6 L40 100.8 Q37.6 100.7 35 101.8 Z"/>
    <path data-miesien="posl_w" d="M33.5 105 Q32 116 36 122 Q43 126 49.5 121.5 L49.5 102 Q41.5 100.5 33.5 105 Z"/>
    <path data-miesien="dwug_b" d="M34 126 Q33 143 37 159 L40.2 163.8 Q39 145 40 125.3 Q37 125.3 34 126 Z"/>
    <path data-miesien="dwug_p" d="M40 125.3 Q39 145 40.2 163.8 L41 165 L44 160 Q46.5 141 46 126.5 Q43 125.2 40 125.3 Z"/>
    <path data-miesien="przyw" d="M46.5 126 L49 128 L48.5 146 Q47.5 149 46.5 149 Q47.5 137 46.5 126 Z"/>
    <path data-miesien="brzuchaty" d="M36.5 171 Q33 181 35.4 189 Q38.4 192.5 41 189.5 L41 171 Q39 169 36.5 171 Z"/>
    <path data-miesien="brzuchaty" d="M42 171 L42 190.5 Q44.2 194 46.6 190 Q48.5 181 45.5 171 Q44 169 42 171 Z"/>
    <path data-miesien="plaszczk" d="M35.4 189.5 Q36 196 38.6 200.5 L44.4 200.5 Q46.6 196 46.6 190.5 Q44.2 194.8 41.5 191 Q38.4 193.2 35.4 189.5 Z"/>
  `)}
`;
 
// =====================================================
// KROK 21: SYLWETKA KOBIETY
// Te same mięśnie (te same data-miesien), ale inna budowa:
// węższe barki i talia, szersze biodra, krąglejsze pośladki,
// smuklejsze ręce i łydki, zarys biustu, włosy.
// =====================================================
const KONTUR_K = lustro(`
  <path class="neutral" d="M50 27.5 L47.2 28.5 L47 34 Q41 36 35.5 38 Q26.6 39.8 25 47.5 L24.2 58 Q23 70 22.4 80
    L19 101 L18 112 Q17 120 18.8 124.4 Q21.8 125.6 22.8 121 L23 112 L27.2 93 L28.6 80 L30.8 56
    Q30.2 61 31.6 66 Q34.6 72 36 79 Q35.8 86 32 94 Q27 102 26.6 112 Q27 126 30.4 140 Q32.6 152 34.6 162
    Q34.2 168 34.6 173 Q34 182 36.2 192 L37.8 205 L36.6 213 Q41 216 45.6 213 L45.4 205 L46.4 190
    Q47.6 178 46.4 168 Q46.2 160 47 150 Q48.4 136 48.8 124 L49.6 119.5 L50 119 Z"/>
`);
 
// Długie włosy (pod konturem, więc z przodu wystają tylko obok szyi)
const WLOSY_PRZOD = lustro(`<path fill="#3d3128" d="M50 3.6 Q38.4 3.8 39.4 16 Q39.6 27 41 37 L46.6 37 Q43 25 43.4 15 Q45 10.2 50 10 Z"/>`);
// Z tyłu: włosy na głowie + kucyk
const WLOSY_TYL = `<path fill="#3d3128" d="M50 3.6 Q39 3.8 39.8 15.5 Q40.8 23 44.8 25.6 L55.2 25.6 Q59.2 23 60.2 15.5 Q61 3.8 50 3.6 Z"/>
  <path fill="#3d3128" d="M50 19 Q46.8 21 47.2 27 Q47.8 33.5 50 37.5 Q52.2 33.5 52.8 27 Q53.2 21 50 19 Z"/>`;
 
const GLOWA_K = `<ellipse cx="50" cy="15.5" rx="7.6" ry="9.8" class="neutral"/>`;
 
// Grzywka nad czołem (rysowana na głowie)
const GRZYWKA = `<path fill="#3d3128" d="M42.3 17 Q41.4 5 50 5 Q58.6 5 57.7 17 Q56.4 10.6 50.6 10.2 Q46 10.6 42.3 17 Z"/>`;
 
// Biust: pełny kształt pod mięśniami (klatka leży na górnej części) ...
const BIUST = lustro(`
  <path d="M36.4 47.6 Q31.4 55 33.4 61.6 Q36.4 67 42.2 66.2 Q47.4 65.2 48.4 60 Q49 54.6 46.6 49.6 Z"
    style="fill:#333;stroke:#1c1c1c;stroke-width:.6"/>
`);
// ... i jego dolna linia na wierzchu, żeby kształt był widoczny także przy podświetleniu
const BIUST_LINIA = lustro(`
  <path d="M35.8 48.8 Q31.4 55.2 33.4 61.6 Q36.4 66.6 42 66.4 Q46.8 66 48.3 60.4"
    style="fill:none;stroke:#5a5a5a;stroke-width:.7;stroke-linecap:round;pointer-events:none"/>
`);
 
const PRZOD_K = `
  ${WLOSY_PRZOD}${KONTUR_K}${GLOWA_K}${GRZYWKA}${BIUST}
  ${lustro(`
    <path data-miesien="kaptur_g" d="M47 29.6 L47 34.4 L38.6 37.4 Q42.6 32.2 47 29.6 Z"/>
    <path data-miesien="bark_b" d="M35.5 38 Q27 39.4 25.4 46.5 L24.6 55 Q27 53.4 28.6 52 Q28.6 44 35.5 38 Z"/>
    <path data-miesien="bark_p" d="M38.6 38.8 Q33 39.2 30.6 43.6 Q29.6 47.6 30 52 L31 54 Q32.6 47.6 35.2 43.6 Q36.4 41 38.6 38.8 Z"/>
    <path data-miesien="kl_g" d="M49.5 39.4 L40 39 Q37.2 40.8 36.4 43.8 L49.5 45.8 Z"/>
    <path data-miesien="kl_s" d="M36.4 43.8 L49.5 45.8 L49.5 50.8 L35.8 49.6 Q35.2 46.6 36.4 43.8 Z"/>
    <path data-miesien="kl_d" d="M35.8 49.6 L49.5 50.8 L49.5 53.8 Q45 56 40.4 55.4 Q36.6 53.8 35.8 49.6 Z"/>
    <path data-miesien="zebaty" d="M33 60.6 Q32.4 63.8 33.6 66.8 L35.4 67 Q34.6 64.4 34.4 61.6 Z"/>
    <path data-miesien="biceps_dl" d="M25.6 57 Q23.4 64.5 24 72 Q24.8 76 26.2 77.2 Q26 68 27.4 56.6 Q26.4 56.4 25.6 57 Z"/>
    <path data-miesien="biceps_kr" d="M27.4 56.6 Q26 68 26.2 77.2 Q26.8 78 27.3 78 Q29.6 72 29.8 64 Q29.4 58.3 27.4 56.6 Z"/>
    <path data-miesien="ramienny" d="M23.6 66 Q22.8 72 23.4 78.6 L25.2 79 Q23.9 75.6 23.6 66 Z"/>
    <path data-miesien="przedr_zg" d="M23.4 82.4 Q20.4 90.6 19.4 101 Q19 107.4 19.8 111 L22.2 111 Q24.4 101.6 26.4 92.6 Q27.6 86 26.6 82 Z"/>
    <path data-miesien="ramprom" d="M23.4 82.4 Q21.4 88 20.4 95.6 L22 96 Q23 89 24.8 82.4 Z"/>
    <path data-miesien="skosne" d="M35.6 67.4 Q39 68 42.4 68.4 L42.4 92 Q39 94.6 36.4 97 Q35.4 90 36.6 82 Q36.8 74 35.6 67.4 Z"/>
    <rect data-miesien="brzuch" x="43.2" y="67.4" width="6.3" height="6.8" rx="2.6"/>
    <rect data-miesien="brzuch" x="43.2" y="75"   width="6.3" height="6.8" rx="2.6"/>
    <rect data-miesien="brzuch" x="43.2" y="82.6" width="6.3" height="6.8" rx="2.6"/>
    <path data-miesien="brzuch" d="M43.2 90.2 L49.5 90.2 L49.5 101 Q45.6 99.6 43.2 95.6 Z"/>
    <path data-miesien="biodrowy" d="M41.6 97.6 Q44 102 47.5 105.5 L45.5 108.5 Q41 104.6 38.4 100.6 Z"/>
    <path data-miesien="napinacz" d="M30.4 99.4 Q28.4 105 28.6 113 L32.4 108.6 Q32.2 103 33.2 98.6 Z"/>
    <path data-miesien="czw_boczny" d="M33.8 103 Q28.6 116 30.6 140 Q32.6 156 38.6 164.6 L42.6 160 Q46.4 140 45.4 118 Q41.6 107 33.8 103 Z"/>
    <path data-miesien="czw_prosty" d="M37 106 Q34.4 124 35.6 144 Q36.8 154 39.6 158.6 Q42.6 150 43.4 135 Q43.8 115 37 106 Z"/>
    <path data-miesien="czw_przys" d="M45.4 143 Q48.2 150 46.9 159 Q44.4 165 41.4 163 Q44.4 154 45.4 143 Z"/>
    <path data-miesien="przyw" d="M45 112 L48.9 119.4 L48.2 136 Q47 140 46 140 Q46.5 125 45 112 Z"/>
    <path data-miesien="piszcz" d="M36.6 175 Q35.6 187 37.8 200 L40.2 200 Q40.8 187 39.6 175 Z"/>
    <path data-miesien="brzuchaty" d="M45 176 Q46.8 186 45.6 198 L43.8 198 Q42.6 188 45 176 Z"/>
  `)}
  ${BIUST_LINIA}
  <path data-miesien="serce" class="serce" d="M54.5 44 c0-3 4-4 5-1 c1-3 5-2 5 1 c0 3-5 6-5 7 c0-1-5-4-5-7z"/>
`;
 
const TYL_K = `
  ${KONTUR_K}${GLOWA_K}
  ${lustro(`
    <path data-miesien="kaptur_g" d="M50 27.5 L47.2 28.5 Q46 33.8 38.6 37.4 Q41.4 38.6 42.6 40.6 L50 40.6 Z"/>
    <path data-miesien="kaptur_s" d="M42.6 40.6 Q43 42.6 43.2 45.4 L44.2 50.4 L50 50.4 L50 40.6 Z"/>
    <path data-miesien="kaptur_d" d="M44.2 50.4 L46.6 60 L50 70 L50 50.4 Z"/>
    <path data-miesien="bark_b" d="M35.5 38 Q27 39.4 25.4 46.5 L24.6 55 Q27 53.4 28.6 52 Q28.6 44 35.5 38 Z"/>
    <path data-miesien="bark_t" d="M38 38.6 Q31.6 39.8 30.2 45 L31.2 53 Q33.8 46 40 41.4 Z"/>
    <path data-miesien="rotatory" d="M40.4 42.2 Q36 45.6 36 50.8 Q40.2 54.6 45.2 57 L42.6 47 Z"/>
    <path data-miesien="srodek" d="M43.2 45.4 L44.2 50.4 L45.6 57 L47 57 Q46.2 50.4 45 44.8 Z"/>
    <path data-miesien="najsz" d="M35.6 53.6 Q40 57 45.6 60 L47.2 69 Q46 80 44.8 89 Q40.6 85.6 38.4 78 Q35.4 66 35.6 53.6 Z"/>
    <path data-miesien="prost" d="M47.4 72 L49.5 73 L49.5 97 L45.3 97 Q45.6 85 47.4 72 Z"/>
    <path data-miesien="tri_bok" d="M25.6 56 Q23.4 64 23.6 72 L26.4 72 Q26.4 63 27.8 54.8 Q26.4 55 25.6 56 Z"/>
    <path data-miesien="tri_dl" d="M27.8 54.8 Q26.4 63 26.4 72 L29.6 72 Q30.2 67 30.2 62 Q29.8 56.4 27.8 54.8 Z"/>
    <path data-miesien="tri_przys" d="M23.6 72 L29.6 72 Q28.8 77 27.4 79.4 Q24.4 79.4 23.6 72 Z"/>
    <path data-miesien="przedr_pr" d="M23.4 82.4 Q20.4 90.6 19.4 101 Q19 107.4 19.8 111 L22.2 111 Q24.4 101.6 26.4 92.6 Q27.6 86 26.6 82 Z"/>
    <path data-miesien="posl_s" d="M31.6 96 Q37.6 93 44 96.6 L42.6 102 Q36.4 100.4 29.2 104.4 Z"/>
    <path data-miesien="posl_m" d="M33.6 98.8 Q37 97.4 40.4 98.2 L39.8 100.4 Q36.6 100.2 32.8 101.6 Z"/>
    <path data-miesien="posl_w" d="M29.2 105.6 Q27 119 32.6 126.4 Q41.6 131.4 49.5 125.2 L49.5 102 Q39.4 99.6 29.2 105.6 Z"/>
    <path data-miesien="dwug_b" d="M31 130.4 Q30.6 146 35 160.4 L38.8 164 Q37.6 146 38.8 129.8 Q35 129.4 31 130.4 Z"/>
    <path data-miesien="dwug_p" d="M38.8 129.8 Q37.6 146 38.8 164 L39.6 165 L43.2 160 Q46.2 143 46 130.6 Q42.4 129.4 38.8 129.8 Z"/>
    <path data-miesien="przyw" d="M46.4 130.4 L48.6 131.6 L47.8 147 Q47 150 46.2 150 Q47.2 139 46.4 130.4 Z"/>
    <path data-miesien="brzuchaty" d="M37.4 171 Q34.9 180 36.8 188 Q39 191.4 41 188.6 L41 171 Q39.4 169.4 37.4 171 Z"/>
    <path data-miesien="brzuchaty" d="M42 171 L42 189.6 Q44 193 45.8 189 Q47.2 180 45 171 Q43.6 169.2 42 171 Z"/>
    <path data-miesien="plaszczk" d="M36.8 188.6 Q37.3 195.5 39 201 L44 201 Q45.6 195.5 45.8 189.6 Q44 193.8 41.5 190 Q39 192.2 36.8 188.6 Z"/>
  `)}
  ${WLOSY_TYL}
`;
 
// Krok 21: płeć zapamiętana w telefonie ("k" = kobieta, inaczej mężczyzna).
// Ustawia ją plec.js (rejestracja / zakładka Konto / konto w Supabase).
function plecUzytkownika() {
  return localStorage.getItem("plec") === "k" ? "k" : "m";
}
 
function sylwetka() {
  const k = plecUzytkownika() === "k";
  return `
<svg viewBox="0 0 220 230" class="cialo-svg">
  <g transform="translate(5,0)">${k ? PRZOD_K : PRZOD}</g>
  <g transform="translate(115,0)">${k ? TYL_K : TYL}</g>
  <text x="55" y="228" class="podpis">PRZÓD</text>
  <text x="165" y="228" class="podpis">TYŁ</text>
</svg>`;
}
 
// kontener: element HTML, nazwy: tablica nazw ćwiczeń z danego dnia
function rysujCialo(kontener, nazwy) {
  rysujMiesnie(kontener, miesnieCwiczen(nazwy));
}
 
// To samo, ale od razu z listą mięśni { glowne, dodatkowe }
// (używa tego też okno dodawania własnego ćwiczenia)
function rysujMiesnie(kontener, { glowne, dodatkowe }, pustyTekst = "Dodaj ćwiczenie, a zobaczysz trenowane mięśnie") {
  kontener.innerHTML = sylwetka();
 
  kontener.querySelectorAll("[data-miesien]").forEach((el, i) => {
    const id = el.dataset.miesien;
    // Dymek z nazwą mięśnia po najechaniu / przytrzymaniu
    const t = document.createElementNS("http://www.w3.org/2000/svg", "title");
    t.textContent = MIESNIE[id].nazwa;
    el.appendChild(t);
    const kolor = PARTIE[MIESNIE[id].partia].kolor;
    if (glowne.includes(id)) {
      el.style.fill = kolor;
      el.classList.add("aktywna");
      el.style.animationDelay = (i * 0.03) + "s"; // efekt "fali"
    } else if (dodatkowe.includes(id)) {
      el.style.fill = kolor;
      el.classList.add("pomocnicza");
    }
  });
 
  // Legenda pod postacią: najpierw główne, potem pomocnicze (bledsze)
  const legenda = document.createElement("div");
  legenda.className = "legenda";
  if (glowne.length === 0 && dodatkowe.length === 0) {
    legenda.textContent = pustyTekst;
  } else {
    // Cała grupa (np. 3 głowy tricepsa) = jedna pozycja "Triceps"
    const dodaj = (p, klasa) => {
      const s = document.createElement("span");
      if (klasa) s.className = klasa;
      s.innerHTML = `<i style="background:${p.kolor}"></i>${p.nazwa}`;
      legenda.appendChild(s);
    };
    pozycjeMiesni(glowne).forEach(p => dodaj(p, ""));
    pozycjeMiesni(dodatkowe).forEach(p => dodaj(p, "slaba"));
  }
  kontener.appendChild(legenda);
}
 