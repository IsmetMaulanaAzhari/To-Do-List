-- Jalankan query ini di Supabase SQL Editor

create table todos (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  text text not null,
  completed boolean default false,
  category text default 'umum',
  created_at timestamptz default now()
);

-- Aktifkan Row Level Security (RLS) agar data aman per user
alter table todos enable row level security;

-- Policy: user hanya bisa lihat data milik sendiri
create policy "Users can view own todos"
  on todos for select
  using (auth.uid() = user_id);

-- Policy: user hanya bisa insert untuk dirinya sendiri
create policy "Users can insert own todos"
  on todos for insert
  with check (auth.uid() = user_id);

-- Policy: user hanya bisa update milik sendiri
create policy "Users can update own todos"
  on todos for update
  using (auth.uid() = user_id);

-- Policy: user hanya bisa delete milik sendiri
create policy "Users can delete own todos"
  on todos for delete
  using (auth.uid() = user_id);
