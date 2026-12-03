// =====================================================
// AUTOMATYCZNY IMPORT Z APPLE WATCH (krok 19)
//
// Jak to działa:
// 1. Po treningu skrót na iPhonie sam czyta dane ze Zdrowia
//    i wysyła je prosto do bazy Supabase (funkcja zapisz_z_zegarka z baza.sql).
// 2. Żeby baza wiedziała, czyje to dane, skrót wysyła Twój osobisty TOKEN
//    (długi losowy kod). Bierzesz go z zakładki Konto.
// 3. Aplikacja przy najbliższej synchronizacji pobiera nowy wpis z bazy
//    i pokazuje komunikat „⌚ Nowe dane z zegarka”.
//
// Ten plik ładujemy PO konto.js, bo korzysta z klient / uzytkownik / pokazKonto.
// =====================================================
 
const ADRES_SKROTU = konfiguracjaOk ? SUPABASE_URL.replace(/\/$/, "") + "/rest/v1/rpc/zapisz_z_zegarka" : "";
let tokenZegarka = null;   // wczytany token (tylko w pamięci)
let tokenBlad = "";
let pokazTokenDane = false;
 
// -----------------------------------------------------
// Komunikat, gdy synchronizacja przyniesie nowe dane z zegarka
// (podmieniamy ustawLokalne z konto.js – reszta działa jak wcześniej)
// -----------------------------------------------------
const ustawLokalneBezZegarka = ustawLokalne;
ustawLokalne = function (stan) {
  const przed = JSON.stringify(zegarek);
  const stare = { ...zegarek };
  ustawLokalneBezZegarka(stan);
  if (JSON.stringify(zegarek) === przed) return;
 
  const nowe = Object.keys(zegarek).filter(d => JSON.stringify(zegarek[d]) !== JSON.stringify(stare[d])).sort();
  if (!nowe.length) return;
  const ostatni = nowe[nowe.length - 1];
  const z = zegarek[ostatni];
  const dzien = new Date(ostatni + "T12:00").toLocaleDateString("pl-PL", { day: "numeric", month: "long" });
  komunikat(`⌚ Nowe dane z zegarka (${dzien})` + (z.kcal ? `: ${z.kcal} kcal` : ""));
};
 
// -----------------------------------------------------
// Token: pobierz albo utwórz (jeden na konto)
// -----------------------------------------------------
async function wczytajToken() {
  tokenBlad = "";
  try {
    let { data, error } = await klient.from("zegarek_tokeny").select("token, ostatnio").maybeSingle();
    if (error) throw error;
    if (!data) {
      ({ data, error } = await klient.from("zegarek_tokeny").insert({}).select("token, ostatnio").single());
      if (error) throw error;
    }
    tokenZegarka = data;
  } catch (e) {
    console.warn("Token zegarka:", e);
    tokenBlad = brakTabeli(e)
      ? "⚠️ Najpierw uruchom nowy baza.sql w Supabase (INSTRUKCJA.md, część 1)."
      : "⚠️ Nie udało się pobrać tokenu: " + (e.message || e);
  }
}
 
async function nowyToken() {
  if (!confirm("Stary token przestanie działać – trzeba będzie wkleić nowy do skrótu. Kontynuować?")) return;
  const { error } = await klient.from("zegarek_tokeny")
    .update({ token: crypto.randomUUID() }).eq("user_id", uzytkownik.id);
  if (error) { komunikat("⚠️ " + error.message); return; }
  await wczytajToken();
  pokazKonto();
  komunikat("🔑 Nowy token gotowy – wklej go do skrótu");
}
 
function kopiuj(tekst, co) {
  navigator.clipboard.writeText(tekst)
    .then(() => komunikat(`📋 Skopiowano: ${co}`))
    .catch(() => prompt("Skopiuj ręcznie:", tekst));
}
 
// -----------------------------------------------------
// Sekcja w zakładce Konto
// -----------------------------------------------------
function sekcjaZegarka() {
  const box = document.createElement("div");
  box.className = "zegarek-auto";
 
  const h = document.createElement("h2");
  h.textContent = "⌚ Automatyczny import z Apple Watch";
  const opis = document.createElement("p");
  opis.className = "konto-opis";
  opis.textContent = "Po treningu skrót na iPhonie sam wysyła kcal, czas i tętno na Twoje konto. " +
    "Do ustawienia skrótu potrzebujesz 3 rzeczy poniżej (instrukcja w INSTRUKCJA.md).";
  box.append(h, opis);
 
  if (!pokazTokenDane) {
    const btn = document.createElement("button");
    btn.className = "link";
    btn.textContent = "🔑 Pokaż dane do skrótu";
    btn.addEventListener("click", async () => {
      btn.disabled = true;
      btn.textContent = "⏳ Wczytuję…";
      await wczytajToken();
      pokazTokenDane = true;
      pokazKonto();
    });
    box.appendChild(btn);
    return box;
  }
 
  if (tokenBlad || !tokenZegarka) {
    const p = document.createElement("p");
    p.className = "blad";
    p.textContent = tokenBlad || "⚠️ Brak tokenu.";
    box.appendChild(p);
    return box;
  }
 
  [
    ["1. Adres (URL)", ADRES_SKROTU, "adres"],
    ["2. Nagłówek apikey", SUPABASE_KLUCZ, "klucz apikey"],
    ["3. Twój token (tajny!)", tokenZegarka.token, "token"],
  ].forEach(([podpis, wartosc, co]) => {
    const w = document.createElement("div");
    w.className = "kopiuj-wiersz";
    const t = document.createElement("div");
    const s = document.createElement("small");
    s.textContent = podpis;
    const code = document.createElement("code");
    code.textContent = wartosc;
    t.append(s, code);
    const b = document.createElement("button");
    b.textContent = "Kopiuj";
    b.addEventListener("click", () => kopiuj(wartosc, co));
    w.append(t, b);
    box.appendChild(w);
  });
 
  const ost = document.createElement("p");
  ost.className = "konto-opis";
  ost.textContent = tokenZegarka.ostatnio
    ? "Ostatnio skrót wysłał dane: " + new Date(tokenZegarka.ostatnio).toLocaleString("pl-PL",
        { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })
    : "Skrót jeszcze nic nie wysłał.";
  box.appendChild(ost);
 
  const nowy = document.createElement("button");
  nowy.className = "link cichy";
  nowy.textContent = "Wygeneruj nowy token (gdy ktoś poznał stary)";
  nowy.addEventListener("click", nowyToken);
  box.appendChild(nowy);
  return box;
}
 
// Dokładamy sekcję pod resztą zakładki Konto (tylko dla zalogowanych)
const pokazKontoBezZegarka = pokazKonto;
pokazKonto = function () {
  pokazKontoBezZegarka();
  if (uzytkownik && klient) document.getElementById("konto-info").appendChild(sekcjaZegarka());
};
pokazKonto();
 