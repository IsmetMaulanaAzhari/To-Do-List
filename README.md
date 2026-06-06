# Tugasku — To Do List App

Stack: React + Vite + Supabase + Vercel (semua GRATIS)

---

## 🚀 Cara Setup (Step by Step)

### 1. Setup Supabase (Database & Auth) — GRATIS

1. Buka https://supabase.com → klik **Start your project** → daftar/login
2. Klik **New Project** → isi nama project, password DB, pilih region **(Southeast Asia)**
3. Tunggu project selesai dibuat (~2 menit)
4. Pergi ke **SQL Editor** (menu kiri) → paste isi file `supabase-schema.sql` → klik **Run**
5. Pergi ke **Project Settings** → **API** → salin:
   - **Project URL** → ini untuk `VITE_SUPABASE_URL`
   - **anon public key** → ini untuk `VITE_SUPABASE_ANON_KEY`
6. Pergi ke **Authentication** → **Providers** → pastikan **Email** sudah enabled
7. (Opsional) Di **Authentication** → **Email Templates** → matikan "Confirm email" untuk dev

### 2. Setup Project Lokal

```bash
# Install dependencies
npm install

# Buat file .env (salin dari .env.example)
cp .env.example .env
```

Isi file `.env` dengan nilai dari Supabase tadi:
```
VITE_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
```

```bash
# Jalankan di lokal
npm run dev
```

Buka http://localhost:5173

### 3. Deploy ke Vercel — GRATIS

1. Push project ke GitHub (buat repo baru di github.com)
2. Buka https://vercel.com → login dengan GitHub
3. Klik **Add New Project** → pilih repo kamu → klik **Import**
4. Di bagian **Environment Variables**, tambahkan:
   - `VITE_SUPABASE_URL` = URL Supabase kamu
   - `VITE_SUPABASE_ANON_KEY` = Anon key Supabase kamu
5. Klik **Deploy** → tunggu ~1 menit
6. Website kamu langsung live di `https://nama-project.vercel.app` ✅

---

## Fitur

- ✅ Login & Register dengan email/password
- ✅ Tambah, edit (double click), hapus tugas
- ✅ Kategori: Umum, Kerja, Pribadi, Belanja
- ✅ Filter berdasarkan kategori & status (aktif/selesai)
- ✅ Progress bar selesai
- ✅ Data tersimpan per user di cloud (Supabase)
- ✅ Responsive (mobile + desktop)

---

## Struktur File

```
src/
├── components/
│   ├── Auth.jsx       # Halaman login/register
│   └── TodoItem.jsx   # Komponen satu item tugas
├── hooks/
│   └── useTodos.js    # Logika CRUD ke Supabase
├── lib/
│   └── supabase.js    # Koneksi Supabase client
├── App.jsx            # Komponen utama
├── main.jsx           # Entry point React
└── index.css          # Semua styling
```
