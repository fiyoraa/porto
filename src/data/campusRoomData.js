export const WORKFLOW_COMPARISON = {
  manual: {
    title: 'Cara Lama (Formulir Kertas)',
    titleEn: 'Old Process (Paper Forms)',
    duration: 'Butuh 2 sampai 3 hari',
    durationEn: 'Takes 2 to 3 days',
    steps: [
      'Tanya penjaga gedung apakah ruangan kosong (cuma dicatat di buku tulis)',
      'Ketik dan cetak surat permohonan peminjaman ruangan',
      'Keliling cari tanda tangan pembina dan bagian umum kampus',
      'Antar lagi kertas yang sudah ditandatangani ke bagian ruangan',
      'Hari acara sering tetap tabrakan karena buku catatannya belum di-update',
    ],
    stepsEn: [
      'Ask the building guard if a room is free (recorded in a paper notebook)',
      'Type and print a formal room-borrowing request letter',
      'Walk around campus collecting advisor and general-affairs signatures',
      'Deliver the signed paper copy back to the room desk',
      'Schedule clashes still happen when the paper logbook lags behind',
    ],
  },
  digital: {
    title: 'Alur Baru (Lewat Jadwal Layar)',
    titleEn: 'New Flow (Screen Timetable)',
    duration: 'Selesai dalam beberapa menit',
    durationEn: 'Done in a couple of minutes',
    steps: [
      'Cek langsung daftar slot jam kosong di ruangan yang mau dipakai',
      'Pilih jam yang masih kosong lalu tulis nama kegiatannya',
      'Slot jam tersebut langsung terkunci supaya tidak dipakai dua kegiatan sekaligus',
    ],
    stepsEn: [
      'Check open two-hour time blocks directly for the target room',
      'Pick an available slot and enter the student event or group name',
      'The slot locks immediately so two groups cannot book the same hour',
    ],
  },
}

export const INITIAL_CAMPUS_ROOMS = [
  {
    id: 'lab-1',
    name: 'Lab Komputer Terpadu',
    nameEn: 'Integrated Computer Lab',
    capacity: '40 kursi',
    capacityEn: '40 seats',
    facilities: '40 PC, Proyektor, AC',
    facilitiesEn: '40 PCs, Projector, AC',
    slots: [
      {
        id: '08-10',
        time: '08:00 s/d 10:00',
        timeEn: '08:00 to 10:00',
        bookedBy: 'Praktikum Basis Data SI',
      },
      { id: '10-12', time: '10:00 s/d 12:00', timeEn: '10:00 to 12:00', bookedBy: null },
      {
        id: '13-15',
        time: '13:00 s/d 15:00',
        timeEn: '13:00 to 15:00',
        bookedBy: 'Kelas Pemrograman Web',
      },
      { id: '15-17', time: '15:00 s/d 17:00', timeEn: '15:00 to 17:00', bookedBy: null },
    ],
  },
  {
    id: 'aula-b',
    name: 'Aula Gedung B',
    nameEn: 'Building B Auditorium',
    capacity: '150 kursi',
    capacityEn: '150 seats',
    facilities: 'Panggung, Sound System, 2 Proyektor',
    facilitiesEn: 'Stage, Sound System, 2 Projectors',
    slots: [
      { id: '08-10', time: '08:00 s/d 10:00', timeEn: '08:00 to 10:00', bookedBy: null },
      {
        id: '10-12',
        time: '10:00 s/d 12:00',
        timeEn: '10:00 to 12:00',
        bookedBy: 'Gladi Bersih Seminar Kampus',
      },
      {
        id: '13-15',
        time: '13:00 s/d 15:00',
        timeEn: '13:00 to 15:00',
        bookedBy: 'Seminar Kewirausahaan',
      },
      { id: '15-17', time: '15:00 s/d 17:00', timeEn: '15:00 to 17:00', bookedBy: null },
    ],
  },
  {
    id: 'diskusi-3',
    name: 'Ruang Diskusi Lantai 3',
    nameEn: '3rd Floor Discussion Room',
    capacity: '16 kursi',
    capacityEn: '16 seats',
    facilities: 'Layar TV HDMI, Papan Tulis Kaca, AC',
    facilitiesEn: 'HDMI TV Display, Glass Whiteboard, AC',
    slots: [
      { id: '08-10', time: '08:00 s/d 10:00', timeEn: '08:00 to 10:00', bookedBy: null },
      { id: '10-12', time: '10:00 s/d 12:00', timeEn: '10:00 to 12:00', bookedBy: null },
      {
        id: '13-15',
        time: '13:00 s/d 15:00',
        timeEn: '13:00 to 15:00',
        bookedBy: 'Rapat Pengurus Himpunan SI',
      },
      { id: '15-17', time: '15:00 s/d 17:00', timeEn: '15:00 to 17:00', bookedBy: null },
    ],
  },
]
