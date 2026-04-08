import type { SensorReading } from '../types'
import { readingStatus } from './risk'

export function formatReading(r: SensorReading) {
  if (readingStatus(r) === 'Faulty') {
    return r.note ?? 'Unreliable reading (sensor fault suspected)'
  }

  if (r.tempC === undefined && r.moisturePct === undefined) {
    return r.note ? r.note : 'No reading'
  }
  const t = r.tempC !== undefined ? `${r.tempC}°C` : '—'
  const m = r.moisturePct !== undefined ? `${r.moisturePct}% moisture` : '—'
  return `${t} / ${m}`
}

