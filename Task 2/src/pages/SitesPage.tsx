import { useMemo, useState } from 'react'
import type { Pile, SensorLayer } from '../types'
import { mockSite } from '../data/mock'
import { PileCard } from '../components/PileCard'
import { LayerTabs } from '../components/LayerTabs'
import { SensorMap } from '../components/SensorMap'

export function SitesPage() {
  const [selectedPileId, setSelectedPileId] = useState<string>(mockSite.piles[0]?.id ?? '')
  const [layer, setLayer] = useState<SensorLayer>('bottom')

  const selectedPile: Pile | undefined = useMemo(
    () => mockSite.piles.find((p) => p.id === selectedPileId) ?? mockSite.piles[0],
    [selectedPileId],
  )

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <div className="page-title">Sites</div>
          <div className="muted">{mockSite.address}</div>
        </div>
      </div>

      <section className="grid">
        <div className="card">
          <div className="section-title">Storage site • {mockSite.name}</div>
          <div className="muted">Select a pile to view its sensor balls.</div>

          <div className="pile-grid" role="list" aria-label="Piles">
            {mockSite.piles.map((pile) => (
              <div key={pile.id} role="listitem">
                <PileCard
                  pile={pile}
                  selected={pile.id === selectedPileId}
                  onSelect={() => setSelectedPileId(pile.id)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="stack">
          {!selectedPile ? null : (
            <>
              <div className="card selected-pile-banner" role="status" aria-label="Selected pile">
                <div className="selected-pile-banner__label muted">Selected pile</div>
                <div className="selected-pile-banner__value">{selectedPile.name}</div>
              </div>
              <LayerTabs value={layer} onChange={setLayer} />
              <SensorMap pile={selectedPile} layer={layer} />
            </>
          )}
        </div>
      </section>
    </div>
  )
}

