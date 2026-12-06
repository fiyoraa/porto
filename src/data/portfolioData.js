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
      summary: 'Memetakan alur kerja, kebutuhan pengguna, dan sketsa tampilan layar sebelum mulai ngoding.',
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
      summary: 'Merancang tabel SQL maupun koleksi dokumen MongoDB sesuai bentuk data yang disimpan.',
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

export default portfolioData
