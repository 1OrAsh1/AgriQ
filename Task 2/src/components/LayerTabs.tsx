import type { SensorLayer } from '../types'

const layers: Array<{ id: SensorLayer; label: string; }> = [
  { id: 'bottom', label: 'Bottom layer' },
  { id: 'middle', label: 'Middle layer' },
  { id: 'top', label: 'Top layer' },
]

export function LayerTabs({
  value,
  onChange,
}: {
  value: SensorLayer
  onChange: (layer: SensorLayer) => void
}) {
  return (
    <div className="tabs" role="tablist" aria-label="Sensor layers">
      {layers.map((l) => (
        <button
          key={l.id}
          type="button"
          role="tab"
          aria-selected={value === l.id}
          className={['tab', value === l.id ? 'tab--active' : ''].join(' ')}
          onClick={() => onChange(l.id)}
        >
          <div className="tab__label">{l.label}</div>
        </button>
      ))}
    </div>
  )
}

