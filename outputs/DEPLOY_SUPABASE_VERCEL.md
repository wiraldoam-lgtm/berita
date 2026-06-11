# Panduan Supabase, GitHub, dan Vercel

## 1. Setup Supabase

1. Buat project baru di Supabase.
2. Buka SQL Editor.
3. Jalankan isi file `supabase_schema.sql`.
4. Buka Authentication > Providers > Email, lalu aktifkan Email provider.
5. Buat user pertama lewat Authentication > Users.
6. Setelah user dibuat, buka Table Editor > `profiles`, ubah role user pertama menjadi `admin`.

## 2. Environment lokal

Buat file `.env` dari `.env.example`:

```env
VITE_SUPABASE_URL=https://PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=SUPABASE_ANON_KEY
```

Jalankan:

```bash
npm install
npm run dev
```

## 3. Publish ke GitHub

```bash
git init
git add .
git commit -m "Initial news portal app"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO_NAME.git
git push -u origin main
```

## 4. Deploy Vercel

1. Import repository GitHub di Vercel.
2. Framework preset: Vite.
3. Build command: `npm run build`.
4. Output directory: `dist`.
5. Tambahkan Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
6. Deploy.

## 5. Catatan role

Role aplikasi disimpan di tabel `profiles`:

- `admin`: akses dashboard admin penuh.
- `wartawan`: akses dashboard wartawan dan berita miliknya.
- `pembaca`: akses publik dan akun pembaca.

Untuk produksi, jangan pernah memasukkan service role key ke frontend atau Vercel client app. Cukup gunakan anon key.
