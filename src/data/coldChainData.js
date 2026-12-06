const idrFormatter = new Intl.NumberFormat('id-ID')

function formatIdr(amount) {
  return `Rp ${idrFormatter.format(amount)}`
}

export const COLDCHAIN_SHIPMENTS = [
  {
    id: 'SHP-2041',
    productName: 'Vaksin Hepatitis B',
    batchCode: 'BIO-HB-2611A',
    route: 'Palembang ke Bakauheni ke Jakarta',
    unitId: 'Box-09',
    sensorFirmware: 'v2.4',
    minTempC: 2.0,
    maxTempC: 8.0,
    maxExcursionMin: 15,
    contractValueIdr: 485000000,
    penaltyRatePct: 15,
    samplingIntervalMin: 5,
    statusBadge: 'Sempat Kepanasan',
    statusTone: 'breach',
    summaryNote:
      'Suhu boks sempat naik ke 9,6°C selama 35 menit waktu antre naik kapal di Pelabuhan Bakauheni karena pintu boks terbuka dan mesin pendingin melemah.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Obat Palembang',
        recordedAt: '2026-11-18T06:00:00Z',
        displayTime: '06:00 WIB',
        officer: 'R. Pratama',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Transit Kayuagung',
        recordedAt: '2026-11-18T08:15:00Z',
        displayTime: '08:15 WIB',
        officer: 'D. Saputra',
        sealVerified: true,
      },
      {
        seq: 3,
        facility: 'Dermaga Bakauheni',
        recordedAt: '2026-11-18T13:05:00Z',
        displayTime: '13:05 WIB',
        officer: 'A. Hidayat',
        sealVerified: false,
      },
      {
        seq: 4,
        facility: 'Gudang Farmasi Jakarta',
        recordedAt: '2026-11-18T17:40:00Z',
        displayTime: '17:40 WIB',
        officer: 'N. Kusuma',
        sealVerified: true,
      },
    ],
    telemetry: [
      { time: '06:00', tempC: 4.2, glycolC: 3.6, doorOpen: false, faults: [] },
      { time: '08:15', tempC: 4.8, glycolC: 4.0, doorOpen: false, faults: [] },
      { time: '10:30', tempC: 5.4, glycolC: 4.5, doorOpen: false, faults: [] },
      {
        time: '12:45',
        tempC: 8.7,
        glycolC: 7.4,
        doorOpen: true,
        faults: ['DOOR_SEAL_OPEN'],
      },
      {
        time: '13:05',
        tempC: 9.6,
        glycolC: 8.3,
        doorOpen: true,
        faults: ['DOOR_SEAL_OPEN', 'COMP_LOW_PRESSURE'],
      },
      {
        time: '13:15',
        tempC: 8.9,
        glycolC: 7.9,
        doorOpen: false,
        faults: ['COMP_LOW_PRESSURE'],
      },
      { time: '14:30', tempC: 5.9, glycolC: 4.8, doorOpen: false, faults: [] },
      { time: '17:40', tempC: 4.6, glycolC: 3.9, doorOpen: false, faults: [] },
    ],
    actualBreachMinutes: 35,
  },
  {
    id: 'SHP-2044',
    productName: 'Insulin Suntik',
    batchCode: 'INS-GL-2611C',
    route: 'Palembang ke RS Jambi',
    unitId: 'Box-04',
    sensorFirmware: 'v1.2',
    minTempC: 2.0,
    maxTempC: 8.0,
    maxExcursionMin: 15,
    contractValueIdr: 310000000,
    penaltyRatePct: 12,
    samplingIntervalMin: 5,
    statusBadge: 'Suhu Aman',
    statusTone: 'ok',
    summaryNote:
      'Dari berangkat sampai tiba di Jambi, suhu di dalam boks terjaga dingin di kisaran 4,1°C sampai 5,6°C tanpa kendala.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Obat Palembang',
        recordedAt: '2026-11-20T07:00:00Z',
        displayTime: '07:00 WIB',
        officer: 'R. Pratama',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Cek Sungai Lilin',
        recordedAt: '2026-11-20T09:50:00Z',
        displayTime: '09:50 WIB',
        officer: 'M. Fadli',
        sealVerified: true,
      },
      {
        seq: 3,
        facility: 'Instalasi Farmasi RS Jambi',
        recordedAt: '2026-11-20T13:30:00Z',
        displayTime: '13:30 WIB',
        officer: 'S. Wulandari',
        sealVerified: true,
      },
    ],
    telemetry: [
      { time: '07:00', tempC: 4.3, humidityPct: 61 },
      { time: '08:30', tempC: 4.7, humidityPct: 62 },
      { time: '09:50', tempC: 5.2, humidityPct: 64 },
      { time: '11:15', tempC: 5.6, humidityPct: 63 },
      { time: '12:30', tempC: 4.9, humidityPct: 60 },
      { time: '13:30', tempC: 4.1, humidityPct: 59 },
    ],
    actualBreachMinutes: 0,
  },
  {
    id: 'SHP-2048',
    productName: 'Cairan Uji Lab PCR',
    batchCode: 'RGN-PCR-2611F',
    route: 'Palembang ke Lab Lampung',
    unitId: 'Box-12',
    sensorFirmware: 'v2.4',
    minTempC: -25.0,
    maxTempC: -15.0,
    maxExcursionMin: 10,
    contractValueIdr: 620000000,
    penaltyRatePct: 20,
    samplingIntervalMin: 5,
    statusBadge: 'Mesin Bergetar, Suhu Aman',
    statusTone: 'warn',
    summaryNote:
      'Alat sensor mencatat getaran pada mesin cadangan saat suhu menyentuh -16,4°C, tapi masih aman di bawah batas maksimal -15,0°C jadi obat tetap bagus.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Beku Palembang',
        recordedAt: '2026-11-22T05:30:00Z',
        displayTime: '05:30 WIB',
        officer: 'H. Wijaya',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Transit Terbanggi Besar',
        recordedAt: '2026-11-22T09:10:00Z',
        displayTime: '09:10 WIB',
        officer: 'K. Putra',
        sealVerified: true,
      },
      {
        seq: 3,
        facility: 'Lab Kesehatan Lampung',
        recordedAt: '2026-11-22T11:25:00Z',
        displayTime: '11:25 WIB',
        officer: 'L. Maharani',
        sealVerified: true,
      },
    ],
    telemetry: [
      { time: '05:30', tempC: -21.8, glycolC: -22.5, doorOpen: false, faults: [] },
      { time: '07:00', tempC: -20.9, glycolC: -21.6, doorOpen: false, faults: [] },
      {
        time: '08:45',
        tempC: -16.4,
        glycolC: -18.1,
        doorOpen: false,
        faults: ['AUX_RELAY_VIBRATION'],
      },
      {
        time: '09:10',
        tempC: -17.2,
        glycolC: -18.9,
        doorOpen: false,
        faults: ['AUX_RELAY_VIBRATION'],
      },
      { time: '10:20', tempC: -20.4, glycolC: -21.3, doorOpen: false, faults: [] },
      { time: '11:25', tempC: -21.5, glycolC: -22.2, doorOpen: false, faults: [] },
    ],
    actualBreachMinutes: 0,
  },
]

