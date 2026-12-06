const idrFormatter = new Intl.NumberFormat('id-ID')

function formatIdr(amount) {
  return `Rp ${idrFormatter.format(amount)}`
}

export const COLDCHAIN_SHIPMENTS = [
  {
    id: 'SHP-2041',
    productName: 'Vaksin Hepatitis B Rekombinan',
    batchCode: 'BIO-HB-2611A',
    route: 'Palembang → Bakauheni → Jakarta',
    unitId: 'CRU-09',
    sensorFirmware: 'v2.4',
    minTempC: 2.0,
    maxTempC: 8.0,
    maxExcursionMin: 15,
    contractValueIdr: 485000000,
    penaltyRatePct: 15,
    samplingIntervalMin: 5,
    statusBadge: 'SLA Breach',
    statusTone: 'breach',
    summaryNote:
      'Suhu naik ke 9,6°C selama 35 menit saat antre muat kapal di Pelabuhan Bakauheni akibat segel pintu terbuka dan tekanan kompresor turun.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Distribusi Palembang',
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
        facility: 'Dermaga Eksekutif Bakauheni',
        recordedAt: '2026-11-18T13:05:00Z',
        displayTime: '13:05 WIB',
        officer: 'A. Hidayat',
        sealVerified: false,
      },
      {
        seq: 4,
        facility: 'Instalasi Farmasi Jakarta Timur',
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
    productName: 'Insulin Glargine Injeksi',
    batchCode: 'INS-GL-2611C',
    route: 'Palembang → RS Rujukan Jambi',
    unitId: 'CRU-04',
    sensorFirmware: 'v1.2',
    minTempC: 2.0,
    maxTempC: 8.0,
    maxExcursionMin: 15,
    contractValueIdr: 310000000,
    penaltyRatePct: 12,
    samplingIntervalMin: 5,
    statusBadge: 'Compliant',
    statusTone: 'ok',
    summaryNote:
      'Seluruh titik pembacaan sensor generasi lama (v1.2) stabil di rentang 4,1°C–5,6°C sepanjang jalur darat Lintas Timur.',
    handovers: [
      {
        seq: 1,
        facility: 'Gudang Distribusi Palembang',
        recordedAt: '2026-11-20T07:00:00Z',
        displayTime: '07:00 WIB',
        officer: 'R. Pratama',
        sealVerified: true,
      },
      {
        seq: 2,
        facility: 'Pos Pemeriksaan Sungai Lilin',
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
    productName: 'Reagen Diagnostik Molekuler PCR',
    batchCode: 'RGN-PCR-2611F',
    route: 'Palembang → Lab Kesehatan Lampung',
    unitId: 'CRU-12',
    sensorFirmware: 'v2.4',
    minTempC: -25.0,
    maxTempC: -15.0,
    maxExcursionMin: 10,
    contractValueIdr: 620000000,
    penaltyRatePct: 20,
    samplingIntervalMin: 5,
    statusBadge: 'Telemetry Warning',
    statusTone: 'warn',
    summaryNote:
      'Sensor v2.4 mencatat peringatan getaran relay kompresor cadangan di -16,4°C, namun suhu tidak pernah melewati batas atas -15,0°C sehingga klaim SLA tetap Rp 0.',
    handovers: [
      {
        seq: 1,
        facility: 'Fasilitas Cryo Palembang',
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
        facility: 'Lab Diagnostik Bandar Lampung',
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
      title: 'Kalkulasi Eksposur Klaim SLA (JOIN 3 Tabel ACID)',
      rationale:
        'Nilai kontrak, batas toleransi durasi, dan nominal penalti wajib berada di database relasional bertransaksi ACID agar perhitungan klaim audit tidak pernah selisih.',
      sql: `SELECT s.shipment_id,
       s.batch_code,
       c.max_excursion_min,
       b.observed_breach_min,
       CASE
         WHEN b.observed_breach_min > c.max_excursion_min THEN 'BREACH'
         ELSE 'COMPLIANT'
       END AS sla_status,
       CASE
         WHEN b.observed_breach_min > c.max_excursion_min
         THEN ROUND(s.contract_value_idr * (c.penalty_rate_pct / 100.0))
         ELSE 0
       END AS claim_idr
FROM shipments s
JOIN sla_contracts c ON c.shipment_id = s.shipment_id
LEFT JOIN breach_summaries b ON b.shipment_id = s.shipment_id
WHERE s.shipment_id = '${shipment.id}';`,
      columns: [
        'shipment_id',
        'batch_code',
        'allowed_min',
        'observed_min',
        'sla_status',
        'claim_idr',
      ],
      rows: [
        {
          shipment_id: shipment.id,
          batch_code: shipment.batchCode,
          allowed_min: `${shipment.maxExcursionMin}m`,
          observed_min: `${shipment.actualBreachMinutes}m`,
          sla_status: isBreach ? 'BREACH' : 'COMPLIANT',
          claim_idr: formatIdr(claimAmount),
        },
      ],
    }
  }

  if (scenarioKey === 'schema_ddl') {
    return {
      title: 'Skema Relasional & Kunci Asing (Strict Referential Integrity)',
      rationale:
        'Setiap catatan serah-terima gudang dikunci dengan FOREIGN KEY ON DELETE RESTRICT dan CHECK constraint suhu agar tidak ada rekam audit yatim.',
      sql: `CREATE TABLE shipments (
  shipment_id        VARCHAR(12) PRIMARY KEY,
  batch_code         VARCHAR(24) NOT NULL UNIQUE,
  unit_id            VARCHAR(10) NOT NULL,
  min_temp_c         DECIMAL(4,1) NOT NULL,
  max_temp_c         DECIMAL(4,1) NOT NULL,
  contract_value_idr BIGINT NOT NULL,
  CONSTRAINT chk_temp_band CHECK (min_temp_c < max_temp_c)
);

CREATE TABLE custody_handovers (
  handover_id   BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  shipment_id   VARCHAR(12) NOT NULL
                REFERENCES shipments(shipment_id) ON DELETE RESTRICT,
  checkpoint_seq SMALLINT NOT NULL,
  facility_name  VARCHAR(80) NOT NULL,
  recorded_at    TIMESTAMPTZ NOT NULL,
  seal_verified  BOOLEAN NOT NULL,
  UNIQUE (shipment_id, checkpoint_seq)
);`,
      columns: ['table_name', 'primary_key', 'constraint_rule', 'purpose'],
      rows: [
        {
          table_name: 'shipments',
          primary_key: 'shipment_id',
          constraint_rule: 'CHECK (min_temp_c < max_temp_c)',
          purpose: 'Kontrak pengiriman & rentang suhu legal',
        },
        {
          table_name: 'custody_handovers',
          primary_key: 'handover_id',
          constraint_rule: 'FK shipment_id ON DELETE RESTRICT',
          purpose: 'Rantai serah-terima pos pemeriksaan',
        },
        {
          table_name: 'sla_contracts',
          primary_key: 'contract_id',
          constraint_rule: 'UNIQUE (shipment_id)',
          purpose: 'Aturan penalti & batas menit eksposur',
        },
      ],
    }
  }

  // Default: custody_lag (Window Function LAG)
  const rows = shipment.handovers.map((h, idx) => {
    if (idx === 0) {
      return {
        seq: h.seq,
        facility: h.facility,
        time: h.displayTime,
        officer: h.officer,
        leg_minutes: '— (Origin)',
        seal: h.sealVerified ? 'VERIFIED' : 'BROKEN',
      }
    }
    const prevMs = Date.parse(shipment.handovers[idx - 1].recordedAt)
    const currMs = Date.parse(h.recordedAt)
    const diffMin = Math.round((currMs - prevMs) / 60000)
    return {
      seq: h.seq,
      facility: h.facility,
      time: h.displayTime,
      officer: h.officer,
      leg_minutes: String(diffMin),
      seal: h.sealVerified ? 'VERIFIED' : 'BROKEN',
    }
  })

  return {
    title: 'Audit Rantai Serah-Terima Pos (Window Function LAG)',
    rationale:
      'Window function LAG() menghitung selisih menit antar pos pemeriksaan secara berurutan tanpa self-join yang mahal, sekaligus menandai pos tempat segel rusak.',
    sql: `SELECT checkpoint_seq AS seq,
       facility_name AS facility,
       recorded_at,
       officer_name AS officer,
       TIMESTAMPDIFF(
         MINUTE,
         LAG(recorded_at) OVER (
           PARTITION BY shipment_id ORDER BY checkpoint_seq
         ),
         recorded_at
       ) AS leg_minutes,
       seal_verified
FROM custody_handovers
WHERE shipment_id = '${shipment.id}'
ORDER BY checkpoint_seq;`,
    columns: ['seq', 'facility', 'time', 'officer', 'leg_minutes', 'seal'],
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
      title: `Dokumen Sensor Polimorfik (Firmware ${shipment.sensorFirmware})`,
      rationale:
        'Armada lama (v1.2) hanya mengirim suhu & kelembapan datar, sedangkan unit baru (v2.4) mengirim objek bersarang probe ganda dan array kode fault. Di MongoDB keduanya masuk ke koleksi yang sama tanpa kolom NULL atau migrasi skema.',
      pipelineCode: `// Query fleksibel lintas versi firmware v1.2 & v2.4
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

  // Default: excursion_pipeline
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
    title: 'Agregasi Deteksi Pelanggaran Suhu ($match → $group)',
    rationale:
      'Ribuan pembacaan sensor IoT dipadatkan langsung di sisi MongoDB menggunakan pipeline agregasi untuk menghitung suhu puncak, jumlah titik pelanggaran, dan daftar kode gangguan mesin.',
    pipelineCode: `db.sensor_telemetry.aggregate([
  { $match: { shipment_id: "${shipment.id}" } },
  { $project: {
      temp_c: { $ifNull: ["$metrics.probe_air_c", "$temp_c"] },
      faults: { $ifNull: ["$diagnostics.fault_codes", []] },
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
      peak_temp_c: { $max: "$temp_c" },
      avg_temp_c: { $ round: [{ $avg: "$temp_c" }, 1] },
      breach_samples: { $sum: { $cond: ["$is_breach", 1, 0] } }
  }}
]);`,
    result: {
      _id: shipment.id,
      unit_id: shipment.unitId,
      firmware: shipment.sensorFirmware,
      safe_band_c: [shipment.minTempC, shipment.maxTempC],
      min_temp_c: Math.min(...temps),
      peak_temp_c: Math.max(...temps),
      avg_temp_c: avgTemp,
      breach_samples: breachPoints.length,
      estimated_breach_min: shipment.actualBreachMinutes,
      distinct_fault_codes: allFaults,
    },
  }
}
