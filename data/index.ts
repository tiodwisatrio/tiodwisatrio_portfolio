export const navItems = [
  { name: "Home", link: "/home" },
  { name: "About", link: "/about" },
  { name: "Projects", link: "/projects" },
  { name: "Services", link: "/services" },
  { name: "Contact", link: "/contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.webp",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.webp",
    spareImg: "/b4.svg",
  },

  {
    id: 5,
    title: "Currently developing a product designed to solve users' problems.",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.webp",
    spareImg: "/grid.webp",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    type: 0,
    title: "Stiego - Toko Online",
    des: "Toko online dengan katalog produk dan pemesanan yang mudah digunakan.",
    img: "/p1_final.webp",
    iconLists: [
      "/php.webp",
      "/laravel.svg",
      "/tail.svg",
      "/mysql.webp",
      "/livewire.webp",
    ],
    link: "https://stiego.co.id",
    slug: "stiego-fashion-store",
    category: "E-commerce",
    year: "2025",
    fullDescription:
      "Stiego adalah toko mode multibrand yang menjual pakaian pria dan wanita, aksesori, seragam sekolah, serta produk mereknya sendiri. Situs ini menyediakan katalog yang dapat dijelajahi berdasarkan kategori.",
    features: [
      "Katalog pakaian pria, wanita, dan aksesori",
      "Produk merek Stiego dan berbagai merek lainnya",
      "Keranjang belanja dan pemesanan melalui WhatsApp",
      "Pendaftaran dan masuk akun",
      "Penelusuran dan penyaringan berdasarkan kategori",
      "Tampilan responsif di berbagai perangkat",
    ],
    technologies: [
      { name: "PHP", icon: "/php.webp" },
      { name: "Laravel", icon: "/laravel.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "MySQL", icon: "/mysql.webp" },
      { name: "Livewire", icon: "/livewire.webp" },
    ],
    challenges:
      "Menata katalog dengan banyak kategori dan merek tanpa membuat pencarian produk dan pemesanan terasa rumit.",
    solution:
      "Menggunakan cache bawaan Laravel dan mengoptimalkan kueri basis data. Livewire digunakan untuk penyaringan dinamis dan alur pemesanan melalui WhatsApp tanpa memuat ulang halaman.",
  },
  {
    id: 2,
    type: 0,
    title: "Sektor 21 - Sangrai Kopi",
    des: "Situs profil bisnis sangrai kopi yang menampilkan cerita, produk, dan budaya kopinya.",
    img: "/p_sektor.webp",
    iconLists: [
      "/php.webp",
      "/laravel.svg",
      "/tail.svg",
      "/mysql.webp",
      "/livewire.webp",
    ],
    link: "https://companyprojectsector21.com",
    slug: "sektor21-roastery-coffee",
    category: "Profil Bisnis",
    year: "2026",
    fullDescription:
      "Sektor 21 Roastery menyediakan biji kopi Arabika dari berbagai daerah di Indonesia untuk konsumen, kafe, dan restoran. Situs ini menyatukan katalog produk, penawaran untuk bisnis, minuman siap saji, dan galeri komunitas kreatif.",
    features: [
      "Katalog biji kopi beserta harga",
      "Penawaran pasokan untuk kafe dan restoran",
      "Menu minuman siap saji, termasuk cold brew dan kopi susu",
      "Galeri karya komunitas kreatif",
      "Halaman masuk pengguna dan informasi bank mitra",
      "Tampilan responsif di berbagai perangkat",
    ],
    technologies: [
      { name: "PHP", icon: "/php.webp" },
      { name: "Laravel", icon: "/laravel.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "MySQL", icon: "/mysql.webp" },
      { name: "Livewire", icon: "/livewire.webp" },
    ],
    challenges:
      "Menghadirkan identitas hangat dan karakter perajin kopi ke dalam situs yang kaya visual dan tetap cepat.",
    solution:
      "Menggunakan Tailwind CSS untuk tata letak, tipografi, dan warna bernuansa bumi. Livewire menangani interaksi dinamis, sementara Laravel mengelola konten dan formulir kontak.",
  },
  {
    id: 3,
    type: 0,
    title: "Youtravel - Pemesanan Perjalanan",
    des: "Situs perjalanan dengan pilihan paket wisata dan petualangan terjangkau di Indonesia.",
    img: "/p9_final.webp",
    iconLists: [
      "/php.webp",
      "/laravel.svg",
      "/tail.svg",
      "/mysql.webp",
      "/livewire.webp",
    ],
    link: "https://youtravel.tiodev.id",
    slug: "youtravel-tour-booking",
    category: "Perjalanan dan Wisata",
    year: "2026",
    fullDescription:
      "Youtravel menawarkan perjalanan terjangkau ke berbagai destinasi Indonesia seperti Lombok, Bali, dan Raja Ampat. Situs ini menggabungkan katalog destinasi, pemesanan online, profil pemandu, dan layanan pelanggan.",
    features: [
      "Katalog destinasi dengan rincian paket dan harga",
      "Pemesanan online melalui transfer bank, dompet digital, atau kartu",
      "Pemesanan kelompok dengan harga khusus",
      "Profil dan keahlian pemandu wisata",
      "Informasi pemesanan, perubahan jadwal, dan pembayaran",
      "Testimoni serta saluran layanan pelanggan 24 jam",
    ],
    technologies: [
      { name: "PHP", icon: "/php.webp" },
      { name: "Laravel", icon: "/laravel.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "MySQL", icon: "/mysql.webp" },
      { name: "Livewire", icon: "/livewire.webp" },
    ],
    challenges:
      "Menyajikan beragam paket dan pilihan harga dengan jelas, sekaligus memudahkan pengguna yang belum terbiasa memesan perjalanan secara online.",
    solution:
      "Menyusun katalog dengan Laravel dan Livewire untuk penyaringan tanpa memuat ulang halaman, serta merancang alur dari pencarian hingga konfirmasi pemesanan.",
  },
  {
    id: 5,
    type: 0,
    title: "Smoothic - Klinik Kecantikan",
    des: "Situs klinik kecantikan dengan informasi perawatan, toko produk, dan pemesanan online.",
    img: "/p10_final.webp",
    iconLists: [
      "/php.webp",
      "/laravel.svg",
      "/tail.svg",
      "/mysql.webp",
      "/livewire.webp",
    ],
    link: "https://smoothic.tiodev.id",
    slug: "smoothic-aesthetic-clinic",
    category: "Kesehatan dan Kecantikan",
    year: "2026",
    fullDescription:
      "Smoothic adalah situs klinik kecantikan bergaya Korea yang menawarkan perawatan kulit dan produk pilihan. Pengunjung dapat melihat layanan, profil dokter, serta melakukan pemesanan dan pembelian produk.",
    features: [
      "Katalog perawatan wajah, jerawat, antipenuaan, dan hidrasi",
      "Toko produk perawatan kulit dengan harga dan keranjang",
      "Profil dokter bersertifikasi beserta spesialisasi",
      "Tampilan testimoni pasien",
      "Pemesanan online dan kontak melalui telepon, email, atau WhatsApp",
      "Tampilan responsif di berbagai perangkat",
    ],
    technologies: [
      { name: "PHP", icon: "/php.webp" },
      { name: "Laravel", icon: "/laravel.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "MySQL", icon: "/mysql.webp" },
      { name: "Livewire", icon: "/livewire.webp" },
    ],
    challenges:
      "Menjaga kesan profesional dan premium sambil memenuhi kebutuhan toko online dan pemesanan layanan.",
    solution:
      "Menggunakan Tailwind CSS untuk tampilan, Livewire untuk interaksi keranjang dan pemesanan, serta Laravel untuk mengelola data pesanan dan janji temu.",
  },
  {
    id: 6,
    type: 0,
    title: "JT Rental - Sewa Kendaraan",
    des: "Situs penyewaan kendaraan yang memudahkan pelanggan melihat pilihan dan memesan perjalanan.",
    img: "/p_jogjatrip.webp",
    iconLists: [
      "/php.webp",
      "/laravel.svg",
      "/tail.svg",
      "/mysql.webp",
      "/livewire.webp",
    ],
    link: "https://jogjatriprental.web.id",
    slug: "jtrental-vehicle-rental",
    category: "Penyewaan",
    year: "2025",
    fullDescription:
      "Jogja Trip (JT Rental) adalah layanan sewa kendaraan di Yogyakarta dengan lebih dari 50 motor dan mobil. Pelanggan dapat melihat tarif harian serta memesan kendaraan lepas kunci, perjalanan dengan pengemudi, atau paket wisata.",
    features: [
      "Katalog motor dan mobil dengan tarif harian",
      "Pilihan sewa harian, dengan pengemudi, lepas kunci, dan paket wisata",
      "Pemesanan online dengan uang muka 30%",
      "Lebih dari 50 unit kendaraan terawat",
      "Layanan pelanggan 24 jam",
      "Tampilan responsif di berbagai perangkat",
    ],
    technologies: [
      { name: "PHP", icon: "/php.webp" },
      { name: "Laravel", icon: "/laravel.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "MySQL", icon: "/mysql.webp" },
      { name: "Livewire", icon: "/livewire.webp" },
    ],
    challenges:
      "Membangun sistem pemesanan yang mampu menangani banyak pengunjung dengan waktu muat cepat dan transaksi yang aman.",
    solution:
      "Menggunakan cache Laravel, mengoptimalkan kueri basis data, dan memakai Livewire untuk interaksi tanpa memuat ulang halaman.",
  },
  {
    id: 4,
    type: 0,
    title: "Elysian - Pemesanan Hotel",
    des: "Platform yang memudahkan tamu mencari dan memesan kamar hotel.",
    img: "/p2_final.webp",
    iconLists: [
      "/next.svg",
      "/tail.svg",
      "/ts.svg",
      "/postgree.webp",
      "/prisma.svg",
    ],
    link: "https://elysianhotel.vercel.app",
    slug: "elysian-hotel-booking",
    category: "Pemesanan",
    year: "2024",
    fullDescription:
      "Elysian membantu hotel dan tamu mengelola reservasi melalui informasi ketersediaan kamar, pembayaran, dan alur pemesanan yang mudah digunakan.",
    features: [
      "Pengecekan ketersediaan kamar secara langsung",
      "Pencarian berdasarkan lokasi, harga, dan fasilitas",
      "Pemesanan dan pembayaran yang aman",
      "Akun pengguna dan pengelolaan profil",
      "Riwayat dan pengelolaan pemesanan",
      "Dasbor admin untuk pengelolaan hotel",
    ],
    technologies: [
      { name: "Next.js", icon: "/next.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "TypeScript", icon: "/ts.svg" },
      { name: "PostgreSQL", icon: "/postgree.webp" },
      { name: "Prisma", icon: "/prisma.svg" },
    ],
    challenges:
      "Menjaga ketersediaan kamar tetap akurat dan mencegah pemesanan ganda tanpa mengurangi kecepatan situs.",
    solution:
      "Menggunakan transaksi basis data Prisma dan Next.js ISR, dengan validasi langsung serta penguncian reservasi.",
  },
//   {
//     id: 7,
//     type: 1,
//     title: "Soraview - Aplikasi Smart TV",
//     des: "Aplikasi Smart TV untuk layanan dan hiburan tamu hotel.",
//     img: "/p3_final.webp",
//     iconLists: [
//       "/php.webp",
//       "/bootstrap.webp",
//       "/mysql.webp",
//       "/livewire.webp",
//       "/laravel.svg",
//     ],
//     link: "https://soraview.id",
//     slug: "soraview-smart-tv",
//     category: "Hiburan",
//     year: "2023",
//     fullDescription:
//       "Soraview mengubah televisi kamar hotel menjadi pusat layanan dan hiburan. Tamu dapat memesan makanan, melihat informasi hotel, dan menonton konten, sementara staf mengelola WiFi, perangkat, dan harga melalui dasbor.",
//     features: [
//       "Pemesanan makanan dan minuman melalui TV",
//       "Tampilan nama tamu secara otomatis",
//       "Integrasi Netflix dan YouTube",
//       "Akses WiFi melalui kode QR",
//       "Panduan hotel, fasilitas, acara, dan promosi",
//       "Dasbor pengelolaan dengan harga dinamis untuk staf hotel",
//     ],
//     technologies: [
//       { name: "PHP", icon: "/php.webp" },
//       { name: "Bootstrap", icon: "/bootstrap.webp" },
//       { name: "MySQL", icon: "/mysql.webp" },
//       { name: "Livewire", icon: "/livewire.webp" },
//       { name: "Laravel", icon: "/laravel.svg" },
//     ],
//     challenges:
//       "Membuat antarmuka yang nyaman digunakan di berbagai platform dan ukuran layar Smart TV.",
//     solution:
//       "Merancang tampilan responsif untuk layar TV dengan navigasi remote dan arsitektur yang mendukung berbagai platform.",
//   },
//   {
//     id: 8,
//     type: 1,
//     title: "SN Cargo - Layanan Logistik",
//     des: "Situs jasa pengiriman kargo domestik dan internasional dengan pelacakan online.",
//     img: "/p4_final.webp",
//     iconLists: [
//       "/php.webp",
//       "/bootstrap.webp",
//       "/mysql.webp",
//       "/livewire.webp",
//       "/laravel.svg",
//     ],
//     link: "https://suryagita.com",
//     slug: "sn-cargo-logistics",
//     category: "Logistik",
//     year: "2023",
//     fullDescription:
//       "Situs SN Cargo (PT Suryagita Nusaraya) menampilkan layanan pengiriman domestik dan internasional, logistik proyek, pengurusan bea cukai, dan pengiriman dari pintu ke pintu. Pelanggan juga dapat melacak kargo serta melihat jaringan lebih dari 35 cabang dan mitra maskapai.",
//     features: [
//       "Layanan pengiriman kargo domestik dan internasional",
//       "Logistik proyek dan kargo khusus",
//       "Informasi layanan pengurusan bea cukai",
//       "Pengiriman dari pintu ke pintu",
//       "Portal pelacakan kargo online",
//       "Informasi jaringan cabang dan mitra maskapai",
//     ],
//     technologies: [
//       { name: "PHP", icon: "/php.webp" },
//       { name: "Bootstrap", icon: "/bootstrap.webp" },
//       { name: "MySQL", icon: "/mysql.webp" },
//       { name: "Livewire", icon: "/livewire.webp" },
//       { name: "Laravel", icon: "/laravel.svg" },
//     ],
//     challenges:
//       "Mengelola alur logistik yang kompleks dan menjaga ketepatan pelacakan di berbagai titik pengiriman.",
//     solution:
//       "Menggunakan arsitektur berbasis peristiwa untuk pembaruan langsung serta antrean dan tugas terjadwal Laravel untuk otomatisasi alur kerja.",
//   },
//   {
//     id: 9,
//     type: 1,
//     title: "PPID - Poltekkes Kemenkes Surakarta",
//     des: "Portal informasi publik untuk memudahkan akses dan penyampaian permohonan informasi.",
//     img: "/p7_final.webp",
//     iconLists: [
//       "/php.webp",
//       "/bootstrap.webp",
//       "/mysql.webp",
//       "/livewire.webp",
//       "/laravel.svg",
//     ],
//     link: "https://ppid.poltekkes-solo.ac.id",
//     slug: "ppid-poltekkes-surakarta",
//     category: "Informasi Publik",
//     year: "2023",
//     fullDescription:
//       "Portal PPID Poltekkes Kemenkes Surakarta mendukung keterbukaan informasi publik. Situs ini mengelompokkan informasi, menyediakan formulir permohonan dan pengaduan, serta menghubungkan pengunjung ke layanan WhatsApp di berbagai jurusan dan kampus.",
//     features: [
//       "Informasi publik berkala, serta-merta, dan berdasarkan permintaan",
//       "Formulir permohonan informasi, keberatan, dan pengaduan",
//       "Profil institusi, prosedur, dan berita",
//       "Layanan WhatsApp di sembilan jurusan",
//       "Informasi untuk tiga lokasi kampus",
//       "Tampilan responsif sesuai standar keterbukaan informasi",
//     ],
//     technologies: [
//       { name: "PHP", icon: "/php.webp" },
//       { name: "Bootstrap", icon: "/bootstrap.webp" },
//       { name: "MySQL", icon: "/mysql.webp" },
//       { name: "Livewire", icon: "/livewire.webp" },
//       { name: "Laravel", icon: "/laravel.svg" },
//     ],
//     challenges:
//       "Menangani permohonan informasi secara efisien sambil menjaga keamanan data dan privasi pengguna.",
//     solution:
//       "Membangun pengelolaan permohonan dengan alur otomatis dan menggunakan fitur keamanan Laravel untuk melindungi informasi sensitif.",
//   },
//   {
//     id: 10,
//     type: 1,
//     title: "Inti Mulia Cahaya - Profil Perusahaan Ekspor Hasil Laut",
//     des: "Situs profil perusahaan ekspor hasil laut yang menampilkan produk, fasilitas, dan jangkauan pasar.",
//     img: "/p_inti.webp",
//     iconLists: ["/php.webp", "/laravel.svg", "/tail.svg", "/mysql.webp"],
//     link: "https://intimuliacahaya.co.id",
//     slug: "inti-mulia-cahaya-seafood-export",
//     category: "Profil Bisnis",
//     year: "2025",
//     fullDescription:
//       "PT Inti Mulia Cahaya memasok hasil laut segar dan hidup ke pasar internasional. Situs ini memperkenalkan produk, jaringan cabang, dan kegiatan ekspor perusahaan kepada calon importir.",
//     features: [
//       "Produk meliputi lobster hidup, kerapu, kepiting bakau, kerang darah, serta ikan segar",
//       "Profil sepuluh cabang di Indonesia timur",
//       "Informasi fasilitas penyimpanan dingin, pengolahan, dan sertifikasi HACCP",
//       "Informasi ekspor ke lebih dari tujuh negara, termasuk Tiongkok dan Taiwan",
//       "Kontak untuk pertanyaan dari importir internasional",
//       "Tampilan responsif di desktop dan perangkat seluler",
//     ],
//     technologies: [
//       { name: "PHP", icon: "/php.webp" },
//       { name: "Laravel", icon: "/laravel.svg" },
//       { name: "Tailwind CSS", icon: "/tail.svg" },
//       { name: "MySQL", icon: "/mysql.webp" },
//     ],
//     challenges:
//       "Menyajikan ragam produk dan kredensial ekspor agar calon pembeli bisnis internasional dapat mengenal dan mempercayai perusahaan.",
//     solution:
//       "Menyusun profil perusahaan dengan Laravel dan Tailwind CSS, termasuk bagian produk, sertifikasi, dan jaringan cabang.",
//   },
  {
    id: 11,
    title: "MebelShop - Toko Furnitur Online",
    des: "Toko furnitur online dengan katalog produk berdasarkan kategori.",
    img: "/p5_final.webp",
    iconLists: ["/ts.svg", "/next.svg", "/tail.svg", "/git.svg"],
    link: "https://my-mebelshop.netlify.app/",
    slug: "mebelshop-furniture",
    category: "E-commerce",
    year: "2024",
    fullDescription:
      "MebelShop menyediakan katalog furnitur yang dikelompokkan menjadi kursi, tempat tidur, lemari, dan lampu. Situs ini juga menampilkan harga diskon, testimoni pelanggan, dan pendaftaran email untuk penawaran.",
    features: [
      "Katalog kursi, tempat tidur, lemari, dan lampu",
      "Tampilan harga awal dan harga diskon",
      "Bagian testimoni pelanggan",
      "Pendaftaran email untuk informasi penawaran",
      "Galeri produk responsif dengan rincian harga",
      "Tampilan belanja berbasis Next.js",
    ],
    technologies: [
      { name: "TypeScript", icon: "/ts.svg" },
      { name: "Next.js", icon: "/next.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "Git", icon: "/git.svg" },
    ],
    challenges:
      "Menampilkan gambar furnitur berukuran besar dengan cepat dan tetap nyaman dijelajahi.",
    solution:
      "Menggunakan optimasi gambar Next.js, pemuatan bertahap, format WebP, dan gambar responsif untuk berbagai ukuran layar.",
  },
  {
    id: 12,
    title: "HooBank - Halaman Pemasaran Fintech",
    des: "Halaman pemasaran produk fintech yang menampilkan fitur, manfaat, dan testimoni.",
    img: "/p6_final.webp",
    iconLists: ["/ts.svg", "/next.svg", "/tail.svg", "/git.svg"],
    link: "https://tds-modern-bank.netlify.app/",
    slug: "hoobank-financial-services",
    category: "Keuangan",
    year: "2024",
    fullDescription:
      "HooBank adalah halaman pemasaran produk kartu kredit fintech yang dirancang untuk menjelaskan manfaat produk dan mendorong pendaftaran. Halaman ini memuat statistik penggunaan, fitur, testimoni, dan logo klien.",
    features: [
      "Bagian pembuka dengan manfaat utama dan ajakan bertindak",
      "Statistik pengguna aktif, perusahaan, dan volume transaksi",
      "Informasi manfaat hadiah, keamanan, dan transfer saldo",
      "Bagian tagihan dan pilihan kartu",
      "Testimoni dan logo klien seperti Airbnb, Binance, Coinbase, dan Dropbox",
      "Tautan unduhan aplikasi dan navigasi footer responsif",
    ],
    technologies: [
      { name: "TypeScript", icon: "/ts.svg" },
      { name: "Next.js", icon: "/next.svg" },
      { name: "Tailwind CSS", icon: "/tail.svg" },
      { name: "Git", icon: "/git.svg" },
    ],
    challenges:
      "Menjelaskan manfaat produk fintech dalam satu halaman yang menarik, jelas, dan cepat diakses.",
    solution:
      "Membangun halaman dengan komponen React dan Tailwind CSS yang dapat digunakan kembali, serta menyusun hierarki visual dan testimoni untuk mengarahkan pengunjung.",
  },
  // {
  //   id: 7,
  //   title: "BKD Jateng - Employee Management System",
  //   des: "An employee management system designed to streamline HR operations and enhance organizational efficiency.",
  //   img: "/p8_final.webp",
  //   iconLists: [
  //     "/php.webp",
  //     "/bootstrap.webp",
  //     "/mysql.webp",
  //     "/livewire.webp",
  //     "/laravel.svg",
  //   ],
  //   link: "https://bkd.jatengprov.go.id",
  //   slug: "bkd-jateng-employee-management",
  //   category: "HR Management",
  //   year: "2023",
  //   fullDescription:
  //     "The BKD Jateng Employee Management System is a comprehensive platform designed to streamline HR operations and enhance organizational efficiency. The system provides tools for employee data management, attendance tracking, and performance evaluation.",
  //   features: [
  //     "Employee database with detailed profiles",
  //     "Attendance tracking and leave management",
  //     "Performance evaluation and feedback system",
  //     "Role-based access control for HR staff",
  //     "Automated report generation for HR metrics",
  //     "Integration with payroll and benefits systems",
  //   ],
  //   technologies: [
  //     { name: "PHP", icon: "/php.webp" },
  //     { name: "Bootstrap", icon: "/bootstrap.webp" },
  //     { name: "MySQL", icon: "/mysql.webp" },
  //     { name: "Livewire", icon: "/livewire.webp" },
  //     { name: "Laravel", icon: "/laravel.svg" },
  //   ],
  //   challenges:
  //     "Managing sensitive employee data securely while providing an efficient and user-friendly interface for HR staff.",
  //   solution:
  //     "Implemented robust security measures including encryption and access controls. Designed an intuitive interface that simplifies complex HR tasks and improves overall efficiency.",
  // },
];

export const testimonials = [
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project..",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project.",
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Pembuatan Website",
    desc: "Website untuk memperkenalkan bisnis, menjual produk, atau membantu pelanggan melakukan pemesanan.",
    className: "md:col-span-2",
    thumbnail: "/service-palette-1.webp",
  },
  {
    id: 2,
    title: "Optimasi SEO",
    desc: "Optimasi konten, struktur, dan performa website agar lebih mudah ditemukan melalui mesin pencari.",
    className: "md:col-span-2",
    thumbnail: "/service-palette-2.webp",
  },
  {
    id: 3,
    title: "Desain UI/UX",
    desc: "Tampilan yang rapi dan alur yang mudah dipahami agar pelanggan nyaman menggunakan website Anda.",
    className: "md:col-span-2",
    thumbnail: "/service-palette-3.webp",
  },
  {
    id: 4,
    title: "Konsultasi Digital",
    desc: "Diskusikan kebutuhan, pilihan solusi, dan langkah pengembangan yang sesuai dengan tujuan bisnis Anda.",
    className: "md:col-span-2",
    thumbnail: "/service-palette-4.webp",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/tiodwisatrio",
  },
  {
    id: 2,
    name: "Instagram",
    img: "/insta.svg",
    link: "https://www.instagram.com/tiodwisatrio_/",
  },
  {
    id: 3,
    name: "WhatsApp",
    img: "/wa.svg",
    link: "https://wa.me/6288972061745",
  },
  {
    id: 4,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/tio-dwi-satrio-a91153177/",
  },
];