export function getShipmentById(shipmentId) {
  return COLDCHAIN_SHIPMENTS.find((s) => s.id === shipmentId) ?? COLDCHAIN_SHIPMENTS[0]
}

export function runSqlScenario(shipmentId, scenarioKey) {
  const shipment = getShipmentById(shipmentId)

  if (scenarioKey === 'sla_exposure') {
    const isBreach = shipment.actualBreachMinutes > shipment.maxExcursionMin
    const claimAmount = isBreach
      ? Math.round((shipment.contractValueIdr * shipment.penaltyRatePct) / 100)
      : 0

    return {
      title: 'Hitung Otomatis Denda Ganti Rugi',
      rationale:
        'Kenapa bagian ini pakai SQL? Karena urusan uang kontrak dan hitungan denda tidak boleh meleset satu rupiah pun. Tabel SQL menjaga angkanya tetap konsisten.',
      sql: `SELECT s.shipment_id,
       s.batch_code,
       c.max_excursion_min,
       b.observed_breach_min,
       CASE
         WHEN b.observed_breach_min > c.max_excursion_min THEN 'KENA DENDA'
         ELSE 'AMAN'
       END AS status_klaim,
       CASE
         WHEN b.observed_breach_min > c.max_excursion_min
         THEN ROUND(s.contract_value_idr * (c.penalty_rate_pct / 100.0))
         ELSE 0
       END AS denda_idr
FROM shipments s
JOIN sla_contracts c ON c.shipment_id = s.shipment_id
LEFT JOIN breach_summaries b ON b.shipment_id = s.shipment_id
WHERE s.shipment_id = '${shipment.id}';`,
      columns: [
        'shipment_id',
        'batch_code',
        'batas_aman',
        'durasi_panas',
        'status_klaim',
        'denda_idr',
      ],
      rows: [
        {
          shipment_id: shipment.id,
          batch_code: shipment.batchCode,
          batas_aman: `${shipment.maxExcursionMin} menit`,
          durasi_panas: `${shipment.actualBreachMinutes} menit`,
          status_klaim: isBreach ? 'KENA DENDA' : 'AMAN',
          denda_idr: formatIdr(claimAmount),
        },
      ],
    }
  }

  if (scenarioKey === 'schema_ddl') {
    return {
      title: 'Aturan Pengunci Tabel Resmi',
      rationale:
        'Tabel SQL mengunci data supaya catatan pos pemeriksaan tidak bisa dihapus sembarangan kalau nomor pengirimannya sudah terdaftar.',
      sql: `CREATE TABLE shipments (
  shipment_id        VARCHAR(12) PRIMARY KEY,
  batch_code         VARCHAR(24) NOT NULL UNIQUE,
  min_temp_c         DECIMAL(4,1) NOT NULL,
  max_temp_c         DECIMAL(4,1) NOT NULL,
  contract_value_idr BIGINT NOT NULL,
  CONSTRAINT chk_temp_band CHECK (min_temp_c < max_temp_c)
);

CREATE TABLE custody_handovers (
  handover_id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shipment_id    VARCHAR(12) NOT NULL
                 REFERENCES shipments(shipment_id) ON DELETE RESTRICT,
  checkpoint_seq SMALLINT NOT NULL,
  facility_name  VARCHAR(80) NOT NULL,
  recorded_at    TIMESTAMPTZ NOT NULL,
  seal_verified  BOOLEAN NOT NULL
);`,
      columns: ['nama_tabel', 'kunci_utama', 'aturan_pengaman', 'fungsi'],
      rows: [
        {
          nama_tabel: 'shipments',
          kunci_utama: 'shipment_id',
          aturan_pengaman: 'Batas suhu bawah < batas atas',
          fungsi: 'Menyimpan data kiriman obat dan nilai barang',
        },
        {
          nama_tabel: 'custody_handovers',
          kunci_utama: 'handover_id',
          aturan_pengaman: 'Dilarang hapus kiriman aktif',
          fungsi: 'Mencatat siapa petugas yang terima di tiap pos',
        },
      ],
    }
  }

  const rows = shipment.handovers.map((h, idx) => {
    if (idx === 0) {
      return {
        pos: h.seq,
        lokasi: h.facility,
        jam: h.displayTime,
        petugas: h.officer,
        menit_perjalanan: 'Titik Awal',
        segel: h.sealVerified ? 'Utuh' : 'Terbuka',
      }
    }
    const prevMs = Date.parse(shipment.handovers[idx - 1].recordedAt)
    const currMs = Date.parse(h.recordedAt)
    const diffMin = Math.round((currMs - prevMs) / 60000)
    return {
      pos: h.seq,
      lokasi: h.facility,
      jam: h.displayTime,
      petugas: h.officer,
      menit_perjalanan: `${diffMin} menit`,
      segel: h.sealVerified ? 'Utuh' : 'Terbuka',
    }
  })

  return {
    title: 'Lacak Lama Perjalanan Antar Pos',
    rationale:
      'Lewat fungsi LAG() di SQL, kita bisa langsung menghitung berapa menit truk berjalan dari satu pos ke pos berikutnya dan melihat di pos mana segel boks terbuka.',
    sql: `SELECT checkpoint_seq AS pos,
       facility_name AS lokasi,
       recorded_at AS jam,
       officer_name AS petugas,
       TIMESTAMPDIFF(
         MINUTE,
         LAG(recorded_at) OVER (
           PARTITION BY shipment_id ORDER BY checkpoint_seq
         ),
         recorded_at
       ) AS menit_perjalanan,
       seal_verified AS segel
FROM custody_handovers
WHERE shipment_id = '${shipment.id}'
ORDER BY checkpoint_seq;`,
    columns: ['pos', 'lokasi', 'jam', 'petugas', 'menit_perjalanan', 'segel'],
    rows,
  }
}

