import type { PileStatus } from '../types'
import { statusColor } from '../lib/risk'

export function StatusBadge({
  status,
  size = 'md',
}: {
  status: PileStatus | 'Faulty'
  size?: 'sm' | 'md'
}) {
  return (
    <span className={['badge', statusColor(status), size === 'sm' ? 'badge--sm' : ''].join(' ')}>
      {status}
    </span>
  )
}

