export interface Requirements {
  ramGb: number | null
  vramGb: number | null
  windows: number | null
  cpu: string | null
}

export interface Software {
  id: string
  name: string
  source: string
  checked: string
  minimum: Requirements
  recommended: Requirements
}