-- ============================================================================
-- SKEMA DATABASE, RLS, STORAGE & SEED DATA PORTOFOLIO PRIBADI (SUPABASE)
-- Jalankan seluruh script ini di Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Tabel `admins` (Daftar user_id pemilik yang berhak mengakses /admin)
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null default '',
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

drop policy if exists "Admin dapat melihat status dirinya sendiri" on public.admins;
create policy "Admin dapat melihat status dirinya sendiri"
  on public.admins
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Fungsi helper aman untuk mengecek apakah user saat ini adalah admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where user_id = auth.uid()
  );
$$;

-- 2. Tabel `profile` (1 baris utama profil pemilik)
create table if not exists public.profile (
  id uuid primary key default gen_random_uuid(),
  full_name text not null default '',
  job_title text not null default '',
  tagline text not null default '',
  about text not null default '',
  email text not null default '',
  phone text not null default '',
  location text not null default '',
  avatar_url text not null default '',
  cv_url text not null default '',
  github_url text not null default '',
  linkedin_url text not null default '',
  instagram_url text not null default '',
  updated_at timestamptz not null default now()
);

-- 3. Tabel `skills`
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null default 'Frontend',
  name text not null default '',
  level integer not null default 80 check (level >= 0 and level <= 100),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Tabel `experiences` (type: 'kerja' atau 'pendidikan')
