export type PileStatus = 'OK' | 'Warning' | 'Critical'
export type SensorLayer = 'bottom' | 'middle' | 'top'

export type SensorReading = {
  tempC?: number
  moisturePct?: number
  note?: string
}

export type Sensor = {
  id: string // e.g. "S01"
  layer: SensorLayer
  xM: number // 0..50
  yM: number // 0..25
  reading: SensorReading
}

export type Pile = {
  id: string
  name: string
  status: PileStatus
  typicalReading: { tempC: number; moisturePct: number }
  sensors: Sensor[]
}

export type Site = {
  id: string
  name: string
  address: string
  piles: Pile[]
}

export type AlertSeverity = 'Warning' | 'Critical'
export type AlertType = 'Hot spot' | 'High Moisture' | 'Combined Risk' | 'Faulty Sensor'

export type Alert = {
  id: string
  severity: AlertSeverity
  type: AlertType
  pileId: string
  pileName: string
  sensors: string[]
  current: SensorReading
  message: string
  action: string
}

