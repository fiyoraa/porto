/**
 * PUSAT DATA PORTOFOLIO — MUHAMMAD LUTHFI HILMY
 * ---------------------------------------------
 * Panduan singkat mengubah isi website tanpa perlu mengutak-atik kode tampilan:
 * 1. Ganti Foto Profil: Timpa file `public/profile.jpg` (atau ubah `profileImage`).
 * 2. Tampilkan IPK: Ubah `showGpa: false` menjadi `showGpa: true` di bagian `about`.
 * 3. Tambah / Edit Proyek: Ubah objek di dalam daftar `projects`. Jika `repo`, `demo`,
 *    atau `doc` dikosongkan (`""`), tombolnya otomatis disembunyikan.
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
      id: 'database-architecture-exploration',
      code: '01 //',
      title: 'Relational & Document Database Exploration',
      category: 'Database Coursework',
      description:
        'Tugas proyek mata kuliah Sistem Basis Data dan Basis Data Terapan untuk memodelkan skema transaksi di SQL sekaligus membandingkan fleksibilitas penyimpanannya di MongoDB.',
      tags: ['SQL', 'MongoDB', 'Database Modeling'],
      highlights: [
        'Menyusun relasi antar tabel dan normalisasi skema agar tidak terjadi duplikasi data transaksi',
        'Menulis query agregasi serta menguji struktur koleksi dokumen pada MongoDB',
        'Merapikan aturan validasi dan kunci relasi supaya siap dipakai oleh aplikasi web',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
    {
      id: 'web-application-oop-project',
      code: '02 //',
      title: 'Modular Web Application & OOP Project',
      category: 'Web & OOP Coursework',
      description:
        'Proyek mata kuliah Pengembangan Aplikasi Web dan Pemrograman Berorientasi Objek dengan fokus memisahkan struktur class/data dari tampilan antarmuka.',
      tags: ['Web Development', 'Object-Oriented Programming (OOP)', 'UI/UX Design'],
      highlights: [
        'Memecah logika program ke dalam class dan modul terpisah agar mudah dirawat',
        'Merancang halaman antarmuka yang tetap rapi dibuka di layar laptop maupun ponsel',
        'Menghubungkan alur input pengguna dengan pengolahan data secara terstruktur',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
    {
      id: 'business-process-system-spec',
      code: '03 //',
      title: 'Business Process & System Specification',
      category: 'System Analysis Coursework',
      description:
        'Studi kasus mata kuliah Analisis Sistem Informasi dan Manajemen Proses Bisnis untuk membedah alur operasional yang masih manual lalu merancang spesifikasi sistem barunya.',
      tags: ['System Analysis & Design', 'Business Process Management', 'UI/UX Design'],
      highlights: [
        'Memetakan alur kerja berjalan dan titik hambatan sebelum sistem dirancang',
        'Menyusun diagram alur sistem dan daftar kebutuhan fungsional pengguna',
        'Membuat wireframe antarmuka awal sebagai acuan implementasi',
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
      'Bisa dihubungi lewat email, WhatsApp, atau Instagram untuk keperluan magang (internship) IT / Sistem Informasi maupun kolaborasi proyek.',
    email: 'fihilmy@hotmail.com',
    whatsappDisplay: '0851-2102-2122',
    whatsappUrl: 'https://wa.me/6285121022122',
    instagramHandle: '@fhlmy_',
    instagramUrl: 'https://instagram.com/fhlmy_',
    githubUrl: '',
    linkedinUrl: '',
  },
}

export default portfolioData
