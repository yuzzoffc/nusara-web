# NUSARA Web

Website publik NUSARA. Repository ini terpisah dari backend API.

## Stack
- EJS untuk template dan partial.
- Node.js untuk proses build.
- CSS dan JavaScript vanilla untuk antarmuka.
- Vercel untuk hosting static output.

## Struktur
```text
.
├── src/
│   ├── data/pages.js
│   └── views/
│       ├── layouts/main.ejs
│       ├── partials/
│       └── pages/
├── public/assets/
├── scripts/
├── dist/                 # hasil build, dibuat otomatis
├── package.json
└── vercel.json
```

## Pengembangan lokal
Gunakan Node.js 20 atau lebih baru.

```bash
npm install
npm run build
npm run check
```

Hasil website berada di folder `dist/`. Untuk preview lokal, jalankan server static dari folder tersebut.

## Deployment Vercel
Vercel menjalankan `npm run build` dan mempublikasikan folder `dist`. EJS dirender saat build, sehingga hosting tetap berupa static site dan tidak membutuhkan server Node.js yang terus berjalan.

## Catatan rilis
APK belum tersedia. Tombol unduh tetap nonaktif sampai file APK resmi dan checksum final tersedia. Halaman privasi dan ketentuan masih draf pra-rilis.
