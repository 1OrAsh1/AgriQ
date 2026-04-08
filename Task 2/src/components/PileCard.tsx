import type { Pile } from '../types'
import { formatReading } from '../lib/format'
import { StatusBadge } from './StatusBadge'

export function PileCard({
  pile,
  selected,
  onSelect,
}: {
  pile: Pile
  selected: boolean
  onSelect: () => void
}) {
  return (
    <button
      type="button"
      className={['card', 'pile-card', selected ? 'card--selected' : ''].join(' ')}
      onClick={onSelect}
    >
      <div className="pile-card__top">
        <div className="pile-card__name">{pile.name}</div>
        <StatusBadge status={pile.status} />
      </div>

      <div className="pile-card__reading">
        <div className="muted">Typical sensors</div>
        <div className="reading">{formatReading(pile.typicalReading)}</div>
      </div>
    </button>
  )
}

