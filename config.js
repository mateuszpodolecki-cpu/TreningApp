// =====================================================
// USTAWIENIA SUPABASE
// Skąd to wziąć: Supabase → Twój projekt → Project Settings → API Keys / Data API
// (dokładnie opisane w INSTRUKCJA.md, część 1).
//
// Te dwie wartości są PUBLICZNE – mogą leżeć na GitHubie, bo i tak każdy widzi je
// w przeglądarce. Dane chroni logowanie + reguły RLS w bazie.
// NIGDY nie wklejaj tu klucza „secret” ani „service_role”!
//
// Dopóki pola są puste, aplikacja działa jak wcześniej: bez kont, dane tylko w telefonie.
// =====================================================
const SUPABASE_URL = "https://hdoetdrvecysnrqowqva.supabase.co";   // np. "https://abcdxyzabcdxyz.supabase.co"
const SUPABASE_KLUCZ = "sb_publishable_1btwIc-l-2I1xYi19soY1w_u6DZJ1br"; // „Publishable key” (sb_publishable_…) albo stary „anon public” (eyJ…)
 