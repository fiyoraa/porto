/**
 * PUSAT DATA PORTOFOLIO MUHAMMAD LUTHFI HILMY
 * -------------------------------------------
 * Panduan singkat mengubah isi website tanpa perlu mengutak-atik kode tampilan:
 * 1. Ganti Foto Profil: Timpa file `public/profile.jpg` (atau ubah `profileImage`).
 * 2. Ganti File CV PDF: Timpa file `public/cv-muhammad-luthfi-hilmy.pdf` dengan CV aslimu.
 * 3. Tampilkan IPK: Ubah `showGpa: false` menjadi `showGpa: true` di bagian `about`.
 * 4. Tambah / Edit Proyek: Ubah objek di dalam daftar `projects`.
 */

export const portfolioData = {
  owner: {
    fullName: 'Muhammad Luthfi Hilmy',
    shortBrand: 'M. LUTHFI HILMY // PORTFOLIO',
    initials: 'MLH',
    statusTag: '[IS_MDP · SEMESTER 05]',
    location: 'PALEMBANG, ID',
    roleSubtitle: 'Information Systems Student · Universitas Multi Data Palembang',
    heroIntro:
      'Mahasiswa semester 5 Sistem Informasi di Universitas Multi Data Palembang. Sehari-hari banyak berkutat di perancangan database (SQL & MongoDB), analisis alur sistem, dan pembuatan aplikasi web, sambil menyiapkan diri untuk magang di bidang IT.',
    profileImage: './profile.jpg',
    cvUrl: './cv-muhammad-luthfi-hilmy.pdf',
  },

  about: {
    paragraphs: [
      'Saya kuliah S1 Sistem Informasi di Universitas Multi Data Palembang (MDP). Di jurusan ini saya terbiasa melihat sistem dari dua sisi sekaligus: bagaimana alur kerja di lapangan berjalan, lalu bagaimana data dan aplikasinya disusun supaya mudah dipakai.',
      'Sampai semester 5 ini, mata kuliah yang paling sering saya dalami ada di pemodelan basis data relasional maupun dokumen, pemrograman berorientasi objek, serta pengembangan aplikasi web. Semester ini saya juga sedang mengambil pengembangan aplikasi mobile dan data warehousing.',
    ],
    showGpa: false,
    gpa: '3.63 / 4.00',
    specs: [
      {
        label: 'Education',
        value: 'S1 Information Systems, Universitas Multi Data Palembang (Semester 5)',
      },
      {
        label: 'Core Focus',
        value: 'Database Architecture, System Analysis & Design, Web Development',
      },
      {
        label: 'Currently Exploring',
        value: 'Web Development II, Mobile App Development, Data Warehousing',
      },
      {
        label: 'Open For',
        value: 'IT / Information Systems Internship & Project Collaboration',
      },
    ],
  },

  systemFlow: [
    { id: 'design', code: '01', shortLabel: 'System & UI' },
    { id: 'app', code: '02', shortLabel: 'Web & OOP' },
    { id: 'data', code: '03', shortLabel: 'SQL & MongoDB' },
  ],

  pillars: [
    {
      id: 'design',
      code: '01 //',
      title: 'System & Product Design',
      summary: 'Memetakan proses bisnis, kebutuhan sistem, dan rancangan layar sebelum masuk ke tahap koding.',
      items: [
        { name: 'System Analysis & Design', status: 'core' },
        { name: 'Business Process Management', status: 'core' },
        { name: 'UI/UX Design', status: 'core' },
        { name: 'Software Engineering', status: 'core' },
      ],
    },
    {
      id: 'app',
      code: '02 //',
      title: 'Application Development',
      summary: 'Menulis logika program berbasis objek dan membangun antarmuka web yang rapi.',
      items: [
        { name: 'Web Development', status: 'core' },
        { name: 'Object-Oriented Programming (OOP)', status: 'core' },
        { name: 'Data Structures & Algorithms', status: 'core' },
        { name: 'Mobile App Development', status: 'learning' },
      ],
    },
    {
      id: 'data',
      code: '03 //',
      title: 'Database & Data',
      summary: 'Menyusun skema tabel relasional maupun koleksi dokumen NoSQL untuk kebutuhan aplikasi.',
      items: [
        { name: 'SQL', status: 'core' },
        { name: 'MongoDB', status: 'core' },
        { name: 'Database Modeling', status: 'core' },
        { name: 'Data Warehousing', status: 'learning' },
      ],
    },
  ],

  projects: [
    {
      id: 'coldchain-rx-polyglot-audit',
      code: '01 //',
      title: 'ColdChain Rx: Pemantau Suhu Pengiriman Obat',
      category: 'SQL & MongoDB',
      description:
        'Vaksin dan obat suntik bisa rusak kalau kepanasan di jalan. Di proyek ini aku membagi pencatatan ke dua tempat: jadwal serah-terima gudang dan hitungan denda disimpan di tabel SQL supaya angkanya akurat, sedangkan kiriman suhu dari alat sensor di truk ditampung di MongoDB supaya langsung ketahuan kalau kulkasnya sempat kepanasan.',
      tags: ['SQL', 'MongoDB', 'Database Modeling'],
      image: './projects/coldchain-rx.png',
      internalDemo: 'coldchain',
      highlights: [
        'Melacak berapa menit truk berjalan dari satu pos ke pos lain dan di mana segel boks terbuka',
        'Menghitung otomatis denda ganti rugi kalau obat kepanasan lewat batas waktu aman',
        'Menampung kiriman data sensor suhu dari tipe boks pendingin lama maupun baru sekaligus',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
    {
      id: 'smart-queue-oop-project',
      code: '02 //',
      title: 'AntrePintar: Hitung Otomatis Jam Giliran Layanan',
      category: 'Web Development & OOP',
      description:
        'Orang sering kesal menunggu antrean karena urusan sebentar ikut tertahan di belakang urusan lama. Aplikasi ini membedakan durasi tiap keperluan lalu mengarahkan pendaftar baru ke loket yang paling cepat kosong lengkap dengan perkiraan jam dilayani.',
      tags: ['Web Development', 'Object-Oriented Programming (OOP)'],
      image: './projects/smart-queue.png',
      internalDemo: 'queue',
      highlights: [
        'Memisahkan perkiraan waktu layanan cepat (10 menit), konsultasi (20 menit), dan pemeriksaan lengkap (35 menit)',
        'Mengarahkan pendaftar berikutnya secara otomatis ke loket dengan sisa menit paling sedikit',
        'Menampilkan jam mulai dan selesai tiap orang supaya pengunjung tidak menumpuk di ruang tunggu',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
    {
      id: 'campus-room-booking-spec',
      code: '03 //',
      title: 'PinjamRuang: Pesan Ruangan Kampus Tanpa Bentrok',
      category: 'System Analysis & UI/UX',
      description:
        'Pinjam ruangan kampus pakai formulir kertas sering makan waktu berhari-hari buat cari tanda tangan dan tetap rawan tabrakan jadwal. Proyek ini mengubah alur lama tersebut menjadi tampilan jadwal layar yang langsung mengunci jam kosong.',
      tags: ['System Analysis & Design', 'Business Process Management', 'UI/UX Design'],
      image: './projects/campus-room.png',
      internalDemo: 'campus-room',
      highlights: [
        'Memangkas alur peminjaman ruangan dari 5 tahap surat kertas menjadi 3 langkah langsung di layar',
        'Menampilkan sisa jam kosong tiap ruangan kampus secara jelas sebelum mengajukan pinjaman',
        'Menolak otomatis pemesanan di jam yang sudah terisi dan menyarankan jam kosong terdekat',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
  ],

  contact: {
    heading: 'Kontak',
    description:
      'Bisa dihubungi lewat email, WhatsApp, GitHub, atau Instagram untuk keperluan magang (internship) IT / Sistem Informasi maupun kolaborasi proyek.',
    email: 'fihilmy@hotmail.com',
    whatsappDisplay: '0851-2102-2122',
    whatsappUrl: 'https://wa.me/6285121022122',
    instagramHandle: '@fhlmy_',
    instagramUrl: 'https://instagram.com/fhlmy_',
    githubHandle: 'github.com/fiyoraa',
    githubUrl: 'https://github.com/fiyoraa',
    linkedinUrl: '',
  },
}

export default portfolioData
