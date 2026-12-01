export type Role = "cliente" | "tecnico" | "admin"
export type Row = Record<string, string>
export type Collection = {
  label: string
  entity: string
  fields: string[]
  rows: Row[]
}
export type EditState = {
  key: string
  row: Row
  mode: string
}
