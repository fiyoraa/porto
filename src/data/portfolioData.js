/**
 * PUSAT DATA PORTOFOLIO — MUHAMMAD LUTHFI HILMY
 * ---------------------------------------------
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
      title: 'ColdChain Rx — Distribusi Farmasi Rantai Dingin',
      category: 'Polyglot Persistence · SQL & MongoDB',
      description:
        'Simulasi sistem audit logistik vaksin dan reagen medis yang memadukan SQL untuk kontrak serta rantai serah-terima gudang (ACID & Window Function LAG) dengan MongoDB untuk menampung arus sensor suhu IoT lintas versi firmware.',
      tags: ['SQL', 'MongoDB', 'Polyglot Persistence', 'Window Functions'],
      image: './projects/coldchain-rx.png',
      internalDemo: 'coldchain',
      highlights: [
        'Menghitung durasi transit antar pos pemeriksaan dan eksposur klaim penalti SLA lewat SQL JOIN serta fungsi LAG()',
        'Menangani perbedaan struktur payload JSON sensor v1.2 dan v2.4 tanpa kolom NULL menggunakan dokumen polimorfik MongoDB',
        'Mendeteksi durasi pelanggaran batas suhu 2°C–8°C lewat pipeline agregasi $match dan $group',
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
      image: null,
      internalDemo: null,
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
      image: null,
      internalDemo: null,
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
