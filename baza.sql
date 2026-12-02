-- =====================================================
-- TRENING – baza danych w Supabase
-- Wklej CAŁOŚĆ w Supabase → SQL Editor → New query → Run.
-- Można uruchomić drugi raz – nic się nie zepsuje.
--
-- Każda tabela ma kolumnę user_id = właściciel wiersza.
-- Row Level Security (RLS) pilnuje, żeby zalogowany użytkownik
-- widział i zmieniał TYLKO swoje wiersze. Bez logowania nie widać nic.
-- =====================================================
 
-- Ćwiczenia (jeden wiersz = jedno ćwiczenie danego dnia)
create table if not exists public.treningi (
  user_id   uuid    not null default auth.uid() references auth.users on delete cascade,
  id        bigint  not null,                 -- ten sam numer co w aplikacji (Date.now())
  data      date    not null,
  cwiczenie text    not null,
  serie     integer not null,
  powt      integer not null,
  ciezar    numeric not null default 0,
  szczegoly jsonb,                          -- każda seria osobno: [[powt, kg], ...] (krok 16)
  primary key (user_id, id)
);
 
-- Krok 16: dopisanie kolumny do tabeli, która już istnieje (stare wiersze dostają null)
alter table public.treningi add column if not exists szczegoly jsonb;
 
-- Ocena dnia (1–5 gwiazdek)
create table if not exists public.oceny (
  user_id uuid     not null default auth.uid() references auth.users on delete cascade,
  data    date     not null,
  ocena   smallint not null check (ocena between 1 and 5),
  primary key (user_id, data)
);
 
-- Dane z Apple Watch (jeden dzień = jeden wiersz)
create table if not exists public.zegarek (
  user_id uuid    not null default auth.uid() references auth.users on delete cascade,
  data    date    not null,
  kcal    integer,
  min     integer,
  hr      integer,
  hrmax   integer,
  primary key (user_id, data)
);
 
-- Własne ćwiczenia (nazwa + mięśnie)
create table if not exists public.wlasne (
  user_id   uuid   not null default auth.uid() references auth.users on delete cascade,
  nazwa     text   not null,
  partia    text   not null,
  glowne    text[] not null default '{}',
  dodatkowe text[] not null default '{}',
  primary key (user_id, nazwa)
);
 
-- Krok 18: nazwa treningu danego dnia (np. "Plecy")
create table if not exists public.nazwy_dni (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  data    date not null,
  nazwa   text not null,
  primary key (user_id, data)
);
 
-- Krok 18: ulubione ćwiczenia (gwiazdka)
create table if not exists public.ulubione (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  nazwa   text not null,
  primary key (user_id, nazwa)
);
 
-- Włączamy RLS i dodajemy regułę „tylko swoje wiersze” dla każdej tabeli
do $$
declare t text;
begin
  foreach t in array array['treningi', 'oceny', 'zegarek', 'wlasne', 'nazwy_dni', 'ulubione'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "tylko swoje" on public.%I', t);
    execute format(
      'create policy "tylko swoje" on public.%I for all to authenticated
         using ((select auth.uid()) = user_id)
         with check ((select auth.uid()) = user_id)', t);
    -- zalogowani mogą czytać/pisać (a RLS i tak ogranicza do swoich wierszy)
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    -- niezalogowani nie mają dostępu w ogóle
    execute format('revoke all on public.%I from anon', t);
  end loop;
end $$;
 