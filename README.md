# NADFLIX – Discover Stories. Explore Beyond.

React + Vite + Tailwind (client), Express + MongoDB Atlas + JWT (server),
data film dari TMDB.

## Alur aplikasi

1. Halaman awal adalah **Login** (`/`) dengan sambutan dan logo NADFLIX.
2. Setelah login / daftar, pengguna masuk ke **Beranda** (`/home`).
3. Beranda, Katalog, Detail Film, dan Admin hanya bisa dibuka setelah login.
   Tanpa login, semua alamat tersebut dialihkan kembali ke halaman Login.
4. Menu **Admin** hanya tampil untuk akun admin.

## Fitur

- Katalog film dengan filter genre, negara, rating, platform streaming, dan negara tayang.
- **Di mana menonton:** penyedia streaming per negara (data TMDB/JustWatch),
  tombol *Tonton* (halaman ketersediaan film) dan *Situs resmi* (beranda platform).
- **Dua bahasa (Indonesia/Inggris):** teks antarmuka, genre, negara, serta
  judul/sinopsis film. Pilihan bahasa dan tema tersimpan.
- **Halaman admin (CRUD film):** tabel, pencarian, tambah, ubah, hapus (dengan konfirmasi).
  Film hasil impor TMDB yang diubah menjadi `source: manual` sehingga tidak ditimpa seed.
- Dark Mode dan Light Mode, favicon NADFLIX.

## Setup (Windows 11 + VS Code)

1. `cd server`, lalu `npm install` dan `copy .env.example .env`.
   Isi `MONGO_URI`, `JWT_SECRET`, `TMDB_API_KEY`, `ADMIN_EMAIL`.
2. `npm run seed:movies` (opsi: `npm run seed:movies -- --limit=100`).
   Aman diulang; film `source: manual` tidak ditimpa.
3. `npm run dev` (API di http://localhost:5000).
4. Terminal lain: `cd client`, lalu `npm install` dan `npm run dev`
   (buka http://localhost:5173).
5. Daftar dengan email yang sama dengan `ADMIN_EMAIL` untuk menjadi admin.

## Struktur folder

```
nadflix/
├── client/
│   ├── public/                favicon, logo
│   └── src/
│       ├── components/        Navbar, MovieCard, MovieGrid, WatchProviders, RequireAuth
│       │   └── admin/         MovieFormModal, ConfirmDialog
│       ├── context/           AppContext (tema, bahasa, login)
│       ├── i18n/              translations.js
│       ├── pages/             Login, Home, Catalog, MovieDetail, Admin
│       ├── services/          api.js
│       ├── styles/            index.css
│       ├── utils/             movieForm.js
│       ├── App.jsx, constants.js, main.jsx
└── server/
    ├── config/                env.js, db.js
    ├── middleware/            auth.js
    ├── models/                User.js, Movie.js
    ├── routes/                auth.js, movies.js
    ├── scripts/               seedMovies.js
    ├── services/              tmdb.js
    ├── utils/                 asyncHandler.js
    └── app.js, server.js
```

## API

- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/movies?q=&genre=&country=KR&minRating=&platform=Netflix&region=ID&source=&sort=&page=&limit=`
- `GET /api/movies/meta/filters`, `GET /api/movies/meta/providers?region=ID`
- `GET /api/movies/:id`
- `POST|PUT|DELETE /api/movies` (admin)

Catatan: pembatasan login pada halaman dilakukan di sisi antarmuka. Endpoint
baca (`GET /api/movies`) tetap publik.

## Belum dibuat

Cloudinary (poster admin memakai URL gambar), series, orang, rekomendasi,
review, watchlist/favorit, statistik dasbor admin.
Kode belum dijalankan/diuji di sandbox; laporkan error yang muncul.

Atribusi: This product uses the TMDB API but is not endorsed or certified by TMDB.
Watch provider data by JustWatch via TMDB.
