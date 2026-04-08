import type { PileStatus, SensorReading } from '../types'

export type ReadingStatus = 'OK' | 'Warning' | 'Critical' | 'Faulty'

export function readingStatus(r: SensorReading): ReadingStatus {
  const note = r.note?.toLowerCase() ?? ''

  if (note.includes('erratic') || note.includes('fault')) {
    return 'Faulty'
  }

  const t = r.tempC
  const m = r.moisturePct

  if (t === undefined && m === undefined) return 'Faulty'

  const tempLevel: PileStatus =
    t !== undefined && t > 45 ? 'Critical' : t !== undefined && t >= 30 ? 'Warning' : 'OK'
  const moistLevel: PileStatus =
    m !== undefined && m > 17 ? 'Critical' : m !== undefined && m >= 14 ? 'Warning' : 'OK'

  if (tempLevel === 'Critical' || moistLevel === 'Critical') return 'Critical'

  if (tempLevel === 'Warning' && moistLevel === 'Warning') return 'Warning'

  if (tempLevel === 'Warning' || moistLevel === 'Warning') return 'Warning'
  return 'OK'
}

export function statusColor(status: PileStatus | ReadingStatus) {
  switch (status) {
    case 'OK':
      return 'status--ok'
    case 'Warning':
      return 'status--warning'
    case 'Critical':
      return 'status--critical'
    case 'Faulty':
      return 'status--faulty'
    default:
      return 'status--ok'
  }
}

