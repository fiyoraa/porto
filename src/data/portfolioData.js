/**
 * PUSAT DATA PORTOFOLIO — MUHAMMAD LUTHFI HILMY
 * ---------------------------------------------
 * Panduan singkat mengubah isi website tanpa perlu mengutak-atik kode tampilan:
 * 1. Pasang Foto Profil: Simpan foto di folder `public/profile.jpg`, lalu ubah
 *    `profileImage: null` menjadi `profileImage: './profile.jpg'`.
 * 2. Tampilkan IPK: Ubah `showGpa: false` menjadi `showGpa: true` di bagian `about`.
 * 3. Tambah / Edit Proyek: Ubah objek di dalam daftar `projects`. Jika `repo`, `demo`,
 *    atau `doc` dikosongkan (`""`), tombolnya otomatis disembunyikan agar tidak mati.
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
      'Mahasiswa Sistem Informasi yang senang mempelajari bagaimana proses bisnis, perancangan basis data, dan aplikasi web saling terhubung menjadi solusi digital yang rapi dan berguna. Saat ini aktif mengeksplorasi proyek pengembangan sistem serta terbuka untuk kesempatan magang (internship) di bidang IT maupun Sistem Informasi.',
    profileImage: './profile.jpg',
  },

  about: {
    paragraphs: [
      'Saya menempuh studi S1 Sistem Informasi di Universitas Multi Data Palembang (MDP). Hal yang paling menarik bagi saya di bidang Sistem Informasi adalah melihat gambaran utuhnya—mulai dari memahami alur masalah pengguna, memodelkan datanya secara terstruktur, hingga menerjemahkannya ke antarmuka aplikasi yang nyaman dipakai.',
      'Selama perkuliahan hingga semester 5 ini, saya membangun fondasi di perancangan basis data relasional maupun dokumen (SQL & MongoDB), pemrograman berorientasi objek, analisis sistem, serta pengembangan aplikasi web dan mobile. Saya terus belajar lewat proyek perkuliahan dan siap berkontribusi dalam tim melalui program magang maupun kolaborasi proyek.',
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
      summary:
        'Memetakan alur proses bisnis, kebutuhan pengguna, dan rancangan antarmuka sebelum kode ditulis.',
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
      summary:
        'Membangun logika program yang terstruktur dan antarmuka aplikasi web yang responsif.',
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
      summary:
        'Merancang skema relasional maupun NoSQL agar data tersimpan konsisten dan siap diolah.',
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
      category: 'Database Architecture Coursework',
      description:
        'Eksplorasi perancangan dan pengelolaan basis data pada mata kuliah Sistem Basis Data & Basis Data Terapan—membandingkan pemodelan tabel terstruktur menggunakan SQL dengan penyimpanan dokumen fleksibel berbasis MongoDB.',
      tags: ['SQL', 'MongoDB', 'Database Modeling'],
      highlights: [
        'Cakupan: Normalisasi skema relasional, relasi antar entitas, serta struktur koleksi dokumen NoSQL',
        'Pendekatan: Penulisan query agregasi, indexing dasar, dan validasi integritas data transaksi',
        'Hasil: Struktur basis data yang rapi dan siap diintegrasikan sebagai fondasi aplikasi operasional',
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
      category: 'Web Development & OOP Coursework',
      description:
        'Pengembangan aplikasi berbasis web dan penerapan prinsip Object-Oriented Programming untuk mengelola data dan interaksi pengguna secara terstruktur, rapi, dan mudah dikembangkan.',
      tags: ['Web Development', 'Object-Oriented Programming (OOP)', 'UI/UX Design'],
      highlights: [
        'Cakupan: Perancangan struktur komponen antarmuka dan pemisahan logika pemrosesan data',
        'Pendekatan: Penerapan enkapsulasi, modularisasi fungsi, serta tata letak responsif lintas layar',
        'Hasil: Aplikasi web fungsional dengan alur navigasi yang jelas dan kode yang mudah dipelihara',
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
      category: 'System Analysis & UI/UX Coursework',
      description:
        'Studi kasus analisis kebutuhan sistem informasi dan pemodelan proses bisnis untuk mengidentifikasi kendala operasional lalu menerjemahkannya ke rancangan alur sistem serta wireframe antarmuka.',
      tags: ['System Analysis & Design', 'Business Process Management', 'UI/UX Design'],
      highlights: [
        'Cakupan: Evaluasi alur kerja berjalan (as-is) dan penyusunan alur sistem usulan (to-be)',
        'Pendekatan: Pemodelan diagram alur sistem, spesifikasi kebutuhan fungsional, dan prototipe antarmuka',
        'Hasil: Dokumen rancangan sistem yang menjembatani kebutuhan pengguna dengan tim pengembang',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
  ],

  contact: {
    heading: 'Mari Terhubung & Berdiskusi',
    description:
      'Terbuka untuk kesempatan magang (internship) bidang IT / Information Systems, kolaborasi proyek perkuliahan maupun mandiri, atau sekadar berdiskusi seputar pengembangan sistem dan basis data.',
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
