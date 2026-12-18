# NUSARA Web

Website publik NUSARA. Repository ini terpisah dari backend API.

## Struktur
```text
.
├── index.html
├── assets/
│   ├── css/       # stylesheet utama dan halaman informasi
│   ├── js/        # interaksi navigasi website
│   └── favicon.svg
├── pages/         # changelog, bantuan, privasi, status, ketentuan
├── scripts/       # pemeriksaan struktur dan tautan lokal
└── .github/workflows/
```

## Menjalankan lokal
Website berupa static site. Jalankan server HTTP dari root repository, misalnya:
`python -m http.server 8000`, lalu buka `http://localhost:8000`.

## Pemeriksaan
Jalankan `python scripts/check_site.py` untuk memeriksa file halaman, aset, dan tautan lokal.

## Rilis
APK belum disertakan atau ditautkan sampai file rilis resmi tersedia dan diverifikasi. Halaman privasi dan ketentuan masih berstatus draf pra-rilis.
