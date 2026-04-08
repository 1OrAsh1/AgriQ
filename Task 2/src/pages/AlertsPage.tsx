import { activeAlerts, mockSite } from '../data/mock'
import { formatReading } from '../lib/format'
import { StatusBadge } from '../components/StatusBadge'
import type { Alert } from '../types'

function severityOrder(s: Alert['severity']) {
  return s === 'Critical' ? 0 : 1
}

/** Combined Risk (and other types) before Faulty Sensor — same severity. */
function typeOrder(t: Alert['type']) {
  return t === 'Faulty Sensor' ? 1 : 0
}

export function AlertsPage() {
  const alerts = [...activeAlerts].sort((a, b) => {
    const bySeverity = severityOrder(a.severity) - severityOrder(b.severity)
    if (bySeverity !== 0) return bySeverity
    const byType = typeOrder(a.type) - typeOrder(b.type)
    if (byType !== 0) return byType
    return a.pileName.localeCompare(b.pileName)
  })

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="page-title">Alerts</div>
          <div className="muted">Active alerts across {mockSite.name}. Prioritize Critical first.</div>
        </div>
        <div className="page-head__right">
          <div className="pill">
            <span className="pill__label">Active</span>
            <span className="pill__value">{alerts.length}</span>
          </div>
        </div>
      </div>

      <div className="alert-list" role="list" aria-label="Active alerts">
        {alerts.map((a) => (
          <div key={a.id} role="listitem" className={['card', 'alert-card', a.severity === 'Critical' ? 'alert--critical' : ''].join(' ')}>
            <div className="alert-card__top">
              <div className="alert-card__title">
                <span className="alert-card__pile">{a.pileName}</span>
                <span className="muted">•</span>
                <span className="alert-card__type">{a.type}</span>
              </div>
              <StatusBadge status={a.severity} />
            </div>

            <div className="alert-card__grid">
              <div className="alert-card__block">
                <div className="muted">Sensors involved</div>
                <div className="mono">{a.sensors.join(', ')}</div>
              </div>
              <div className="alert-card__block">
                <div className="muted">Current reading</div>
                <div className="reading">{formatReading(a.current)}</div>
              </div>
            </div>

            <div className="alert-card__message">{a.message}</div>

            <div className="alert-card__action">
              <div className="muted">What to do next</div>
              <div className="action-text">{a.action}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

