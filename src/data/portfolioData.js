/**
 * PUSAT DATA PORTOFOLIO MUHAMMAD LUTHFI HILMY (ID & EN)
 * -----------------------------------------------------
 * Panduan singkat mengubah isi website tanpa perlu mengutak-atik kode tampilan:
 * 1. Ganti Foto Profil: Timpa file `public/profile.jpg` (atau ubah `profileImage`).
 * 2. Ganti File CV PDF: Timpa file `public/cv-muhammad-luthfi-hilmy.pdf` dengan CV aslimu.
 * 3. Tampilkan IPK: Ubah `showGpa: false` menjadi `showGpa: true` di bagian `about`.
 * 4. Tambah / Edit Proyek: Ubah objek di dalam daftar `projects` (dan terjemahannya di `portfolioDataEn`).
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
      'Mahasiswa semester 5 Sistem Informasi di Universitas Multi Data Palembang. Sehari-hari banyak belajar soal perancangan database (SQL & MongoDB), analisis alur sistem, dan pembuatan web, sambil menyiapkan diri buat magang di bidang IT.',
    profileImage: './profile.jpg',
    cvUrl: './cv-muhammad-luthfi-hilmy.pdf',
  },

  about: {
    paragraphs: [
      'Saya kuliah S1 Sistem Informasi di Universitas Multi Data Palembang (MDP). Di jurusan ini saya belajar melihat masalah dari dua sisi: alur kerja di lapangannya seperti apa, lalu struktur data dan aplikasinya perlu dibuat bagaimana supaya gampang dipakai.',
      'Sampai semester 5 ini saya paling sering mengerjakan tugas di seputar basis data relasional maupun dokumen, pemrograman berorientasi objek, dan pengembangan web. Semester ini saya juga sedang mengambil mata kuliah aplikasi mobile dan data warehousing.',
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
        'Memetakan alur kerja, kebutuhan pengguna, dan sketsa tampilan layar sebelum mulai ngoding.',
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
      summary: 'Menulis logika program berbasis objek dan menyusun halaman web yang responsif.',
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
        'Merancang tabel SQL maupun koleksi dokumen MongoDB sesuai bentuk data yang disimpan.',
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
      id: 'vaccine-shipment-temperature-audit',
      code: '01 //',
      title: 'Pemantauan Suhu Pengiriman Vaksin',
      category: 'SQL & MongoDB',
      description:
        'Studi kasus menggabungkan SQL dan MongoDB untuk pengiriman obat yang wajib dingin di perjalanan. Data serah-terima gudang dan hitungan denda ditaruh di SQL karena angkanya tidak boleh meleset, sedangkan kiriman angka suhu dari sensor boks disimpan di MongoDB.',
      tags: ['SQL', 'MongoDB', 'Database Modeling'],
      image: './projects/coldchain-rx.png',
      internalDemo: 'coldchain',
      highlights: [
        'Rute simulasi Palembang ke Jakarta dengan batas suhu aman 2°C sampai 8°C',
        'Waktu tempuh antar pos dihitung pakai fungsi LAG() di SQL',
        'Format kiriman sensor boks versi lama dan versi baru ditampung di satu koleksi MongoDB',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
    {
      id: 'two-counter-queue-simulation',
      code: '02 //',
      title: 'Simulasi Antrean Dua Loket',
      category: 'Web Development & OOP',
      description:
        'Latihan menerapkan Object-Oriented Programming (OOP) di web untuk membagi antrean ke dua loket. Tiap jenis keperluan punya durasi sendiri, jadi ketika ada orang baru mendaftar, sistem langsung memilihkan loket yang paling cepat kosong.',
      tags: ['Web Development', 'Object-Oriented Programming (OOP)'],
      image: null,
      internalDemo: 'queue',
      highlights: [
        'Tiga durasi layanan berbeda: ambil berkas 10 menit, konsultasi 20 menit, pemeriksaan 35 menit',
        'Sisa beban menit di Loket 1 dan Loket 2 dihitung ulang setiap ada antrean masuk atau selesai',
        'Ada hitungan selisih rata-rata waktu tunggu dibanding kalau semua orang antre di satu jalur',
      ],
      links: {
        repo: '',
        demo: '',
        doc: '',
      },
    },
    {
      id: 'campus-room-schedule-prototype',
      code: '03 //',
      title: 'Jadwal Peminjaman Ruangan Kampus',
      category: 'System Analysis & UI/UX',
      description:
        'Berangkat dari kasus peminjaman ruangan di kampus yang masih pakai surat kertas dan buku catatan penjaga gedung. Di prototipe ini mahasiswa bisa cek jam kosong Lab Komputer, Aula, atau Ruang Diskusi lalu memesan slotnya langsung di layar.',
      tags: ['System Analysis & Design', 'Business Process Management', 'UI/UX Design'],
      image: null,
      internalDemo: 'campus-room',
      highlights: [
        'Perbandingan alur lama 5 tahap lewat surat kertas dengan alur baru 3 langkah di layar',
        'Jadwal tiap ruangan dibagi per slot dua jam dari pukul 08:00 sampai 17:00',
        'Slot yang sudah terisi kegiatan lain otomatis terkunci dan memberi saran jam kosong yang tersisa',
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
      'Bisa dihubungi lewat email, WhatsApp, GitHub, atau Instagram untuk keperluan magang IT / Sistem Informasi maupun kolaborasi tugas dan proyek.',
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

export const portfolioDataEn = {
  ...portfolioData,
  owner: {
    ...portfolioData.owner,
    heroIntro:
      'Fifth-semester Information Systems student at Universitas Multi Data Palembang. Most of my coursework centers on database design (SQL & MongoDB), system workflow analysis, and web development, and I am currently preparing for an IT or Information Systems internship.',
  },
  about: {
    ...portfolioData.about,
    paragraphs: [
      'I study Information Systems at Universitas Multi Data Palembang (MDP). What draws me to this field is looking at problems from both sides: how people actually run a process day to day, and how the data model and interface should be structured so the software stays straightforward to use.',
      'Up through my fifth semester, most of my hands-on projects involve relational and document databases, object-oriented programming, and web development. This semester I am also taking courses in mobile app development and data warehousing.',
    ],
  },
  pillars: [
    {
      ...portfolioData.pillars[0],
      summary:
        'Mapping operational workflows, user requirements, and screen wireframes before writing code.',
    },
    {
      ...portfolioData.pillars[1],
      summary:
        'Structuring object-oriented application logic and building responsive web interfaces.',
    },
    {
      ...portfolioData.pillars[2],
      summary:
        'Designing relational SQL schemas and MongoDB document collections around how data is queried.',
    },
  ],
  projects: [
    {
      ...portfolioData.projects[0],
      title: 'Vaccine Cold-Chain Temperature Monitor',
      description:
        'A polyglot persistence case study combining SQL and MongoDB for temperature-sensitive vaccine shipments. Custody handovers and penalty calculations live in SQL where numbers must stay strict, while variable sensor readings from cooling boxes are stored in MongoDB.',
      highlights: [
        'Simulated Palembang to Jakarta route with a 2°C to 8°C safe temperature band',
        'Checkpoint transit durations calculated with SQL LAG() window functions',
        'Legacy (v1.2) and newer (v2.4) box sensor payloads stored together in one MongoDB collection',
      ],
    },
    {
      ...portfolioData.projects[1],
      title: 'Two-Counter Queue Simulation',
      description:
        'An Object-Oriented Programming (OOP) exercise on the web for routing visitors across two service counters. Each request type carries its own duration, so new arrivals are automatically assigned to whichever counter finishes earliest.',
      highlights: [
        'Three service durations: 10-minute pickup, 20-minute consultation, and 35-minute full check',
        'Remaining workload at Counter 1 and Counter 2 updates live as tickets arrive or finish',
        'Compares average wait time against a traditional single-line queue',
      ],
    },
    {
      ...portfolioData.projects[2],
      title: 'Campus Room Booking Schedule',
      description:
        'Modeled on campus room borrowing that still relies on paper letters and a building guard logbook. This prototype lets students inspect open two-hour slots across the Computer Lab, Hall, or Discussion Room and lock a slot directly on screen.',
      highlights: [
        'Side-by-side comparison of the 5-step paper process versus a 3-step screen flow',
        'Daily room schedules organized into transparent two-hour blocks from 08:00 to 17:00',
        'Occupied slots reject double-bookings automatically and suggest the next open time',
      ],
    },
  ],
  contact: {
    ...portfolioData.contact,
    heading: 'Contact',
    description:
      'Reach out via email, WhatsApp, GitHub, or Instagram regarding IT / Information Systems internship opportunities or project collaboration.',
  },
}

export const UI_COPY = {
  id: {
    skipToMain: 'Lewati ke konten utama',
    nav: {
      mainAria: 'Navigasi utama',
      mobileAria: 'Navigasi bawah seluler',
      overview: 'Tentang',
      capabilities: 'Kemampuan',
      projects: 'Proyek',
      contact: 'Kontak',
      openCommandAria: 'Buka menu cepat (Ctrl+K)',
      lightModeAria: 'Ganti ke mode terang',
      darkModeAria: 'Ganti ke mode gelap',
      langToggleAria: 'Switch language to English (EN)',
    },
    hero: {
      sectionAria: 'Perkenalan utama',
      viewProjects: 'Lihat Proyek',
      viewCv: 'Lihat CV (PDF)',
      contactMe: 'Hubungi Saya',
      photoAltPrefix: 'Foto profil',
    },
    overview: {
      heading: 'Tentang',
      gpaPrefix: 'IPK',
      specLabels: {
        Education: 'Pendidikan',
        'Core Focus': 'Fokus Utama',
        'Currently Exploring': 'Semester Ini',
        'Open For': 'Keperluan',
      },
    },
    capabilities: {
      heading: 'Kemampuan',
      filterAria: 'Filter bidang kemampuan',
      all: 'Semua',
      learningBadge: 'learning',
    },
    projects: {
      heading: 'Proyek',
      subtitle: 'Studi kasus interaktif dari materi kuliah Sistem Informasi',
      openSim: 'Lihat Simulasi',
      screenshotAltPrefix: 'Tangkapan layar',
      links: {
        demo: 'Lihat Hasil',
        repo: 'Repositori',
        doc: 'Dokumentasi',
      },
    },
    contact: {
      sendEmail: 'Kirim Email',
      sendEmailAriaPrefix: 'Kirim email ke',
      copyEmail: 'Salin Email',
      emailCopied: 'Email Tersalin',
      copiedStatusPrefix: 'Email tersalin:',
      manualCopyPrefix: 'Salin manual alamat email:',
      viewCv: 'Lihat CV (PDF)',
    },
    command: {
      dialogAria: 'Menu perintah cepat',
      inputAria: 'Cari seksi, simulasi, atau tindakan',
      placeholder: 'Loncat ke simulasi, seksi, atau tindakan…',
      closeAria: 'Tutup menu perintah',
      emptyPrefix: 'Tidak ditemukan perintah untuk',
      groups: {
        sims: 'Simulasi Interaktif',
        nav: 'Navigasi Halaman',
        actions: 'Tindakan Cepat',
      },
      items: {
        simColdchain: 'Buka Pemantauan Suhu Pengiriman Vaksin',
        simQueue: 'Buka Simulasi Antrean Dua Loket',
        simRoom: 'Buka Jadwal Peminjaman Ruangan Kampus',
        jumpOverview: 'Lompat ke Tentang',
        jumpCapabilities: 'Lompat ke Kemampuan',
        jumpProjects: 'Lompat ke Proyek',
        jumpContact: 'Lompat ke Kontak',
        switchLight: 'Ganti ke Mode Terang',
        switchDark: 'Ganti ke Mode Gelap',
        switchLang: 'Ganti Bahasa ke Inggris (EN)',
        openCv: 'Buka Dokumen CV (PDF)',
        openGithub: 'Buka Profil GitHub (fiyoraa)',
        copyEmailPrefix: 'Salin Alamat Email',
      },
      hints: {
        webOop: 'Web & OOP',
        sysAnalysis: 'Analisis Sistem',
        theme: 'Tema',
        lang: 'Bahasa',
        external: 'Eksternal',
      },
    },
  },
  en: {
    skipToMain: 'Skip to main content',
    nav: {
      mainAria: 'Primary navigation',
      mobileAria: 'Mobile bottom navigation',
      overview: 'About',
      capabilities: 'Capabilities',
      projects: 'Projects',
      contact: 'Contact',
      openCommandAria: 'Open command menu (Ctrl+K)',
      lightModeAria: 'Switch to light mode',
      darkModeAria: 'Switch to dark mode',
      langToggleAria: 'Ganti bahasa ke Indonesia (ID)',
    },
    hero: {
      sectionAria: 'Introduction',
      viewProjects: 'View Projects',
      viewCv: 'View CV (PDF)',
      contactMe: 'Get in Touch',
      photoAltPrefix: 'Profile photo of',
    },
    overview: {
      heading: 'About',
      gpaPrefix: 'GPA',
      specLabels: {
        Education: 'Education',
        'Core Focus': 'Core Focus',
        'Currently Exploring': 'This Semester',
        'Open For': 'Open For',
      },
    },
    capabilities: {
      heading: 'Capabilities',
      filterAria: 'Filter capability domain',
      all: 'All',
      learningBadge: 'learning',
    },
    projects: {
      heading: 'Projects',
      subtitle: 'Interactive case studies from Information Systems coursework',
      openSim: 'Open Simulation',
      screenshotAltPrefix: 'Screenshot of',
      links: {
        demo: 'Live Demo',
        repo: 'Repository',
        doc: 'Documentation',
      },
    },
    contact: {
      sendEmail: 'Send Email',
      sendEmailAriaPrefix: 'Send email to',
      copyEmail: 'Copy Email',
      emailCopied: 'Email Copied',
      copiedStatusPrefix: 'Email copied:',
      manualCopyPrefix: 'Copy email manually:',
      viewCv: 'View CV (PDF)',
    },
    command: {
      dialogAria: 'Quick command menu',
      inputAria: 'Search sections, simulations, or actions',
      placeholder: 'Jump to simulation, section, or action…',
      closeAria: 'Close command menu',
      emptyPrefix: 'No matching command for',
      groups: {
        sims: 'Interactive Simulations',
        nav: 'Page Navigation',
        actions: 'Quick Actions',
      },
      items: {
        simColdchain: 'Open Vaccine Cold-Chain Temperature Monitor',
        simQueue: 'Open Two-Counter Queue Simulation',
        simRoom: 'Open Campus Room Booking Schedule',
        jumpOverview: 'Jump to About',
        jumpCapabilities: 'Jump to Capabilities',
        jumpProjects: 'Jump to Projects',
        jumpContact: 'Jump to Contact',
        switchLight: 'Switch to Light Mode',
        switchDark: 'Switch to Dark Mode',
        switchLang: 'Switch Language to Indonesian (ID)',
        openCv: 'Open CV Document (PDF)',
        openGithub: 'Open GitHub Profile (fiyoraa)',
        copyEmailPrefix: 'Copy Email Address',
      },
      hints: {
        webOop: 'Web & OOP',
        sysAnalysis: 'System Analysis',
        theme: 'Theme',
        lang: 'Language',
        external: 'External',
      },
    },
  },
}

export function getPortfolioData(lang = 'id') {
  return lang === 'en' ? portfolioDataEn : portfolioData
}

export function getUiCopy(lang = 'id') {
  return lang === 'en' ? UI_COPY.en : UI_COPY.id
}

export default portfolioData
