export const WORKFLOW_COMPARISON = {
  manual: {
    title: 'Cara Lama (Formulir Kertas)',
    duration: 'Butuh 2 sampai 3 hari',
    steps: [
      'Tanya penjaga gedung apakah ruangan kosong (cuma dicatat di buku tulis)',
      'Ketik dan cetak surat permohonan peminjaman ruangan',
      'Keliling cari tanda tangan pembina dan bagian umum kampus',
      'Antar lagi kertas yang sudah ditandatangani ke bagian ruangan',
      'Hari acara sering tetap tabrakan karena buku catatannya belum di-update',
    ],
  },
  digital: {
    title: 'Cara Baru (PinjamRuang di Layar)',
    duration: 'Selesai dalam 2 menit',
    steps: [
      'Buka layar ruangan untuk melihat jam mana yang kosong dan yang sudah terpakai',
      'Pilih jam kosong lalu isi nama kegiatan langsung dari HP atau laptop',
      'Jadwal otomatis terkunci sehingga organisasi lain tidak bisa menimpa jam yang sama',
    ],
  },
}

export const INITIAL_CAMPUS_ROOMS = [
  {
    id: 'lab-1',
    name: 'Lab Komputer Terpadu',
    capacity: '40 kursi',
    facilities: '40 PC, Proyektor, AC',
    slots: [
      { id: '08-10', time: '08:00 s/d 10:00', bookedBy: 'Praktikum Basis Data SI' },
      { id: '10-12', time: '10:00 s/d 12:00', bookedBy: null },
      { id: '13-15', time: '13:00 s/d 15:00', bookedBy: 'Kelas Pemrograman Web' },
      { id: '15-17', time: '15:00 s/d 17:00', bookedBy: null },
    ],
  },
  {
    id: 'aula-b',
    name: 'Aula Gedung B',
    capacity: '150 kursi',
    facilities: 'Panggung, Sound System, 2 Proyektor',
    slots: [
      { id: '08-10', time: '08:00 s/d 10:00', bookedBy: null },
      { id: '10-12', time: '10:00 s/d 12:00', bookedBy: 'Gladi Bersih Seminar Kampus' },
      { id: '13-15', time: '13:00 s/d 15:00', bookedBy: 'Seminar Kewirausahaan' },
      { id: '15-17', time: '15:00 s/d 17:00', bookedBy: null },
    ],
  },
  {
    id: 'diskusi-3',
    name: 'Ruang Diskusi Lantai 3',
    capacity: '16 kursi',
    facilities: 'Layar TV HDMI, Papan Tulis Kaca, AC',
    slots: [
      { id: '08-10', time: '08:00 s/d 10:00', bookedBy: null },
      { id: '10-12', time: '10:00 s/d 12:00', bookedBy: null },
      { id: '13-15', time: '13:00 s/d 15:00', bookedBy: 'Rapat Pengurus Himpunan SI' },
      { id: '15-17', time: '15:00 s/d 17:00', bookedBy: null },
    ],
  },
]
