-- FlashCard English - Database Migration
-- Run this SQL in your Supabase SQL editor

-- 1. Profiles table
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  avatar_url text,
  study_streak integer default 0,
  last_study_date date,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- 2. Decks table
create table if not exists public.decks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  category text not null check (category in ('vocabulary', 'grammar', 'phrases', 'idioms')),
  difficulty text not null check (difficulty in ('beginner', 'intermediate', 'advanced')),
  is_public boolean default false,
  card_count integer default 0,
  cloned_from uuid references public.decks(id) on delete set null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_decks_user_id on public.decks(user_id);
create index if not exists idx_decks_public_category on public.decks(is_public, category) where is_public = true;

-- 3. Cards table
create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references public.decks(id) on delete cascade,
  front_text text not null,
  front_subtext text,
  back_text text not null,
  back_subtext text,
  front_image_url text,
  back_image_url text,
  sort_order integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_cards_deck_id_sort on public.cards(deck_id, sort_order);

-- 4. Study Progress table
create table if not exists public.study_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  card_id uuid not null references public.cards(id) on delete cascade,
  deck_id uuid not null references public.decks(id) on delete cascade,
  ease_factor real default 2.5,
  interval_days integer default 0,
  repetition_count integer default 0,
  last_rating text check (last_rating in ('easy', 'medium', 'hard')),
  next_review_at timestamptz default now(),
  last_reviewed_at timestamptz,
  created_at timestamptz default now(),
  unique(user_id, card_id)
);

create index if not exists idx_progress_user_next_review on public.study_progress(user_id, next_review_at);
create index if not exists idx_progress_user_deck on public.study_progress(user_id, deck_id);

-- 5. Study Sessions table
create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  deck_id uuid references public.decks(id) on delete set null,
  cards_studied integer not null,
  easy_count integer default 0,
  medium_count integer default 0,
  hard_count integer default 0,
  duration_seconds integer,
  studied_at timestamptz default now()
);

create index if not exists idx_sessions_user_date on public.study_sessions(user_id, studied_at);

-- 6. Function to update card_count on decks
create or replace function update_deck_card_count()
returns trigger as $$
begin
  if TG_OP = 'INSERT' then
    update public.decks set card_count = card_count + 1 where id = NEW.deck_id;
    return NEW;
  elsif TG_OP = 'DELETE' then
    update public.decks set card_count = card_count - 1 where id = OLD.deck_id;
    return OLD;
  end if;
end;
$$ language plpgsql;

create or replace trigger trigger_update_card_count
after insert or delete on public.cards
for each row execute function update_deck_card_count();

-- 7. Function to auto-create profile on user signup
create or replace function handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (NEW.id, coalesce(NEW.raw_user_meta_data->>'username', NEW.email));
  return NEW;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
after insert on auth.users
for each row execute function handle_new_user();

-- 8. Row Level Security

-- Profiles
alter table public.profiles enable row level security;

create policy "Profiles are viewable by everyone"
  on public.profiles for select
  using (true);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Decks
alter table public.decks enable row level security;

create policy "Users can view own decks"
  on public.decks for select
  using (auth.uid() = user_id or is_public = true);

create policy "Users can create own decks"
  on public.decks for insert
  with check (auth.uid() = user_id);

create policy "Users can update own decks"
  on public.decks for update
  using (auth.uid() = user_id);

create policy "Users can delete own decks"
  on public.decks for delete
  using (auth.uid() = user_id);

-- Cards
alter table public.cards enable row level security;

create policy "Users can view cards of own or public decks"
  on public.cards for select
  using (
    exists (
      select 1 from public.decks
      where decks.id = cards.deck_id
      and (decks.user_id = auth.uid() or decks.is_public = true)
    )
  );

create policy "Users can manage cards of own decks"
  on public.cards for insert
  with check (
    exists (
      select 1 from public.decks
      where decks.id = cards.deck_id and decks.user_id = auth.uid()
    )
  );

create policy "Users can update cards of own decks"
  on public.cards for update
  using (
    exists (
      select 1 from public.decks
      where decks.id = cards.deck_id and decks.user_id = auth.uid()
    )
  );

create policy "Users can delete cards of own decks"
  on public.cards for delete
  using (
    exists (
      select 1 from public.decks
      where decks.id = cards.deck_id and decks.user_id = auth.uid()
    )
  );

-- Study Progress
alter table public.study_progress enable row level security;

create policy "Users can manage own progress"
  on public.study_progress for all
  using (auth.uid() = user_id);

-- Study Sessions
alter table public.study_sessions enable row level security;

create policy "Users can manage own sessions"
  on public.study_sessions for all
  using (auth.uid() = user_id);

-- 9. Storage bucket for card images
insert into storage.buckets (id, name, public)
values ('card-images', 'card-images', true)
on conflict (id) do nothing;

create policy "Authenticated users can upload card images"
  on storage.objects for insert
  with check (bucket_id = 'card-images' and auth.role() = 'authenticated');

create policy "Anyone can view card images"
  on storage.objects for select
  using (bucket_id = 'card-images');

create policy "Users can update own card images"
  on storage.objects for update
  using (bucket_id = 'card-images' and auth.uid()::text = (storage.foldername(name))[1]);

create policy "Users can delete own card images"
  on storage.objects for delete
  using (bucket_id = 'card-images' and auth.uid()::text = (storage.foldername(name))[1]);

-- 10. Alter tables to add image columns
ALTER TABLE public.cards ADD COLUMN IF NOT EXISTS front_image_url text;
ALTER TABLE public.cards ADD COLUMN IF NOT EXISTS back_image_url text;
