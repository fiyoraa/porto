export const SERVICE_TYPES = [
  {
    id: 'quick',
    label: 'Ambil Berkas / Obat Cepat',
    labelEn: 'Quick Pickup / Document',
    minutes: 10,
    note: 'Urusan singkat tanpa konsultasi panjang',
    noteEn: 'Brief counter handoff without consultation',
  },
  {
    id: 'consult',
    label: 'Konsultasi Biasa',
    labelEn: 'Standard Consultation',
    minutes: 20,
    note: 'Tanya jawab dan pengecekan standar',
    noteEn: 'Regular Q&A and standard check',
  },
  {
    id: 'full',
    label: 'Pemeriksaan Lengkap',
    labelEn: 'Comprehensive Check',
    minutes: 35,
    note: 'Butuh penanganan menyeluruh lebih lama',
    noteEn: 'Full multi-step review and handling',
  },
]

export class QueueTicket {
  constructor({ code, visitorName, serviceId }) {
    const found = SERVICE_TYPES.find((s) => s.id === serviceId) ?? SERVICE_TYPES[1]
    this.code = code
    this.visitorName = visitorName
    this.serviceId = found.id
    this.serviceLabel = found.label
    this.serviceLabelEn = found.labelEn
    this.minutes = found.minutes
  }
}

const BASE_START_MINUTES = 9 * 60 // 09:00 WIB

function formatClock(totalMin) {
  const hrs = String(Math.floor(totalMin / 60)).padStart(2, '0')
  const mins = String(totalMin % 60).padStart(2, '0')
  return `${hrs}:${mins}`
}

export const INITIAL_QUEUE_TICKETS = [
  new QueueTicket({ code: 'A-101', visitorName: 'Dimas Pratama', serviceId: 'full' }),
  new QueueTicket({ code: 'A-102', visitorName: 'Siti Rahma', serviceId: 'quick' }),
  new QueueTicket({ code: 'A-103', visitorName: 'Bagas Wijaya', serviceId: 'consult' }),
  new QueueTicket({ code: 'A-104', visitorName: 'Nadia Putri', serviceId: 'quick' }),
  new QueueTicket({ code: 'A-105', visitorName: 'Rizky Akbar', serviceId: 'consult' }),
]

export function computeCounterSchedule(tickets) {
  const counters = {
    'Loket 1': { totalMinutes: 0, tickets: [] },
    'Loket 2': { totalMinutes: 0, tickets: [] },
  }

  let singleLineCursor = 0
  let singleLineWaitSum = 0
  let smartWaitSum = 0

  for (const raw of tickets) {
    const ticket = raw instanceof QueueTicket ? raw : new QueueTicket(raw)
    const targetName =
      counters['Loket 1'].totalMinutes <= counters['Loket 2'].totalMinutes
        ? 'Loket 1'
        : 'Loket 2'
    const bucket = counters[targetName]
    const waitMin = bucket.totalMinutes
    const startClock = formatClock(BASE_START_MINUTES + waitMin)
    const endClock = formatClock(BASE_START_MINUTES + waitMin + ticket.minutes)

    bucket.tickets.push({
      code: ticket.code,
      visitorName: ticket.visitorName,
      serviceId: ticket.serviceId,
      serviceLabel: ticket.serviceLabel,
      serviceLabelEn: ticket.serviceLabelEn,
      minutes: ticket.minutes,
      waitMinutes: waitMin,
      startClock,
      endClock,
    })

    bucket.totalMinutes += ticket.minutes
    smartWaitSum += waitMin
    singleLineWaitSum += singleLineCursor
    singleLineCursor += ticket.minutes
  }

  const count = Math.max(tickets.length, 1)
  const avgSmartWait = Math.round(smartWaitSum / count)
  const avgSingleLineWait = Math.round(singleLineWaitSum / count)

  return {
    counters,
    avgSmartWait,
    avgSingleLineWait,
    savedMinutesPerPerson: Math.max(avgSingleLineWait - avgSmartWait, 0),
  }
}

export function assignNextCounter(tickets) {
  const { counters } = computeCounterSchedule(tickets)
  return counters['Loket 1'].totalMinutes <= counters['Loket 2'].totalMinutes
    ? 'Loket 1'
    : 'Loket 2'
}
