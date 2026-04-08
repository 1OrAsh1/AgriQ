import { useMemo, useState } from 'react'
import type { Pile, Sensor, SensorLayer } from '../types'
import { formatReading } from '../lib/format'
import { readingStatus, statusColor } from '../lib/risk'
import { StatusBadge } from './StatusBadge'

const CELL = { lengthM: 50, widthM: 25 }

function layerLabel(layer: SensorLayer) {
  return layer === 'bottom' ? 'Bottom layer' : layer === 'middle' ? 'Middle layer' : 'Top layer'
}

export function SensorMap({ pile, layer }: { pile: Pile; layer: SensorLayer }) {
  const sensors = useMemo(() => pile.sensors.filter((s) => s.layer === layer), [pile.sensors, layer])
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selected: Sensor | undefined = useMemo(() => {
    if (!selectedId) return undefined
    return sensors.find((s) => s.id === selectedId)
  }, [selectedId, sensors])

  return (
    <section className="card">
      <div className="section-head">
        <div>
          <div className="section-title">Sensors • {layerLabel(layer)}</div>
          <div className="muted">Storage cell: 50m × 25m • Click a dot for details</div>
        </div>
        <div className="section-right">
          <div className="legend" aria-label="Legend">
            <span className="legend__item">
              <span className="dot dot--ok" /> OK
            </span>
            <span className="legend__item">
              <span className="dot dot--warning" /> Warning
            </span>
            <span className="legend__item">
              <span className="dot dot--critical" /> Critical
            </span>
            <span className="legend__item">
              <span className="dot dot--faulty" /> Faulty
            </span>
          </div>
        </div>
      </div>

      <div className="map-and-panel">
        <div className="map" role="group" aria-label={`Sensor positions for ${pile.name} (${layerLabel(layer)})`}>
          <svg viewBox="0 0 500 250" className="map__svg" aria-label="Sensor position map">
            <rect x="6" y="6" width="488" height="238" rx="14" className="map__cell" />

            {sensors.map((s) => {
              const x = (s.xM / CELL.lengthM) * 500
              const y = (s.yM / CELL.widthM) * 250
              const st = readingStatus(s.reading)
              const cls = ['map__sensor', statusColor(st), selectedId === s.id ? 'map__sensor--selected' : ''].join(
                ' ',
              )
              return (
                <g key={s.id}>
                  <circle
                    cx={x}
                    cy={y}
                    r={10}
                    className={cls}
                    role="button"
                    tabIndex={0}
                    aria-label={`${s.id}: ${formatReading(s.reading)}`}
                    onClick={() => setSelectedId(s.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedId(s.id)
                    }}
                  />
                  <text x={x} y={y + 26} textAnchor="middle" className="map__label">
                    {s.id}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <aside className="panel" aria-label="Selected sensor details">
          <div className="panel__title">Selected sensor</div>

          {!selected ? (
            <div className="panel__empty muted">Select a sensor dot to see its current reading.</div>
          ) : (
            <div className="panel__content">
              <div className="panel__row">
                <div className="panel__sensor-id">{selected.id}</div>
                {(() => {
                  const st = readingStatus(selected.reading)
                  return st === 'Faulty' ? <StatusBadge status="Faulty" /> : <StatusBadge status={st} />
                })()}
              </div>

              <div className="panel__kv">
                <div className="muted">Reading</div>
                <div className="reading">{formatReading(selected.reading)}</div>
              </div>

              {selected.reading.note && readingStatus(selected.reading) !== 'Faulty' ? (
                <div className="panel__note">{selected.reading.note}</div>
              ) : null}
            </div>
          )}
        </aside>
      </div>
    </section>
  )
}

