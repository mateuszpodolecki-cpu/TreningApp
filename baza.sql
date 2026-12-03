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
 
-- Krok 19: osobisty klucz (token) dla skrótu na iPhonie.
-- Skrót nie loguje się hasłem – zamiast tego wysyła ten długi, losowy token.
create table if not exists public.zegarek_tokeny (
  user_id  uuid primary key default auth.uid() references auth.users on delete cascade,
  token    uuid not null unique default gen_random_uuid(),
  ostatnio timestamptz                       -- kiedy skrót ostatnio coś przysłał
);
 
-- Włączamy RLS i dodajemy regułę „tylko swoje wiersze” dla każdej tabeli
do $$
declare t text;
begin
  foreach t in array array['treningi', 'oceny', 'zegarek', 'wlasne', 'nazwy_dni', 'ulubione', 'zegarek_tokeny'] loop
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
 
-- =====================================================
-- Krok 19: odbiór danych ze skrótu „Trening z zegarka”
-- Skrót wysyła: token, dzien (RRRR-MM-DD), kcal, minuty, tetno, tetno_max.
-- Funkcja sprawdza token, znajduje właściciela i zapisuje dzień w tabeli zegarek.
-- Aplikacja pobierze to przy najbliższej synchronizacji.
-- =====================================================
 
-- "450,6" / "450.6" / 450.6 -> 451 (albo null, gdy to nie liczba)
create or replace function public.liczba_z_tekstu(t text)
returns integer language sql immutable set search_path = '' as $$
  select case when x ~ '^[0-9]+(\.[0-9]+)?$' then round(x::numeric)::integer end
  from (select regexp_replace(replace(coalesce(t, ''), ',', '.'), '[^0-9.]', '', 'g') as x) s;
$$;
 
create or replace function public.zapisz_z_zegarka(
  token text,
  dzien text default null,
  kcal text default null,
  minuty text default null,
  tetno text default null,
  tetno_max text default null
)
returns text
language plpgsql
security definer          -- działa z prawami właściciela bazy, ale tylko dla właściciela tokenu
set search_path = ''
as $$
declare
  uid uuid;
  d   date;
  k   integer := public.liczba_z_tekstu(kcal);
  m   integer := public.liczba_z_tekstu(minuty);
  h   integer := public.liczba_z_tekstu(tetno);
  hm  integer := public.liczba_z_tekstu(tetno_max);
begin
  select t.user_id into uid from public.zegarek_tokeny t
  where t.token::text = lower(trim(zapisz_z_zegarka.token));
  if uid is null then
    raise exception 'Zły token – skopiuj go jeszcze raz z zakładki Konto w aplikacji' using errcode = '28000';
  end if;
 
  -- Odrzucamy bzdury (np. 0 albo pomyłkowe ogromne liczby)
  if k  not between 1 and 5000 then k  := null; end if;
  if m  not between 1 and 600  then m  := null; end if;
  if h  not between 30 and 250 then h  := null; end if;
  if hm not between 30 and 250 then hm := null; end if;
 
  if coalesce(k, m, h, hm) is null then
    return 'Brak danych z zegarka – nic nie zapisano. Odblokuj telefon i uruchom skrót ręcznie.';
  end if;
 
  d := case when dzien ~ '^\d{4}-\d{2}-\d{2}$' then dzien::date
            else (now() at time zone 'Europe/Warsaw')::date end;
 
  insert into public.zegarek (user_id, data, kcal, min, hr, hrmax)
  values (uid, d, k, m, h, hm)
  on conflict (user_id, data) do update set
    kcal  = coalesce(excluded.kcal,  public.zegarek.kcal),
    min   = coalesce(excluded.min,   public.zegarek.min),
    hr    = coalesce(excluded.hr,    public.zegarek.hr),
    hrmax = coalesce(excluded.hrmax, public.zegarek.hrmax);
 
  update public.zegarek_tokeny set ostatnio = now() where user_id = uid;
 
  return format('✅ Zapisano %s: %s kcal, %s min, tętno %s / %s',
    to_char(d, 'DD.MM'), coalesce(k::text, '–'), coalesce(m::text, '–'),
    coalesce(h::text, '–'), coalesce(hm::text, '–'));
end $$;
 
-- Funkcję może wywołać każdy z kluczem publishable (skrót), ale bez dobrego tokenu nic nie zrobi
revoke all on function public.zapisz_z_zegarka(text, text, text, text, text, text) from public;
grant execute on function public.zapisz_z_zegarka(text, text, text, text, text, text) to anon, authenticated;
 