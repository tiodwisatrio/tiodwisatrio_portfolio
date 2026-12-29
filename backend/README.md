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

Menu **Cari Bisnis** memakai OpenStreetMap melalui Overpass secara default, tanpa API key. Isi kata kunci bebas dan satu nama wilayah administratif, misalnya `katering` dan `Kota Bandung`. Hasil mengikuti kelengkapan data OpenStreetMap, dan server publik bisa sesekali sibuk. `OSM_OVERPASS_URL` dapat diisi untuk memakai instance lain.

**Buka Google Maps** membuka pencarian di tab baru tanpa API key atau billing. Isi formulir prospek dengan data yang kamu verifikasi dari sumber independen, seperti website resmi atau konfirmasi bisnis. Jika ingin mengganti sumber hasil di aplikasi ke [Places API (New)](https://developers.google.com/maps/documentation/places/web-service/text-search), isi `GOOGLE_MAPS_API_KEY` dengan kunci yang dibatasi ke Places API (New) pada proyek dengan billing aktif. Hasil Google tampil sementara, dan admin dapat menyimpan Place ID sebagai bagian dari tautan referensi. [Kebijakan Google Maps](https://developers.google.com/maps/documentation/places/web-service/policies)

Untuk AI, isi `COMMANDCODE_API_KEY` dan pilih `COMMANDCODE_MODEL` yang mendukung Chat Completions pada akun CommandCode. AI menggunakan data prospek yang diisi admin, status website, kanal pendekatan, dan konteks kebutuhan untuk membuat analisis, saran peluang, langkah berikutnya, serta draf yang bisa disunting. Admin meninjau draf sebelum menyimpannya atau menggunakannya. Mulai ulang proses server setelah mengubah konfigurasi.

### Konfigurasi AI di production

Workflow `.github/workflows/deploy-backend.yml` mengisi file `backend/.env` di VPS saat deploy jika secret repository `COMMANDCODE_API_KEY` tersedia. Tambahkan API key melalui **GitHub repository Settings → Secrets and variables → Actions → New repository secret**. Opsional, atur repository variable `COMMANDCODE_MODEL`; default-nya `deepseek/deepseek-v4-flash`. Workflow menjaga file `.env` hanya dapat dibaca pemiliknya, lalu restart service backend setelah update.
