import { describe, expect, it } from 'vitest'
import {
  COLDCHAIN_SHIPMENTS,
  runMongoScenario,
  runSqlScenario,
} from '../coldChainData.js'

describe('coldChainData engine', () => {
  it('provides 3 pharmaceutical shipments with telemetry time-series and custody handovers', () => {
    expect(COLDCHAIN_SHIPMENTS).toHaveLength(3)
    const ids = COLDCHAIN_SHIPMENTS.map((s) => s.id)
    expect(ids).toEqual(['SHP-2041', 'SHP-2044', 'SHP-2048'])
    for (const shipment of COLDCHAIN_SHIPMENTS) {
      expect(shipment.telemetry.length).toBeGreaterThanOrEqual(6)
      expect(shipment.handovers.length).toBeGreaterThanOrEqual(3)
    }
  })

  it('computes SQL LAG() leg_minutes and SLA claim exposure accurately per shipment', () => {
    const lagAudit = runSqlScenario('SHP-2041', 'custody_lag')
    expect(lagAudit.sql).toContain('LAG(')
    expect(lagAudit.rows[0].leg_minutes).toBe('— (Origin)')
    expect(Number(lagAudit.rows[1].leg_minutes)).toBeGreaterThan(0)

    const breachSla = runSqlScenario('SHP-2041', 'sla_exposure')
    expect(breachSla.rows[0].sla_status).toBe('BREACH')
    expect(breachSla.rows[0].claim_idr).toContain('72.750.000')

    const safeSla = runSqlScenario('SHP-2044', 'sla_exposure')
    expect(safeSla.rows[0].sla_status).toBe('COMPLIANT')
    expect(safeSla.rows[0].claim_idr).toBe('Rp 0')
  })

  it('aggregates MongoDB excursion metrics and exposes polymorphic v1.2 vs v2.4 sensor JSON', () => {
    const aggBreach = runMongoScenario('SHP-2041', 'excursion_pipeline')
    expect(aggBreach.pipelineCode).toContain('$group')
    expect(aggBreach.result.breach_samples).toBeGreaterThan(0)
    expect(aggBreach.result.estimated_breach_min).toBe(35)
    expect(aggBreach.result.peak_temp_c).toBeGreaterThan(8)

    const aggSafe = runMongoScenario('SHP-2044', 'excursion_pipeline')
    expect(aggSafe.result.breach_samples).toBe(0)
    expect(aggSafe.result.estimated_breach_min).toBe(0)

    const poly = runMongoScenario('SHP-2041', 'polymorphic_payload')
    expect(poly.sampleDocument.firmware).toBe('v2.4')
    expect(poly.sampleDocument.diagnostics.fault_codes).toContain('DOOR_SEAL_OPEN')
  })
})
