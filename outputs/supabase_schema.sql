-- NewsWire Nusantara - Supabase schema
-- Jalankan seluruh file ini di Supabase SQL Editor.

create extension if not exists "pgcrypto";

do $$ begin
  create type public.user_role as enum ('admin', 'wartawan', 'pembaca');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.user_status as enum ('aktif', 'nonaktif');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.news_status as enum ('draft', 'review', 'published', 'archived');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.comment_status as enum ('menunggu', 'disetujui', 'ditolak', 'spam');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.message_status as enum ('baru', 'diproses', 'selesai', 'arsip');
exception when duplicate_object then null;
end $$;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  nama text not null,
  email text not null unique,
  role public.user_role not null default 'pembaca',
  status public.user_status not null default 'aktif',
  avatar_url text,
  bio text,
  spesialisasi text,
  telepon text,
  alamat text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.kategori (
  id uuid primary key default gen_random_uuid(),
  nama text not null unique,
  slug text not null unique,
  warna text not null default '#d83232',
  deskripsi text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.berita (
  id uuid primary key default gen_random_uuid(),
  kategori_id uuid references public.kategori(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  judul text not null,
  slug text not null unique,
  ringkasan text,
  isi text not null,
  gambar text,
  status public.news_status not null default 'draft',
  is_breaking boolean not null default false,
  is_featured boolean not null default false,
  views integer not null default 0,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.banner (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  deskripsi text,
  gambar text not null,
  link_url text,
  posisi text not null default 'hero',
  status text not null default 'aktif',
  sort_order integer not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.komentar (
  id uuid primary key default gen_random_uuid(),
  berita_id uuid not null references public.berita(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  nama text not null,
  email text,
  isi text not null,
  status public.comment_status not null default 'menunggu',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.kontak (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  email text not null,
  subjek text,
  pesan text not null,
  status public.message_status not null default 'baru',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pesan (
  id uuid primary key default gen_random_uuid(),
  pengirim_id uuid references public.profiles(id) on delete set null,
  penerima_id uuid references public.profiles(id) on delete set null,
  kanal text not null default 'internal',
  subjek text not null,
  isi text not null,
  status public.message_status not null default 'baru',
  prioritas text not null default 'normal',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.statistik_harian (
  id uuid primary key default gen_random_uuid(),
  tanggal date not null unique default current_date,
  total_views integer not null default 0,
  total_pengunjung integer not null default 0,
  total_berita_terbit integer not null default 0,
  total_komentar integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.pengaturan (
  key text primary key,
  value jsonb not null,
  label text,
  updated_at timestamptz not null default now()
);

create index if not exists berita_status_idx on public.berita(status);
create index if not exists berita_slug_idx on public.berita(slug);
create index if not exists berita_kategori_idx on public.berita(kategori_id);
create index if not exists komentar_berita_idx on public.komentar(berita_id);
create index if not exists profiles_role_idx on public.profiles(role);

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_kategori_updated_at on public.kategori;
create trigger set_kategori_updated_at before update on public.kategori
for each row execute function public.set_updated_at();

drop trigger if exists set_berita_updated_at on public.berita;
create trigger set_berita_updated_at before update on public.berita
for each row execute function public.set_updated_at();

drop trigger if exists set_banner_updated_at on public.banner;
create trigger set_banner_updated_at before update on public.banner
for each row execute function public.set_updated_at();

drop trigger if exists set_komentar_updated_at on public.komentar;
create trigger set_komentar_updated_at before update on public.komentar
for each row execute function public.set_updated_at();

drop trigger if exists set_kontak_updated_at on public.kontak;
create trigger set_kontak_updated_at before update on public.kontak
for each row execute function public.set_updated_at();

drop trigger if exists set_pesan_updated_at on public.pesan;
create trigger set_pesan_updated_at before update on public.pesan
for each row execute function public.set_updated_at();

drop trigger if exists set_statistik_harian_updated_at on public.statistik_harian;
create trigger set_statistik_harian_updated_at before update on public.statistik_harian
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, nama, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'nama', split_part(new.email, '@', 1)),
    new.email,
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'pembaca')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.kategori enable row level security;
alter table public.berita enable row level security;
alter table public.banner enable row level security;
alter table public.komentar enable row level security;
alter table public.kontak enable row level security;
alter table public.pesan enable row level security;
alter table public.statistik_harian enable row level security;
alter table public.pengaturan enable row level security;

create or replace function public.current_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.profiles where id = auth.uid()
$$;

drop policy if exists "profiles read authenticated" on public.profiles;
create policy "profiles read authenticated" on public.profiles
for select to authenticated using (true);

drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "profiles admin manage" on public.profiles;
create policy "profiles admin manage" on public.profiles
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

drop policy if exists "kategori public read" on public.kategori;
create policy "kategori public read" on public.kategori
for select to anon, authenticated using (is_active = true or public.current_role() = 'admin');

drop policy if exists "kategori admin manage" on public.kategori;
create policy "kategori admin manage" on public.kategori
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

drop policy if exists "berita public read published" on public.berita;
create policy "berita public read published" on public.berita
for select to anon, authenticated using (
  status = 'published' or public.current_role() in ('admin', 'wartawan')
);

drop policy if exists "berita admin manage" on public.berita;
create policy "berita admin manage" on public.berita
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

drop policy if exists "berita wartawan manage own" on public.berita;
create policy "berita wartawan manage own" on public.berita
for all to authenticated
using (public.current_role() = 'wartawan' and author_id = auth.uid())
with check (public.current_role() = 'wartawan' and author_id = auth.uid());

drop policy if exists "banner public read active" on public.banner;
create policy "banner public read active" on public.banner
for select to anon, authenticated using (status = 'aktif' or public.current_role() = 'admin');

drop policy if exists "banner admin manage" on public.banner;
create policy "banner admin manage" on public.banner
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

drop policy if exists "komentar public read approved" on public.komentar;
create policy "komentar public read approved" on public.komentar
for select to anon, authenticated using (status = 'disetujui' or public.current_role() in ('admin', 'wartawan'));

drop policy if exists "komentar public insert" on public.komentar;
create policy "komentar public insert" on public.komentar
for insert to anon, authenticated with check (true);

drop policy if exists "komentar admin manage" on public.komentar;
create policy "komentar admin manage" on public.komentar
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

drop policy if exists "kontak public insert" on public.kontak;
create policy "kontak public insert" on public.kontak
for insert to anon, authenticated with check (true);

drop policy if exists "kontak admin read manage" on public.kontak;
create policy "kontak admin read manage" on public.kontak
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

drop policy if exists "pesan own read" on public.pesan;
create policy "pesan own read" on public.pesan
for select to authenticated using (
  pengirim_id = auth.uid() or penerima_id = auth.uid() or public.current_role() = 'admin'
);

drop policy if exists "pesan authenticated insert" on public.pesan;
create policy "pesan authenticated insert" on public.pesan
for insert to authenticated with check (pengirim_id = auth.uid() or public.current_role() = 'admin');

drop policy if exists "statistik admin read" on public.statistik_harian;
create policy "statistik admin read" on public.statistik_harian
for select to authenticated using (public.current_role() = 'admin');

drop policy if exists "pengaturan public read" on public.pengaturan;
create policy "pengaturan public read" on public.pengaturan
for select to anon, authenticated using (true);

drop policy if exists "pengaturan admin manage" on public.pengaturan;
create policy "pengaturan admin manage" on public.pengaturan
for all to authenticated using (public.current_role() = 'admin') with check (public.current_role() = 'admin');

insert into public.kategori (nama, slug, warna, deskripsi)
values
  ('Politik', 'politik', '#d83232', 'Kebijakan publik, pemerintahan, dan dinamika politik.'),
  ('Ekonomi', 'ekonomi', '#0f766e', 'Bisnis, pasar, UMKM, dan ekonomi nasional.'),
  ('Teknologi', 'teknologi', '#2563eb', 'Inovasi, startup, sains, dan transformasi digital.'),
  ('Olahraga', 'olahraga', '#16a34a', 'Kompetisi, atlet, dan agenda olahraga.'),
  ('Budaya', 'budaya', '#9333ea', 'Seni, komunitas, gaya hidup, dan kebudayaan.')
on conflict (slug) do nothing;

insert into public.banner (judul, deskripsi, gambar, posisi, status, sort_order)
values (
  'Ruang Redaksi Digital',
  'Berita cepat, akurat, dan terkurasi dari seluruh Nusantara.',
  'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80',
  'hero',
  'aktif',
  1
) on conflict do nothing;

insert into public.pengaturan (key, value, label)
values
  ('site_name', '"NewsWire Nusantara"', 'Nama Portal'),
  ('comment_moderation', '"manual"', 'Moderasi Komentar'),
  ('default_locale', '"id-ID"', 'Bahasa Default')
on conflict (key) do nothing;

insert into storage.buckets (id, name, public)
values
  ('news-images', 'news-images', true),
  ('avatars', 'avatars', true),
  ('banners', 'banners', true)
on conflict (id) do nothing;

drop policy if exists "public read news images" on storage.objects;
create policy "public read news images" on storage.objects
for select to anon, authenticated using (bucket_id in ('news-images', 'avatars', 'banners'));

drop policy if exists "authenticated upload media" on storage.objects;
create policy "authenticated upload media" on storage.objects
for insert to authenticated with check (bucket_id in ('news-images', 'avatars', 'banners'));

drop policy if exists "authenticated update own media" on storage.objects;
create policy "authenticated update own media" on storage.objects
for update to authenticated using (owner = auth.uid()) with check (owner = auth.uid());

drop policy if exists "authenticated delete own media" on storage.objects;
create policy "authenticated delete own media" on storage.objects
for delete to authenticated using (owner = auth.uid() or public.current_role() = 'admin');