create table if not exists public.experiences (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'kerja' check (type in ('kerja', 'pendidikan')),
  title text not null default '',
  organization text not null default '',
  start_date text not null default '',
  end_date text not null default '',
  description text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Tabel `projects`
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  description text not null default '',
  image_url text not null default '',
  tags text[] not null default '{}',
  demo_url text not null default '',
  repo_url text not null default '',
  sort_order integer not null default 0,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- 6. Tabel `messages` (Pesan masuk dari form kontak)
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profile enable row level security;
alter table public.skills enable row level security;
alter table public.experiences enable row level security;
alter table public.projects enable row level security;
alter table public.messages enable row level security;

-- PROFILE
drop policy if exists "Publik dapat melihat profile" on public.profile;
create policy "Publik dapat melihat profile"
  on public.profile for select to anon, authenticated using (true);

drop policy if exists "Admin dapat menambah profile" on public.profile;
create policy "Admin dapat menambah profile"
  on public.profile for insert to authenticated with check (public.is_admin());

drop policy if exists "Admin dapat mengubah profile" on public.profile;
create policy "Admin dapat mengubah profile"
  on public.profile for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin dapat menghapus profile" on public.profile;
create policy "Admin dapat menghapus profile"
  on public.profile for delete to authenticated using (public.is_admin());

-- SKILLS
drop policy if exists "Publik dapat melihat skills" on public.skills;
create policy "Publik dapat melihat skills"
  on public.skills for select to anon, authenticated using (true);

drop policy if exists "Admin dapat menambah skills" on public.skills;
create policy "Admin dapat menambah skills"
  on public.skills for insert to authenticated with check (public.is_admin());

drop policy if exists "Admin dapat mengubah skills" on public.skills;
create policy "Admin dapat mengubah skills"
  on public.skills for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin dapat menghapus skills" on public.skills;
create policy "Admin dapat menghapus skills"
  on public.skills for delete to authenticated using (public.is_admin());

-- EXPERIENCES
drop policy if exists "Publik dapat melihat experiences" on public.experiences;
create policy "Publik dapat melihat experiences"
  on public.experiences for select to anon, authenticated using (true);

drop policy if exists "Admin dapat menambah experiences" on public.experiences;
create policy "Admin dapat menambah experiences"
  on public.experiences for insert to authenticated with check (public.is_admin());

drop policy if exists "Admin dapat mengubah experiences" on public.experiences;
create policy "Admin dapat mengubah experiences"
  on public.experiences for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin dapat menghapus experiences" on public.experiences;
create policy "Admin dapat menghapus experiences"
  on public.experiences for delete to authenticated using (public.is_admin());

-- PROJECTS
drop policy if exists "Publik dapat melihat projects" on public.projects;
create policy "Publik dapat melihat projects"
  on public.projects for select to anon, authenticated using (true);

drop policy if exists "Admin dapat menambah projects" on public.projects;
create policy "Admin dapat menambah projects"
  on public.projects for insert to authenticated with check (public.is_admin());

drop policy if exists "Admin dapat mengubah projects" on public.projects;
create policy "Admin dapat mengubah projects"
  on public.projects for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin dapat menghapus projects" on public.projects;
create policy "Admin dapat menghapus projects"
  on public.projects for delete to authenticated using (public.is_admin());

-- MESSAGES
drop policy if exists "Publik dapat mengirim pesan kontak" on public.messages;
create policy "Publik dapat mengirim pesan kontak"
  on public.messages for insert to anon, authenticated
  with check (
    char_length(trim(name)) >= 2
    and char_length(trim(email)) >= 5
    and char_length(trim(message)) >= 10
  );

drop policy if exists "Admin dapat membaca messages" on public.messages;
create policy "Admin dapat membaca messages"
  on public.messages for select to authenticated using (public.is_admin());

drop policy if exists "Admin dapat mengubah status messages" on public.messages;
create policy "Admin dapat mengubah status messages"
  on public.messages for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin dapat menghapus messages" on public.messages;
create policy "Admin dapat menghapus messages"
  on public.messages for delete to authenticated using (public.is_admin());

-- ============================================================================
-- STORAGE BUCKET `portfolio` (Baca publik, Tulis/Ubah/Hapus hanya Admin)
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('portfolio', 'portfolio', true)
on conflict (id) do update set public = true;

drop policy if exists "File portofolio dapat dibaca publik" on storage.objects;
create policy "File portofolio dapat dibaca publik"
  on storage.objects for select to public
  using (bucket_id = 'portfolio');

drop policy if exists "Admin dapat mengunggah file portofolio" on storage.objects;
create policy "Admin dapat mengunggah file portofolio"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists "Admin dapat mengubah file portofolio" on storage.objects;
create policy "Admin dapat mengubah file portofolio"
  on storage.objects for update to authenticated
  using (bucket_id = 'portfolio' and public.is_admin())
  with check (bucket_id = 'portfolio' and public.is_admin());

drop policy if exists "Admin dapat menghapus file portofolio" on storage.objects;
create policy "Admin dapat menghapus file portofolio"
  on storage.objects for delete to authenticated
  using (bucket_id = 'portfolio' and public.is_admin());

-- ============================================================================
-- SEED DATA AWAL (BAHASA INDONESIA)
-- Hanya diisi jika tabel masih kosong agar aman dijalankan ulang
-- ============================================================================
insert into public.profile (
  full_name, job_title, tagline, about, email, phone, location,
  avatar_url, cv_url, github_url, linkedin_url, instagram_url
)
select
  'Nadia Kusuma',
  'Full-Stack Developer, UI/UX Designer, Web Engineer',
  'Merancang aplikasi web yang cepat, bersih, dan nyaman digunakan oleh manusia.',
  'Saya adalah pengembang web full-stack dengan pengalaman lebih dari 4 tahun membangun produk digital dari tahap riset hingga peluncuran. Fokus utama saya berada pada arsitektur frontend modern menggunakan React dan TypeScript, integrasi backend berbasis PostgreSQL/Supabase, serta antarmuka yang rapi dan aksesibel.',
  'halo@nadiakusuma.id',
  '+62 812-3456-7890',
  'Jakarta Selatan, Indonesia',
  '',
  '',
  'https://github.com/username',
  'https://linkedin.com/in/username',
  'https://instagram.com/username'
where not exists (select 1 from public.profile);

insert into public.skills (category, name, level, sort_order)
select * from (values
  ('Frontend', 'React & TypeScript', 92, 1),
  ('Frontend', 'Tailwind CSS & Design System', 90, 2),
  ('Frontend', 'Next.js & Vite', 86, 3),
  ('Backend', 'Node.js & Express', 84, 4),
  ('Backend', 'Supabase & PostgreSQL', 88, 5),
  ('Tools', 'Git, Docker & CI/CD', 82, 6),
  ('Tools', 'Figma & Prototyping', 85, 7),
  ('Soft Skill', 'Komunikasi Lintas Tim & Mentoring', 90, 8)
) as s(category, name, level, sort_order)
where not exists (select 1 from public.skills);

insert into public.experiences (type, title, organization, start_date, end_date, description, sort_order)
select * from (values
  ('kerja', 'Senior Frontend Engineer', 'PT Solusi Awan Nusantara', 'Jan 2023', 'Sekarang', 'Memimpin pengembangan dashboard analitik B2B dengan React dan TypeScript.\nMeningkatkan skor performa Lighthouse menjadi 96 dan menyusun design system internal.', 1),
  ('kerja', 'Full-Stack Web Developer', 'Studio Kreasi Digital', 'Jul 2020', 'Des 2022', 'Membangun aplikasi web kustom dan REST API untuk lebih dari 15 klien korporat dan UMKM.\nMengotomasi alur deployment serta pengujian antarmuka.', 2),
  ('pendidikan', 'S1 Teknik Informatika', 'Institut Teknologi Bandung', 'Agu 2016', 'Jun 2020', 'Lulus dengan predikat Cum Laude (IPK 3.82). Fokus tugas akhir pada optimasi rendering antarmuka web real-time.', 3)
) as e(type, title, organization, start_date, end_date, description, sort_order)
where not exists (select 1 from public.experiences);

insert into public.projects (title, description, image_url, tags, demo_url, repo_url, sort_order, is_featured)
select * from (values
  ('KaryaAnalitik SaaS Dashboard', 'Platform analitik pendapatan dan retensi pelanggan real-time dengan visualisasi data interaktif dan ekspor laporan otomatis.', '', array['React', 'TypeScript', 'Supabase', 'Tailwind'], 'https://demo.contoh-portofolio.id/analitik', 'https://github.com/username/karya-analitik', 1, true),
  ('DompetSaku Mobile Web', 'Aplikasi pencatat anggaran pribadi dan pelacak target tabungan dengan ringkasan arus kas bulanan yang ringan.', '', array['React', 'PWA', 'PostgreSQL'], 'https://demo.contoh-portofolio.id/dompetsaku', 'https://github.com/username/dompetsaku', 2, true),
  ('TokoMinimal Storefront', 'Etalase e-commerce editorial dengan keranjang belanja instan, filter kategori cepat, dan integrasi pembayaran.', '', array['TypeScript', 'Tailwind', 'Node.js'], 'https://demo.contoh-portofolio.id/tokominimal', 'https://github.com/username/tokominimal', 3, false)
) as p(title, description, image_url, tags, demo_url, repo_url, sort_order, is_featured)
where not exists (select 1 from public.projects);