export function runMongoScenario(shipmentId, scenarioKey) {
  const shipment = getShipmentById(shipmentId)

  if (scenarioKey === 'polymorphic_payload') {
    const isV2 = shipment.sensorFirmware === 'v2.4'
    const peakPoint = shipment.telemetry.reduce(
      (best, cur) => (cur.tempC > best.tempC ? cur : best),
      shipment.telemetry[0]
    )

    const sampleDocument = isV2
      ? {
          _id: `tel_${shipment.id.toLowerCase()}_${peakPoint.time.replace(':', '')}`,
          shipment_id: shipment.id,
          unit_id: shipment.unitId,
          firmware: 'v2.4',
          sampled_at: peakPoint.time,
          metrics: {
            probe_air_c: peakPoint.tempC,
            probe_glycol_c: peakPoint.glycolC,
            door_reed_open: peakPoint.doorOpen,
          },
          diagnostics: {
            compressor_mode: peakPoint.faults.length > 0 ? 'DEGRADED' : 'NOMINAL',
            fault_codes: peakPoint.faults,
          },
        }
      : {
          _id: `tel_${shipment.id.toLowerCase()}_${peakPoint.time.replace(':', '')}`,
          shipment_id: shipment.id,
          unit_id: shipment.unitId,
          firmware: 'v1.2',
          sampled_at: peakPoint.time,
          temp_c: peakPoint.tempC,
          humidity_pct: peakPoint.humidityPct,
        }

    return {
      title: `Contoh Data Mentah dari Alat Sensor (${shipment.sensorFirmware})`,
      rationale:
        'Kenapa bagian ini pakai MongoDB? Karena boks lama (v1.2) cuma kirim angka suhu biasa, sedangkan boks baru (v2.4) kirim data pintu dan kode error mesin. MongoDB bisa langsung menyimpan dua bentuk data yang berbeda ini tanpa bikin tabel berantakan.',
      pipelineCode: `// Mencari catatan sensor yang suhunya lewat batas atau ada error mesin
db.sensor_telemetry.find({
  shipment_id: "${shipment.id}",
  $or: [
    { "metrics.probe_air_c": { $gt: ${shipment.maxTempC} } },
    { temp_c: { $gt: ${shipment.maxTempC} } },
    { "diagnostics.fault_codes.0": { $exists: true } }
  ]
}).sort({ sampled_at: 1 });`,
      sampleDocument,
    }
  }

  const temps = shipment.telemetry.map((t) => t.tempC)
  const breachPoints = shipment.telemetry.filter(
    (t) => t.tempC > shipment.maxTempC || t.tempC < shipment.minTempC
  )
  const allFaults = Array.from(
    new Set(shipment.telemetry.flatMap((t) => (Array.isArray(t.faults) ? t.faults : [])))
  )
  const avgTemp =
    Math.round((temps.reduce((sum, v) => sum + v, 0) / temps.length) * 10) / 10

  return {
    title: 'Rekap Cepat Titik Suhu Paling Panas',
    rationale:
      'Alat sensor mengirim data berkali-kali sepanjang jalan. MongoDB merangkum semuanya dalam sekali jalan supaya kita langsung tahu suhu tertinggi dan berapa kali suhunya lewat batas.',
    pipelineCode: `db.sensor_telemetry.aggregate([
  { $match: { shipment_id: "${shipment.id}" } },
  { $project: {
      temp_c: { $ifNull: ["$metrics.probe_air_c", "$temp_c"] },
      is_breach: {
        $or: [
          { $gt: [{ $ifNull: ["$metrics.probe_air_c", "$temp_c"] }, ${shipment.maxTempC}] },
          { $lt: [{ $ifNull: ["$metrics.probe_air_c", "$temp_c"] }, ${shipment.minTempC}] }
        ]
      }
  }},
  { $group: {
      _id: "$shipment_id",
      suhu_terendah_c: { $min: "$temp_c" },
      suhu_tertinggi_c: { $max: "$temp_c" },
      rata_rata_c: { $round: [{ $avg: "$temp_c" }, 1] },
      titik_lewat_batas: { $sum: { $cond: ["$is_breach", 1, 0] } }
  }}
]);`,
    result: {
      _id: shipment.id,
      boks_pendingin: shipment.unitId,
      versi_alat: shipment.sensorFirmware,
      batas_aman_c: [shipment.minTempC, shipment.maxTempC],
      suhu_terendah_c: Math.min(...temps),
      suhu_tertinggi_c: Math.max(...temps),
      rata_rata_c: avgTemp,
      titik_lewat_batas: breachPoints.length,
      total_menit_kepanasan: shipment.actualBreachMinutes,
      kode_gangguan_alat: allFaults,
    },
  }
}
