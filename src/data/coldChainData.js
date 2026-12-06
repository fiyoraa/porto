const idrFormatter = new Intl.NumberFormat('id-ID')

function formatIdr(amount) {
  return `Rp ${idrFormatter.format(amount)}`
}

export const COLDCHAIN_SHIPMENTS = [
  {
    id: 'SHP-2041',
    productName: 'Vaksin Hepatitis B',
    productNameEn: 'Hepatitis B Vaccine',
    batchCode: 'BIO-HB-2611A',
    route: 'Palembang ke Bakauheni ke Jakarta',
    routeEn: 'Palembang to Bakauheni to Jakarta',
    unitId: 'Box-09',
    sensorFirmware: 'v2.4',
    minTempC: 2.0,
    maxTempC: 8.0,
    maxExcursionMin: 15,
    contractValueIdr: 485000000,
    penaltyRatePct: 15,
    samplingIntervalMin: 5,
    statusBadge: 'Sempat Kepanasan',
    statusBadgeEn: 'Temp Excursion',
    statusTone: 'breach',
    summaryNote:
      'Suhu boks sempat naik ke 9,6°C selama 35 menit waktu antre naik kapal di Pelabuhan Bakauheni karena pintu boks terbuka dan mesin pendingin melemah.',
    summaryNoteEn:
      'Box temperature rose to 9.6°C for 35 minutes while queuing at Bakauheni Ferry Port due to an unsealed lid and low compressor pressure.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Obat Palembang',
        facilityEn: 'Palembang Pharma Depot',
        recordedAt: '2026-11-18T06:00:00Z',
        displayTime: '06:00 WIB',
        officer: 'R. Pratama',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Transit Kayuagung',
        facilityEn: 'Kayuagung Transit Post',
        recordedAt: '2026-11-18T08:15:00Z',
        displayTime: '08:15 WIB',
        officer: 'D. Saputra',
        sealVerified: true,
      },
      {
        seq: 3,
        facility: 'Dermaga Bakauheni',
        facilityEn: 'Bakauheni Ferry Pier',
        recordedAt: '2026-11-18T13:05:00Z',
        displayTime: '13:05 WIB',
        officer: 'A. Hidayat',
        sealVerified: false,
      },
      {
        seq: 4,
        facility: 'Gudang Farmasi Jakarta',
        facilityEn: 'Jakarta Central Pharma Hub',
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
    productNameEn: 'Injectable Insulin',
    batchCode: 'INS-GL-2611C',
    route: 'Palembang ke RS Jambi',
    routeEn: 'Palembang to Jambi Hospital',
    unitId: 'Box-04',
    sensorFirmware: 'v1.2',
    minTempC: 2.0,
    maxTempC: 8.0,
    maxExcursionMin: 15,
    contractValueIdr: 310000000,
    penaltyRatePct: 12,
    samplingIntervalMin: 5,
    statusBadge: 'Suhu Aman',
    statusBadgeEn: 'Within Safe Range',
    statusTone: 'ok',
    summaryNote:
      'Dari berangkat sampai tiba di Jambi, suhu di dalam boks terjaga dingin di kisaran 4,1°C sampai 5,6°C tanpa kendala.',
    summaryNoteEn:
      'From departure to arrival in Jambi, internal box temperature stayed steady between 4.1°C and 5.6°C with zero incidents.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Obat Palembang',
        facilityEn: 'Palembang Pharma Depot',
        recordedAt: '2026-11-20T07:00:00Z',
        displayTime: '07:00 WIB',
        officer: 'R. Pratama',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Cek Sungai Lilin',
        facilityEn: 'Sungai Lilin Checkpoint',
        recordedAt: '2026-11-20T09:50:00Z',
        displayTime: '09:50 WIB',
        officer: 'M. Fadli',
        sealVerified: true,
      },
      {
        seq: 3,
        facility: 'Instalasi Farmasi RS Jambi',
        facilityEn: 'Jambi Hospital Pharmacy',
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
    productNameEn: 'PCR Lab Reagent',
    batchCode: 'RGN-PCR-2611F',
    route: 'Palembang ke Lab Lampung',
    routeEn: 'Palembang to Lampung Lab',
    unitId: 'Box-12',
    sensorFirmware: 'v2.4',
    minTempC: -25.0,
    maxTempC: -15.0,
    maxExcursionMin: 10,
    contractValueIdr: 620000000,
    penaltyRatePct: 20,
    samplingIntervalMin: 5,
    statusBadge: 'Mesin Bergetar, Suhu Aman',
    statusBadgeEn: 'Relay Vibration, Temp OK',
    statusTone: 'warn',
    summaryNote:
      'Alat sensor mencatat getaran pada mesin cadangan saat suhu menyentuh -16,4°C, tapi masih aman di bawah batas maksimal -15,0°C jadi obat tetap bagus.',
    summaryNoteEn:
      'Sensor logged auxiliary relay vibration as temperature reached -16.4°C, still safely below the -15.0°C ceiling.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Beku Palembang',
        facilityEn: 'Palembang Cold Storage',
        recordedAt: '2026-11-22T05:30:00Z',
        displayTime: '05:30 WIB',
        officer: 'H. Wijaya',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Transit Terbanggi Besar',
        facilityEn: 'Terbanggi Besar Transit',
        recordedAt: '2026-11-22T09:10:00Z',
        displayTime: '09:10 WIB',
        officer: 'K. Putra',
        sealVerified: true,
      },
      {
        seq: 3,
        facility: 'Lab Kesehatan Lampung',
        facilityEn: 'Lampung Health Laboratory',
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

export function runSqlScenario(shipmentId, scenarioKey, lang = 'id') {
  const shipment = getShipmentById(shipmentId)
  const isEn = lang === 'en'

  if (scenarioKey === 'sla_exposure') {
    const isBreach = shipment.actualBreachMinutes > shipment.maxExcursionMin
    const claimAmount = isBreach
      ? Math.round((shipment.contractValueIdr * shipment.penaltyRatePct) / 100)
      : 0

    if (isEn) {
      return {
        title: 'Automated SLA Penalty Calculation',
        rationale:
          'Why SQL here? Contract values and financial penalty calculations cannot tolerate loose schemas or rounding drift. Relational joins keep settlement figures strict.',
        sql: `SELECT s.shipment_id,
       s.batch_code,
       c.max_excursion_min,
       b.observed_breach_min,
       CASE
         WHEN b.observed_breach_min > c.max_excursion_min THEN 'PENALTY_DUE'
         ELSE 'CLEAR'
       END AS claim_status,
       CASE
         WHEN b.observed_breach_min > c.max_excursion_min
         THEN ROUND(s.contract_value_idr * (c.penalty_rate_pct / 100.0))
         ELSE 0
       END AS penalty_idr
FROM shipments s
JOIN sla_contracts c ON c.shipment_id = s.shipment_id
LEFT JOIN breach_summaries b ON b.shipment_id = s.shipment_id
WHERE s.shipment_id = '${shipment.id}';`,
        columns: [
          'shipment_id',
          'batch_code',
          'safe_limit',
          'excursion_min',
          'claim_status',
          'penalty_idr',
        ],
        rows: [
          {
            shipment_id: shipment.id,
            batch_code: shipment.batchCode,
            safe_limit: `${shipment.maxExcursionMin} min`,
            excursion_min: `${shipment.actualBreachMinutes} min`,
            claim_status: isBreach ? 'PENALTY_DUE' : 'CLEAR',
            penalty_idr: formatIdr(claimAmount),
          },
        ],
      }
    }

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
    if (isEn) {
      return {
        title: 'Relational Constraints & Foreign Keys',
        rationale:
          'SQL constraints block invalid temperature ranges at insert time and prevent checkpoint handover logs from being deleted while a shipment record exists.',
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
        columns: ['table_name', 'primary_key', 'guardrail', 'purpose'],
        rows: [
          {
            table_name: 'shipments',
            primary_key: 'shipment_id',
            guardrail: 'CHECK (min_temp_c < max_temp_c)',
            purpose: 'Stores batch metadata and contract value',
          },
          {
            table_name: 'custody_handovers',
            primary_key: 'handover_id',
            guardrail: 'ON DELETE RESTRICT',
            purpose: 'Locks officer sign-off history per checkpoint',
          },
        ],
      }
    }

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

  if (isEn) {
    const rowsEn = shipment.handovers.map((h, idx) => {
      if (idx === 0) {
        return {
          seq: h.seq,
          checkpoint: h.facilityEn,
          time: h.displayTime,
          officer: h.officer,
          leg_minutes: 'Origin',
          seal: h.sealVerified ? 'Intact' : 'Broken',
        }
      }
      const prevMs = Date.parse(shipment.handovers[idx - 1].recordedAt)
      const currMs = Date.parse(h.recordedAt)
      const diffMin = Math.round((currMs - prevMs) / 60000)
      return {
        seq: h.seq,
        checkpoint: h.facilityEn,
        time: h.displayTime,
        officer: h.officer,
        leg_minutes: `${diffMin} min`,
        seal: h.sealVerified ? 'Intact' : 'Broken',
      }
    })

    return {
      title: 'Checkpoint Transit Duration via LAG()',
      rationale:
        'Using the SQL LAG() window function, we calculate exact transit minutes between consecutive checkpoints and spot where a box seal was broken.',
      sql: `SELECT checkpoint_seq AS seq,
       facility_name AS checkpoint,
       recorded_at AS time,
       officer_name AS officer,
       TIMESTAMPDIFF(
         MINUTE,
         LAG(recorded_at) OVER (
           PARTITION BY shipment_id ORDER BY checkpoint_seq
         ),
         recorded_at
       ) AS leg_minutes,
       seal_verified AS seal
FROM custody_handovers
WHERE shipment_id = '${shipment.id}'
ORDER BY checkpoint_seq;`,
      columns: ['seq', 'checkpoint', 'time', 'officer', 'leg_minutes', 'seal'],
      rows: rowsEn,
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

export function runMongoScenario(shipmentId, scenarioKey, lang = 'id') {
  const shipment = getShipmentById(shipmentId)
  const isEn = lang === 'en'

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
      title: isEn
        ? `Raw Sensor Document (${shipment.sensorFirmware})`
        : `Contoh Data Mentah dari Alat Sensor (${shipment.sensorFirmware})`,
      rationale: isEn
        ? 'Why MongoDB here? Older boxes (v1.2) only emit flat temperature readings, whereas newer boxes (v2.4) send nested door-reed and fault arrays. MongoDB stores both payload shapes in one collection without sparse NULL columns.'
        : 'Kenapa bagian ini pakai MongoDB? Karena boks lama (v1.2) cuma kirim angka suhu biasa, sedangkan boks baru (v2.4) kirim data pintu dan kode error mesin. MongoDB bisa langsung menyimpan dua bentuk data yang berbeda ini tanpa bikin tabel berantakan.',
      pipelineCode: isEn
        ? `// Query sensor readings exceeding safe temperature or reporting fault codes
db.sensor_telemetry.find({
  shipment_id: "${shipment.id}",
  $or: [
    { "metrics.probe_air_c": { $gt: ${shipment.maxTempC} } },
    { temp_c: { $gt: ${shipment.maxTempC} } },
    { "diagnostics.fault_codes.0": { $exists: true } }
  ]
}).sort({ sampled_at: 1 });`
        : `// Mencari catatan sensor yang suhunya lewat batas atau ada error mesin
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

  if (isEn) {
    return {
      title: 'Telemetry Excursion Summary',
      rationale:
        'Cooling boxes stream telemetry continuously along the route. A single MongoDB aggregation pipeline normalizes v1.2 and v2.4 fields to surface peak temperatures and breach counts.',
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
      min_temp_c: { $min: "$temp_c" },
      max_temp_c: { $max: "$temp_c" },
      avg_temp_c: { $round: [{ $avg: "$temp_c" }, 1] },
      breach_samples: { $sum: { $cond: ["$is_breach", 1, 0] } }
  }}
]);`,
      result: {
        _id: shipment.id,
        cooling_unit: shipment.unitId,
        firmware: shipment.sensorFirmware,
        safe_band_c: [shipment.minTempC, shipment.maxTempC],
        min_temp_c: Math.min(...temps),
        max_temp_c: Math.max(...temps),
        avg_temp_c: avgTemp,
        breach_samples: breachPoints.length,
        total_excursion_min: shipment.actualBreachMinutes,
        fault_codes: allFaults,
      },
    }
  }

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
