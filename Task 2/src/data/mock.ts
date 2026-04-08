import type { Alert, Pile, Sensor, SensorLayer, Site } from '../types'

const CELL = { lengthM: 50, widthM: 25 }

function sensorId(n: number) {
  return `S${String(n).padStart(2, '0')}`
}

function layerForIndex(indx: number): SensorLayer {
  if (indx <= 10) return 'bottom'
  if (indx <= 20) return 'middle'
  return 'top'
}

function generateSensors(typical: { tempC: number; moisturePct: number }): Sensor[] {
  // Place sensors in a simple grid pattern that fits 50m x 25m.
  // Operators usually want “where in the pile” more than precise coordinates.
  const sensors: Sensor[] = []

  const cols = 5
  const rows = 2
  const paddingX = 5
  const paddingY = 4
  const xStep = (CELL.lengthM - paddingX * 2) / (cols - 1)
  const yStep = (CELL.widthM - paddingY * 2) / (rows - 1)

  for (let i = 1; i <= 30; i++) {
    const layer = layerForIndex(i)
    const layerIndex = i - (layer === 'bottom' ? 1 : layer === 'middle' ? 11 : 21) // 0..9
    const col = layerIndex % cols
    const row = Math.floor(layerIndex / cols) % rows

    sensors.push({
      id: sensorId(i),
      layer,
      xM: paddingX + col * xStep,
      yM: paddingY + row * yStep,
      reading: { ...typical },
    })
  }
  return sensors
}

function applyOverrides(
  pile: Pile,
  overrides: Array<{ ids: string[]; reading: { tempC?: number; moisturePct?: number; note?: string } }>,
) {
  for (const o of overrides) {
    for (const id of o.ids) {
      const s = pile.sensors.find((x) => x.id === id)
      if (!s) continue
      s.reading = { ...s.reading, ...o.reading }
    }
  }
}

function range(from: number, to: number) {
  const out: number[] = []
  for (let i = from; i <= to; i++) out.push(i)
  return out
}

function ids(from: number, to: number) {
  return range(from, to).map(sensorId)
}

const emekNorth: Pile = {
  id: 'emek-north',
  name: 'Emek North',
  status: 'OK',
  typicalReading: { tempC: 21, moisturePct: 12.5 },
  sensors: generateSensors({ tempC: 21, moisturePct: 12.5 }),
}

const emekSouth: Pile = {
  id: 'emek-south',
  name: 'Emek South',
  status: 'Warning',
  typicalReading: { tempC: 28, moisturePct: 13.2 },
  sensors: generateSensors({ tempC: 28, moisturePct: 13.2 }),
}
applyOverrides(emekSouth, [
  {
    ids: ids(1, 4),
    reading: { tempC: 44, moisturePct: 16.1, note: 'Bottom-layer hotspot cluster' },
  },
])

const emekEast: Pile = {
  id: 'emek-east',
  name: 'Emek East',
  status: 'Critical',
  typicalReading: { tempC: 26, moisturePct: 13.0 },
  sensors: generateSensors({ tempC: 26, moisturePct: 13.0 }),
}
applyOverrides(emekEast, [
  {
    ids: ids(11, 15),
    reading: { tempC: 51, moisturePct: 18.4, note: 'Middle-layer critical conditions' },
  },
  {
    ids: ['S28'],
    reading: { note: 'Erratic readings (possible faulty sensor)' },
  },
])

const emekWest: Pile = {
  id: 'emek-west',
  name: 'Emek West',
  status: 'Warning',
  // Assignment table headline for “most sensors”; pile remains Warning due to S06–S08 cluster.
  typicalReading: { tempC: 35, moisturePct: 14.8 },
  sensors: generateSensors({ tempC: 35, moisturePct: 14.8 }),
}
const emekWestProblem = ids(6, 8)
const emekWestBulk = ids(1, 30).filter((id) => !emekWestProblem.includes(id))
applyOverrides(emekWest, [
  {
    ids: emekWestBulk,
    // Below warning thresholds so only the hotspot sensors stand out on the map.
    reading: { tempC: 28, moisturePct: 13 },
  },
  {
    ids: emekWestProblem,
    reading: { tempC: 39, moisturePct: 16.2, note: 'Bottom-layer elevated moisture + heat' },
  },
])

export const mockSite: Site = {
  id: 'emek-hefer',
  name: 'Emek Hefer',
  address: 'Harish 7, Emek Hefer Industrial Park, Israel',
  piles: [emekNorth, emekSouth, emekEast, emekWest],
}

export function getPileById(pileId: string) {
  return mockSite.piles.find((p) => p.id === pileId) ?? mockSite.piles[0]
}

export const activeAlerts: Alert[] = [
  {
    id: 'alert-east-critical-middle',
    severity: 'Critical',
    type: 'Combined Risk',
    pileId: emekEast.id,
    pileName: emekEast.name,
    sensors: ids(11, 15),
    current: { tempC: 51, moisturePct: 18.4 },
    message: 'Critical hotspot in the middle layer (high heat + high moisture).',
    action:
      'Act immediately: increase aeration/ventilation, inspect for internal heating, and isolate the affected zone. Increase monitoring frequency.',
  },
  {
    id: 'alert-east-faulty-sensor-s28',
    severity: 'Warning',
    type: 'Faulty Sensor',
    pileId: emekEast.id,
    pileName: emekEast.name,
    sensors: ['S28'],
    current: { note: 'Erratic readings' },
    message: 'Sensor S28 appears unstable and may be faulty.',
    action: 'Check gateway connectivity and sensor health. Do not rely on S28 alone; watch nearby sensors for confirmation.',
  },
  {
    id: 'alert-south-bottom-precritical',
    severity: 'Warning',
    type: 'Combined Risk',
    pileId: emekSouth.id,
    pileName: emekSouth.name,
    sensors: ids(1, 4),
    current: { tempC: 44, moisturePct: 16.1 },
    message: 'Bottom layer trending toward critical (high heat + elevated moisture).',
    action: 'Increase monitoring and aeration. Prioritize checking the bottom layer for a developing hotspot.',
  },
  {
    id: 'alert-west-bottom-warning',
    severity: 'Warning',
    type: 'Combined Risk',
    pileId: emekWest.id,
    pileName: emekWest.name,
    sensors: ids(6, 8),
    current: { tempC: 39, moisturePct: 16.2 },
    message: 'Localized risk in the bottom layer (elevated moisture + heat).',
    action: 'Increase monitoring. Consider drying/aeration and check for moisture ingress in that section.',
  },
]

