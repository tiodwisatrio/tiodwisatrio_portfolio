# TioDev Admin

Dashboard admin untuk portfolio TioDev. Aplikasi ini memakai Laravel Go, Inertia, React, dan SQLite untuk pengembangan lokal.

## Menjalankan lokal

Dari root repo:

```powershell
cd D:\Tio\backend
Copy-Item .env.example .env
npm ci
laravel key:generate
```

Isi `ADMIN_NAME`, `ADMIN_EMAIL`, dan `ADMIN_PASSWORD` di file `.env`. File `.env` tidak masuk Git.

```powershell
laravel migrate
laravel db:seed admin
laravel dev
```

Seeder membaca akun dari `.env` dan menyimpan password sebagai hash bcrypt.

Buka `http://127.0.0.1:8000/tio-admin` untuk login. Dashboard ada di `/tio-admin/dashboard` dan hanya bisa dibuka setelah login.

## Akun admin

Seeder `admin` membuat akun dari variabel lingkungan. Seeder aman dijalankan ulang; akun yang sudah ada tidak ditimpa.

Jangan commit `.env` atau menaruh password langsung di source code.

## Pencarian bisnis dengan AI

Menu **Cari Bisnis** mencari data OpenStreetMap melalui Overpass saat admin menekan tombol Cari. Hasil dapat ditinjau sebelum disimpan; analisis dan pesan tidak dikirim otomatis. Hasil bisa tidak lengkap dan website yang tidak tercatat bukan bukti bisnis tidak memilikinya.

Untuk mengaktifkan analisis, atur `COMMANDCODE_API_KEY` di `.env` server dan sesuaikan `COMMANDCODE_MODEL` dengan model yang tersedia pada akun CommandCode. Kunci tidak diperlukan untuk pencarian OpenStreetMap. `OSM_OVERPASS_URL` dapat diatur untuk memakai instance Overpass lain. Aplikasi membatasi frekuensi pencarian dan analisis; layanan publik bisa sibuk atau tidak tersedia.
