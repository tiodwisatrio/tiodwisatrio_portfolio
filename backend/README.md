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

### Pencarian dengan Google Maps Scraper (opsional)

Pencarian ini menggunakan scraper pihak ketiga, bukan Places API. Google membatasi scraping dalam ketentuannya, dan hasil dapat berubah atau gagal jika Google membatasi akses. Pastikan penggunaannya sesuai ketentuan yang berlaku. Aplikasi menjalankan maksimal satu pencarian scraper sekaligus dan menampilkan hingga 10 hasil. Pencarian memakai mode browser, sehingga membutuhkan Chromium/Playwright dan resource server; hasil bisa memerlukan waktu lebih lama daripada API. Telemetri scraper dinonaktifkan. Untuk melengkapi email dan Instagram, scraper juga memeriksa website bisnis yang tersedia. Nonaktifkan **Cari kontak tambahan di website bisnis** untuk melewati pemeriksaan ini. Hasil kontak perlu diverifikasi, dan nomor telepon tidak otomatis dianggap sebagai WhatsApp. Scraper dibatasi 45 detik dengan pencarian kontak tambahan dan 25 detik tanpanya. Atur timeout reverse proxy agar tidak memutus permintaan sebelum batas route 50 detik.

Untuk pemasangan, jalankan sebagai user yang menjalankan service backend (periksa `systemctl show tiodev-backend -p User -p WorkingDirectory` di VPS). Contoh Linux dengan Go dan Git tersedia:

```bash
mkdir -p "$HOME/.local/src" "$HOME/.local/bin"
git clone https://github.com/gosom/google-maps-scraper.git "$HOME/.local/src/tiodev-maps-scraper"
cd "$HOME/.local/src/tiodev-maps-scraper"
git checkout 6432a0ebf65fbc2a8cd56fb952b68e0514a6c78b
go build -o "$HOME/.local/bin/tiodev-google-maps-scraper" .
DISABLE_TELEMETRY=1 PLAYWRIGHT_INSTALL_ONLY=1 "$HOME/.local/bin/tiodev-google-maps-scraper"
```

Build tersebut memerlukan Go 1.27.5 atau toolchain otomatis yang sesuai. Linux mungkin memerlukan library sistem tambahan untuk browser; ikuti petunjuk [instalasi upstream](https://github.com/gosom/google-maps-scraper#download-a-binary). Browser harus dipasang di home/cache yang bisa dibaca oleh user service. Jika menggunakan `PLAYWRIGHT_BROWSERS_PATH`, gunakan path yang sama saat instalasi dan pada environment service.

Di `backend/.env`, isi path absolut binary yang dapat dieksekusi oleh user service:

```env
GOOGLE_MAPS_SCRAPER_PATH=/home/ubuntu/.local/bin/tiodev-google-maps-scraper
```

Sesuaikan `/home/ubuntu` dengan user service, lalu restart backend. Ketika path ini diisi, scraper dipilih lebih dulu dibanding Google Places API dan OpenStreetMap. Kosongkan path untuk kembali ke sumber sebelumnya. Konfigurasi scraper dan browser di VPS perlu dilakukan terpisah; workflow deploy hanya membangun aplikasi dan tidak memasang scraper.
