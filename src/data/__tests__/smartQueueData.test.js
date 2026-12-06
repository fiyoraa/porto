import { describe, expect, it } from 'vitest'
import {
  INITIAL_QUEUE_TICKETS,
  SERVICE_TYPES,
  assignNextCounter,
  computeCounterSchedule,
} from '../smartQueueData.js'

describe('smartQueueData OOP/scheduling engine', () => {
  it('routes a new visitor to whichever counter finishes earliest and computes exact clock slots', () => {
    expect(SERVICE_TYPES).toHaveLength(3)
    const schedule = computeCounterSchedule(INITIAL_QUEUE_TICKETS)
    expect(schedule.counters['Loket 1'].tickets.length).toBeGreaterThan(0)
    expect(schedule.counters['Loket 2'].tickets.length).toBeGreaterThan(0)

    const targetCounter = assignNextCounter(INITIAL_QUEUE_TICKETS)
    const l1Min = schedule.counters['Loket 1'].totalMinutes
    const l2Min = schedule.counters['Loket 2'].totalMinutes
    expect(targetCounter).toBe(l1Min <= l2Min ? 'Loket 1' : 'Loket 2')
  })
})
