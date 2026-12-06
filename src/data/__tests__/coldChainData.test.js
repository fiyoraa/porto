import { describe, expect, it } from 'vitest'
import {
  COLDCHAIN_SHIPMENTS,
  runMongoScenario,
  runSqlScenario,
} from '../coldChainData.js'

describe('coldChainData engine', () => {
  it('provides 3 pharmaceutical shipments without em-dashes', () => {
    expect(COLDCHAIN_SHIPMENTS).toHaveLength(3)
    expect(JSON.stringify(COLDCHAIN_SHIPMENTS)).not.toContain('—')
  })

  it('computes SQL LAG() menit_perjalanan and denda_idr accurately per shipment', () => {
    const lagAudit = runSqlScenario('SHP-2041', 'custody_lag')
    expect(lagAudit.sql).toContain('LAG(')
    expect(lagAudit.rows[0].menit_perjalanan).toBe('Titik Awal')
    expect(lagAudit.rows[1].menit_perjalanan).toMatch(/\d+ menit/)

    const breachSla = runSqlScenario('SHP-2041', 'sla_exposure')
    expect(breachSla.rows[0].status_klaim).toBe('KENA DENDA')
    expect(breachSla.rows[0].denda_idr).toContain('72.750.000')

    const safeSla = runSqlScenario('SHP-2044', 'sla_exposure')
    expect(safeSla.rows[0].status_klaim).toBe('AMAN')
    expect(safeSla.rows[0].denda_idr).toBe('Rp 0')
  })

  it('aggregates MongoDB excursion metrics and exposes polymorphic v1.2 vs v2.4 sensor JSON', () => {
    const aggBreach = runMongoScenario('SHP-2041', 'excursion_pipeline')
    expect(aggBreach.pipelineCode).toContain('$group')
    expect(aggBreach.result.titik_lewat_batas).toBeGreaterThan(0)
    expect(aggBreach.result.total_menit_kepanasan).toBe(35)
    expect(aggBreach.result.suhu_tertinggi_c).toBeGreaterThan(8)

    const poly = runMongoScenario('SHP-2044', 'polymorphic_payload')
    expect(poly.sampleDocument.firmware).toBe('v1.2')
  })
})
