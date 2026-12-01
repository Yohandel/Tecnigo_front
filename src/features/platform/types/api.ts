export type ApiCategory = {
  categoriaId: number

  nombre: string

  descripcion: string | null

  activo: boolean
}

export type ApiService = {
  servicioId: number

  categoriaId: number

  nombre: string

  descripcion: string | null

  tarifaBase: number

  precioVisita: number

  activo: boolean
}

export type ApiAddress = {
  direccionId: number

  usuarioId: number

  zonaId: number

  alias: string

  calle: string

  numero: string | null

  sector: string

  referencia: string | null

  principal: boolean

  zona: {
    nombre: string

    municipio: string

    provincia: string
  }
}

export type ApiZone = {
  zonaId: number

  nombre: string

  municipio: string

  provincia: string
}

export type AddressPayload = {
  zonaId: number

  alias: string

  calle: string

  numero?: string

  sector: string

  referencia?: string

  principal: boolean
}

export type ServicePayload = Pick<
  ApiService,
  "categoriaId" | "nombre" | "descripcion" | "tarifaBase" | "precioVisita" | "activo"
>

export type ApiMessage = {
  mensaje: string
}

export type ApiMutation<T, K extends string> = ApiMessage & Record<K, T>

export type ApiUser = {
  usuarioId: number

  rolId: number

  rol: string

  nombre: string

  apellido: string

  email: string

  telefono: string | null

  activo: boolean

  fechaRegistro: string
}

export type ApiUserUpdate = ApiMessage & {
  usuarioId: number
  nombre: string
  apellido: string
  email: string
  rolId: number
}

export type ApiTechnician = {
  tecnicoId: number
  cedula?: string

  biografia: string | null

  estadoValidacion: string

  fechaValidacion: string | null

  disponible: boolean

  calificacionPromedio: number

  totalServicios: number

  usuario: {
    nombre: string

    apellido: string
  }
}

export type ApiTechnicianCreation = ApiMessage & {
  tecnicoId: number

  estadoValidacion: string
}

export type ApiTechnicianUpdate = ApiMessage & {
  tecnicoId: number

  biografia: string | null

  disponible: boolean
}

export type ApiRequest = {
  solicitudId: number

  clienteId: number

  direccionId: number

  servicioId: number

  descripcion: string

  fechaProgramada: string

  urgente: boolean

  estado: string

  motivoCancelacion: string | null

  fechaCreacion: string

  fechaCierre: string | null
}

export type ApiAssignment = {
  asignacionId: number

  solicitudId: number

  tecnicoId: number

  puntaje: number

  estado: string

  fechaOferta: string

  fechaRespuesta: string | null

  motivoRechazo: string | null
}

export type ApiQuote = {
  cotizacionId: number

  solicitudId: number

  tecnicoId: number

  manoObra: number

  materiales: number

  total: number | null

  descripcion: string | null

  estado: string

  fechaCreacion: string

  fechaRespuesta: string | null
}

export type ApiPayment = {
  pagoId: number

  cotizacionId: number

  monto: number

  metodo: string

  estado: string

  referencia: string | null

  registradoPor: number

  fechaPago: string
}

export type ApiRating = {
  calificacionId: number

  solicitudId: number

  clienteId: number

  tecnicoId: number

  puntuacion: number

  comentario: string | null

  fecha: string
}
