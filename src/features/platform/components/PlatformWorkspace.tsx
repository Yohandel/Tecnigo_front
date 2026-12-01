import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react"
import Swal from "sweetalert2"
import { toast } from "react-toastify"
import { Badge, Brand, Icon, Modal } from "@/components/ui"
import { card, input, primary, secondary } from "@/components/ui/styles"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { register as registerUser } from "@/features/auth/services/authApi"
import { assignmentsApi } from "@/features/assignments/services/assignmentsApi"
import { paymentsApi } from "@/features/payments/services/paymentsApi"
import { ratingsApi } from "@/features/ratings/services/ratingsApi"
import { quotesApi } from "@/features/quotes/services/quotesApi"
import { requestsApi } from "@/features/requests/services/requestsApi"
import {
  addressesApi,
  categoriesApi,
  servicesApi,
  techniciansApi,
  usersApi,
  zonesApi,
} from "@/features/platform/services/resourcesApi"
import type {
  AddressPayload,
  ApiAddress,
  ApiQuote,
  ApiCategory,
  ApiRequest,
  ApiService,
  ApiTechnician,
  ApiUser,
  ServicePayload,
} from "@/features/platform/types/api"
import type { AppRoute } from "@/app/router/types"
import type { Role } from "@/types"

type Row = Record<string, unknown>
type FormValue = string | boolean
type FormValues = Record<string, FormValue>
type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "date"
  | "datetime-local"
  | "textarea"
  | "select"
  | "checkbox"

type FieldOption = {
  value: string
  label: string
}

type FormField = {
  name: string
  label: string
  type?: FieldType
  required?: boolean
  min?: number
  max?: number
  step?: number
  minLength?: number
  maxLength?: number
  help?: string
  defaultValue?: FormValue
  options?: FieldOption[]
}

type EditorState = {
  mode: "create" | "edit"
  record: Row | null
}

type NavigationItem = {
  page: string
  label: string
  icon: string
}

type PlatformWorkspaceProps = {
  route: AppRoute
  navigate: (page: string, role?: Role) => void
}

const navigation: Record<Role, NavigationItem[]> = {
  cliente: [
    { page: "inicio", label: "Inicio", icon: "grid" },
    { page: "catalogo", label: "Explorar servicios", icon: "tool" },
    { page: "requests", label: "Mis solicitudes", icon: "file" },
    { page: "quotes", label: "Cotizaciones", icon: "file" },
    { page: "payments", label: "Mis pagos", icon: "wallet" },
    { page: "ratings", label: "Calificaciones", icon: "star" },
    { page: "addresses", label: "Mis direcciones", icon: "map" },
  ],
  tecnico: [
    { page: "inicio", label: "Inicio", icon: "grid" },
    { page: "requests", label: "Mis servicios", icon: "tool" },
    { page: "quotes", label: "Cotizaciones", icon: "file" },
    { page: "ratings", label: "Calificaciones", icon: "star" },
  ],
  admin: [
    { page: "inicio", label: "Inicio", icon: "grid" },
    { page: "users", label: "Usuarios", icon: "users" },
    { page: "technicians", label: "Técnicos", icon: "tool" },
    { page: "requests", label: "Solicitudes", icon: "file" },
    { page: "assignments", label: "Asignaciones", icon: "users" },
    { page: "quotes", label: "Cotizaciones", icon: "file" },
    { page: "payments", label: "Pagos", icon: "wallet" },
    { page: "categories", label: "Categorías", icon: "grid" },
    { page: "services", label: "Servicios", icon: "tool" },
    { page: "ratings", label: "Calificaciones", icon: "star" },
    { page: "addresses", label: "Direcciones", icon: "map" },
  ],
}

const idFields: Record<string, string> = {
  users: "usuarioId",
  technicians: "tecnicoId",
  requests: "solicitudId",
  assignments: "asignacionId",
  quotes: "cotizacionId",
  payments: "pagoId",
  ratings: "calificacionId",
  categories: "categoriaId",
  services: "servicioId",
  addresses: "direccionId",
}

const createLabels: Record<string, string> = {
  users: "Crear usuario",
  technicians: "Crear técnico",
  requests: "Crear solicitud",
  assignments: "Crear asignación",
  quotes: "Crear cotización",
  payments: "Registrar pago",
  ratings: "Crear calificación",
  categories: "Crear categoría",
  services: "Crear servicio",
  addresses: "Agregar dirección",
}

const roleOptions: FieldOption[] = [
  { value: "1", label: "Cliente" },
  { value: "2", label: "Técnico" },
  { value: "3", label: "Administrador" },
]

function toRows<T extends object>(items: T[]): Row[] {
  return items.map((item) => {
    const row: Row = {}
    for (const [key, value] of Object.entries(item)) row[key] = value
    return row
  })
}

function getEditorFields(
  page: string,
  role: Role,
  mode: EditorState["mode"],
): FormField[] {
  switch (page) {
    case "categories":
      return [
        { name: "nombre", label: "Nombre", required: true, maxLength: 100 },
        {
          name: "descripcion",
          label: "Descripción",
          type: "textarea",
          maxLength: 300,
        },
      ]
    case "services":
      return [
        { name: "nombre", label: "Nombre", required: true, maxLength: 100 },
        {
          name: "categoriaId",
          label: "Categoría",
          type: "select",
          required: true,
        },
        {
          name: "descripcion",
          label: "Descripción",
          type: "textarea",
          maxLength: 300,
        },
        {
          name: "tarifaBase",
          label: "Tarifa base",
          type: "number",
          required: true,
          min: 0,
          step: 0.01,
        },
        {
          name: "precioVisita",
          label: "Precio de visita",
          type: "number",
          required: true,
          min: 0,
          step: 0.01,
        },
        {
          name: "activo",
          label: "Activo",
          type: "checkbox",
          defaultValue: true,
        },
      ]
    case "addresses":
      return [
        ...(role === "admin" && mode === "create"
          ? [
              {
                name: "usuarioId",
                label: "Cliente",
                type: "select" as const,
                required: true,
              },
            ]
          : []),
        {
          name: "zonaId",
          label: "Zona",
          type: "select",
          required: true,
          help: "Selecciona la zona donde se encuentra esta dirección.",
        },
        { name: "alias", label: "Alias", required: true, maxLength: 50 },
        { name: "calle", label: "Calle", required: true, maxLength: 150 },
        { name: "numero", label: "Número", maxLength: 20 },
        { name: "sector", label: "Sector", required: true, maxLength: 100 },
        {
          name: "referencia",
          label: "Punto de referencia",
          type: "textarea",
          maxLength: 250,
        },
        {
          name: "principal",
          label: "Dirección principal",
          type: "checkbox",
        },
      ]
    case "users":
      if (mode === "create") {
        return [
          { name: "nombre", label: "Nombre", required: true, maxLength: 100 },
          {
            name: "apellido",
            label: "Apellido",
            required: true,
            maxLength: 100,
          },
          { name: "email", label: "Correo electrónico", type: "email", required: true },
          {
            name: "password",
            label: "Contraseña temporal",
            type: "password",
            required: true,
            minLength: 8,
            maxLength: 100,
            help: "Se registra mediante el endpoint seguro de autenticación.",
          },
          { name: "telefono", label: "Teléfono", maxLength: 30 },
        ]
      }
      return [
        {
          name: "rolId",
          label: "Rol",
          type: "select",
          required: true,
          options: roleOptions,
          help: "Para crear el perfil técnico, cambia el rol y luego registra su ficha en Técnicos.",
        },
        { name: "nombre", label: "Nombre", required: true },
        { name: "apellido", label: "Apellido", required: true },
        { name: "email", label: "Correo electrónico", type: "email", required: true },
        { name: "telefono", label: "Teléfono" },
      ]
    case "technicians":
      if (mode === "create") {
        return [
          {
            name: "tecnicoId",
            label: "Cuenta de usuario con rol Técnico",
            type: "select",
            required: true,
            help: "Primero crea el usuario y asígnale el rol Técnico en Usuarios.",
          },
          {
            name: "cedula",
            label: "Cédula",
            required: true,
            maxLength: 15,
          },
          {
            name: "biografia",
            label: "Biografía",
            type: "textarea",
            maxLength: 500,
          },
        ]
      }
      return [
        {
          name: "cedula",
          label: "Cédula",
          required: true,
          maxLength: 15,
        },
        {
          name: "biografia",
          label: "Biografía",
          type: "textarea",
          maxLength: 500,
        },
        { name: "disponible", label: "Disponible", type: "checkbox" },
      ]
    case "requests":
      if (mode === "create") {
        return [
          ...(role === "admin"
            ? [
                {
                  name: "clienteId",
                  label: "Cliente",
                  type: "select" as const,
                  required: true,
                },
              ]
            : []),
          role === "cliente"
            ? {
                name: "direccionId",
                label: "Dirección",
                type: "select",
                required: true,
                help: "Elige una de tus direcciones guardadas.",
              }
            : {
                name: "direccionId",
                label: "Dirección",
                type: "select",
                required: true,
                help: "Selecciona una dirección del cliente indicado.",
              },
          {
            name: "servicioId",
            label: "Servicio",
            type: "select",
            required: true,
          },
          {
            name: "descripcion",
            label: "Descripción",
            type: "textarea",
            required: true,
          },
          {
            name: "fechaProgramada",
            label: "Fecha programada",
            type: "datetime-local",
            required: true,
          },
          { name: "urgente", label: "Urgente", type: "checkbox" },
        ]
      }
      return [
        {
          name: "servicioId",
          label: "Servicio",
          type: "select",
          required: true,
        },
        {
          name: "descripcion",
          label: "Descripción",
          type: "textarea",
          required: true,
        },
        {
          name: "fechaProgramada",
          label: "Fecha programada",
          type: "datetime-local",
          required: true,
        },
        { name: "urgente", label: "Urgente", type: "checkbox" },
      ]
    case "assignments":
      return [
        {
          name: "solicitudId",
          label: "Solicitud",
          type: "select",
          required: true,
        },
        {
          name: "tecnicoId",
          label: "Técnico",
          type: "select",
          required: true,
        },
      ]
    case "quotes":
      return [
        {
          name: "solicitudId",
          label: "Solicitud",
          type: "select",
          required: mode === "create",
        },
        ...(role === "admin" && mode === "create"
          ? [
              {
                name: "tecnicoId",
                label: "Técnico",
                type: "select" as const,
                required: true,
              },
            ]
          : []),
        {
          name: "manoObra",
          label: "Mano de obra",
          type: "number",
          required: true,
          min: 0,
          step: 0.01,
        },
        {
          name: "materiales",
          label: "Materiales",
          type: "number",
          required: true,
          min: 0,
          step: 0.01,
        },
        {
          name: "descripcion",
          label: "Descripción",
          type: "textarea",
        },
      ]
    case "payments":
      return [
        {
          name: "cotizacionId",
          label: "Cotización",
          type: "select",
          required: true,
        },
        {
          name: "monto",
          label: "Monto",
          type: "number",
          required: true,
          min: 0.01,
          step: 0.01,
        },
        { name: "metodo", label: "Método", required: true, maxLength: 50 },
        { name: "estado", label: "Estado", required: true, maxLength: 50 },
        {
          name: "referencia",
          label: "Referencia",
          maxLength: 150,
        },
        {
          name: "fechaPago",
          label: "Fecha de pago",
          type: "datetime-local",
          required: true,
        },
      ]
    case "ratings":
      if (mode === "create") {
        return [
          {
            name: "solicitudId",
            label: "Solicitud",
            type: "select",
            required: true,
          },
          {
            name: "tecnicoId",
            label: "Técnico",
            type: "select",
            required: true,
          },
          {
            name: "puntuacion",
            label: "Puntuación (1-5)",
            type: "number",
            required: true,
            min: 1,
            max: 5,
          },
          { name: "comentario", label: "Comentario", type: "textarea" },
        ]
      }
      return [
        {
          name: "puntuacion",
          label: "Puntuación (1-5)",
          type: "number",
          required: true,
          min: 1,
          max: 5,
        },
        { name: "comentario", label: "Comentario", type: "textarea" },
      ]
    default:
      return []
  }
}

function getInitialValues(fields: FormField[], record: Row | null): FormValues {
  return Object.fromEntries(
    fields.map((field) => {
      const current = record
        ? Reflect.get(record, field.name)
        : (field.defaultValue ?? (field.type === "checkbox" ? false : ""))
      if (field.type === "checkbox") return [field.name, current === true]
      if (current === null || current === undefined) return [field.name, ""]
      const value = String(current)
      if (field.type === "datetime-local") {
        return [field.name, value.replace("Z", "").slice(0, 16)]
      }
      if (field.type === "date") return [field.name, value.slice(0, 10)]
      return [field.name, value]
    }),
  )
}

function textValue(values: FormValues, key: string): string {
  const value = values[key]
  return typeof value === "string" ? value.trim() : ""
}

function optionalTextValue(values: FormValues, key: string) {
  return textValue(values, key) || undefined
}

function numberValue(values: FormValues, key: string): number {
  const value = Number(values[key])
  if (!Number.isFinite(value)) throw new Error(`${key} debe ser un número válido.`)
  return value
}

function booleanValue(values: FormValues, key: string): boolean {
  return values[key] === true
}

function servicePayload(values: FormValues): ServicePayload {
  return {
    categoriaId: numberValue(values, "categoriaId"),
    nombre: textValue(values, "nombre"),
    descripcion: textValue(values, "descripcion"),
    tarifaBase: numberValue(values, "tarifaBase"),
    precioVisita: numberValue(values, "precioVisita"),
    activo: booleanValue(values, "activo"),
  }
}

function addressPayload(values: FormValues): AddressPayload {
  return {
    zonaId: numberValue(values, "zonaId"),
    alias: textValue(values, "alias"),
    calle: textValue(values, "calle"),
    numero: optionalTextValue(values, "numero"),
    sector: textValue(values, "sector"),
    referencia: optionalTextValue(values, "referencia"),
    principal: booleanValue(values, "principal"),
  }
}

async function createRecord(
  page: string,
  role: Role,
  token: string,
  values: FormValues,
): Promise<string> {
  switch (page) {
    case "categories":
      await categoriesApi.create(token, {
        nombre: textValue(values, "nombre"),
        descripcion: optionalTextValue(values, "descripcion"),
      })
      break
    case "services":
      await servicesApi.create(token, servicePayload(values))
      break
    case "addresses":
      await addressesApi.create(token, {
        ...(role === "admin"
          ? { usuarioId: numberValue(values, "usuarioId") }
          : {}),
        ...addressPayload(values),
      })
      break
    case "users": {
      const response = await registerUser({
        nombre: textValue(values, "nombre"),
        apellido: textValue(values, "apellido"),
        email: textValue(values, "email"),
        password: textValue(values, "password"),
        telefono: optionalTextValue(values, "telefono"),
      })
      return response.mensaje
    }
    case "technicians":
      await techniciansApi.create(token, {
        tecnicoId: numberValue(values, "tecnicoId"),
        cedula: textValue(values, "cedula"),
        biografia: optionalTextValue(values, "biografia"),
      })
      break
    case "requests":
      await requestsApi.create(token, {
        ...(role === "admin" ? { clienteId: numberValue(values, "clienteId") } : {}),
        direccionId: numberValue(values, "direccionId"),
        servicioId: numberValue(values, "servicioId"),
        descripcion: textValue(values, "descripcion"),
        fechaProgramada: textValue(values, "fechaProgramada"),
        urgente: booleanValue(values, "urgente"),
      })
      break
    case "assignments":
      await assignmentsApi.create(token, {
        solicitudId: numberValue(values, "solicitudId"),
        tecnicoId: numberValue(values, "tecnicoId"),
      })
      break
    case "quotes":
      await quotesApi.create(token, {
        solicitudId: numberValue(values, "solicitudId"),
        ...(role === "admin"
          ? { tecnicoId: numberValue(values, "tecnicoId") }
          : {}),
        manoObra: numberValue(values, "manoObra"),
        materiales: numberValue(values, "materiales"),
        descripcion: optionalTextValue(values, "descripcion"),
      })
      break
    case "payments":
      await paymentsApi.create(token, {
        cotizacionId: numberValue(values, "cotizacionId"),
        monto: numberValue(values, "monto"),
        metodo: textValue(values, "metodo"),
        estado: textValue(values, "estado"),
        referencia: optionalTextValue(values, "referencia"),
        fechaPago: textValue(values, "fechaPago"),
      })
      break
    case "ratings":
      await ratingsApi.create(token, {
        solicitudId: numberValue(values, "solicitudId"),
        tecnicoId: numberValue(values, "tecnicoId"),
        puntuacion: numberValue(values, "puntuacion"),
        comentario: optionalTextValue(values, "comentario"),
      })
      break
    default:
      throw new Error("Este módulo no permite crear registros.")
  }
  return "Registro creado correctamente."
}

async function updateRecord(
  page: string,
  token: string,
  id: number,
  values: FormValues,
): Promise<string> {
  switch (page) {
    case "categories":
      return (
        await categoriesApi.update(token, id, {
          nombre: textValue(values, "nombre"),
          descripcion: optionalTextValue(values, "descripcion"),
        })
      ).mensaje
    case "services":
      return (await servicesApi.update(token, id, servicePayload(values))).mensaje
    case "addresses":
      return (
        await addressesApi.update(token, id, addressPayload(values))
      ).mensaje
    case "users":
      return (
        await usersApi.update(token, id, {
          rolId: numberValue(values, "rolId"),
          nombre: textValue(values, "nombre"),
          apellido: textValue(values, "apellido"),
          email: textValue(values, "email"),
          telefono: optionalTextValue(values, "telefono"),
        })
      ).mensaje
    case "technicians":
      return (
        await techniciansApi.update(token, id, {
          cedula: textValue(values, "cedula"),
          biografia: optionalTextValue(values, "biografia"),
          disponible: booleanValue(values, "disponible"),
        })
      ).mensaje
    case "requests":
      return (
        await requestsApi.update(token, id, {
          servicioId: numberValue(values, "servicioId"),
          descripcion: textValue(values, "descripcion"),
          fechaProgramada: textValue(values, "fechaProgramada"),
          urgente: booleanValue(values, "urgente"),
        })
      ).mensaje
    case "assignments":
      return (
        await assignmentsApi.update(token, id, {
          solicitudId: numberValue(values, "solicitudId"),
          tecnicoId: numberValue(values, "tecnicoId"),
        })
      ).mensaje
    case "quotes":
      return (
        await quotesApi.update(token, id, {
          manoObra: numberValue(values, "manoObra"),
          materiales: numberValue(values, "materiales"),
          descripcion: optionalTextValue(values, "descripcion"),
        })
      ).mensaje
    case "payments":
      return (
        await paymentsApi.update(token, id, {
          cotizacionId: numberValue(values, "cotizacionId"),
          monto: numberValue(values, "monto"),
          metodo: textValue(values, "metodo"),
          estado: textValue(values, "estado"),
          referencia: optionalTextValue(values, "referencia"),
          fechaPago: textValue(values, "fechaPago"),
        })
      ).mensaje
    case "ratings":
      return (
        await ratingsApi.update(token, id, {
          puntuacion: numberValue(values, "puntuacion"),
          comentario: optionalTextValue(values, "comentario"),
        })
      ).mensaje
    default:
      throw new Error("Este módulo no permite editar registros.")
  }
}

async function deleteRecord(
  page: string,
  token: string,
  id: number,
): Promise<string> {
  switch (page) {
    case "categories":
      return (await categoriesApi.remove(token, id)).mensaje
    case "services":
      return (await servicesApi.remove(token, id)).mensaje
    case "addresses":
      return (await addressesApi.remove(token, id)).mensaje
    case "users":
      return (await usersApi.remove(token, id)).mensaje
    case "technicians":
      return (await techniciansApi.remove(token, id)).mensaje
    case "requests":
      return (await requestsApi.remove(token, id)).mensaje
    case "assignments":
      return (await assignmentsApi.remove(token, id)).mensaje
    case "quotes":
      return (await quotesApi.remove(token, id)).mensaje
    case "payments":
      return (await paymentsApi.remove(token, id)).mensaje
    case "ratings":
      return (await ratingsApi.remove(token, id)).mensaje
    default:
      throw new Error("Este módulo no permite eliminar registros.")
  }
}

function flattenRow(row: Row): [string, unknown][] {
  const entries: [string, unknown][] = []
  for (const [key, value] of Object.entries(row)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      for (const [nestedKey, nestedValue] of Object.entries(value)) {
        entries.push([`${key}.${nestedKey}`, nestedValue])
      }
    } else {
      entries.push([key, value])
    }
  }
  return entries
}

function formatValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—"
  if (typeof value === "boolean") return value ? "Sí" : "No"
  if (typeof value === "object") return JSON.stringify(value)
  return String(value)
}

function addressOption(address: ApiAddress, includeCustomer = false): FieldOption {
  const street = `${address.calle}${address.numero ? ` ${address.numero}` : ""}`
  const customer = includeCustomer ? ` · Cliente #${address.usuarioId}` : ""
  return {
    value: String(address.direccionId),
    label: `${address.alias} · ${street}, ${address.sector} · ${address.zona.nombre}${customer}`,
  }
}

function requestOption(request: ApiRequest): FieldOption {
  return {
    value: String(request.solicitudId),
    label: `Solicitud #${request.solicitudId} · ${request.estado} · ${request.descripcion.slice(0, 70)}`,
  }
}

function technicianOption(technician: ApiTechnician): FieldOption {
  return {
    value: String(technician.tecnicoId),
    label: `${technician.usuario.nombre} ${technician.usuario.apellido} · Técnico #${technician.tecnicoId}`,
  }
}

function serviceOption(service: ApiService): FieldOption {
  return {
    value: String(service.servicioId),
    label: `${service.nombre} · Servicio #${service.servicioId}${service.activo ? "" : " (inactivo)"}`,
  }
}

function quoteOption(quote: ApiQuote): FieldOption {
  return {
    value: String(quote.cotizacionId),
    label: `Cotización #${quote.cotizacionId} · Solicitud #${quote.solicitudId} · ${quote.estado}`,
  }
}

function getErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error ? error.message : fallback
}

function humanize(value: string) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/Id$/, "ID")
    .replace(/\./g, " · ")
    .replace(/^./, (letter) => letter.toUpperCase())
}

function recordId(page: string, record: Row): number {
  const value = record[idFields[page]]
  if (typeof value !== "number") {
    throw new Error(`El registro no contiene un identificador válido (${page}).`)
  }
  return value
}

function canCreate(page: string, role: Role) {
  if (role === "admin") return page !== "catalogo" && page !== "inicio"
  if (role === "cliente") {
    return ["addresses", "requests", "ratings"].includes(page)
  }
  return page === "quotes"
}

function canEditRow(page: string, role: Role, userId: number | undefined, row: Row) {
  if (["categories", "services", "users", "technicians", "assignments", "payments"].includes(page)) {
    return role === "admin"
  }
  if (page === "addresses") {
    return role === "admin" || (role === "cliente" && row.usuarioId === userId)
  }
  if (page === "requests") {
    return role === "admin" || (role === "cliente" && row.estado === "Pendiente")
  }
  if (page === "quotes") return role === "admin" || role === "tecnico"
  if (page === "ratings") {
    return role === "admin" || (role === "cliente" && row.clienteId === userId)
  }
  return false
}

function canDeleteRow(page: string, role: Role, userId: number | undefined, row: Row) {
  if (page === "ratings") return role === "admin"
  return canEditRow(page, role, userId, row)
}

function DataTable({
  page,
  rows,
  role,
  userId,
  onView,
  onEdit,
  onDelete,
}: {
  page: string
  rows: Row[]
  role: Role
  userId?: number
  onView: (row: Row) => void
  onEdit: (row: Row) => void
  onDelete: (row: Row) => void
}) {
  const columns = useMemo(
    () => (rows[0] ? flattenRow(rows[0]).map(([key]) => key).slice(0, 7) : []),
    [rows],
  )

  if (rows.length === 0) {
    return (
      <div className={`${card} p-8 text-center`}>
        <p className="font-medium">No hay registros para mostrar.</p>
        <p className="mt-2 text-sm text-slate-600">
          Los datos aparecerán aquí cuando estén disponibles en la API.
        </p>
      </div>
    )
  }

  const deleteLabel =
    page === "users" || page === "technicians" ? "Desactivar" : "Eliminar"

  return (
    <div className={`${card} overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              {columns.map((column) => (
                <th key={column} className="px-5 py-4 font-semibold">
                  {humanize(column)}
                </th>
              ))}
              <th className="px-5 py-4 font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, index) => {
              const cells = new Map(flattenRow(row))
              const key = String(row[idFields[page]] ?? index)
              const editable = canEditRow(page, role, userId, row)
              const deletable = canDeleteRow(page, role, userId, row)
              return (
                <tr key={key} className="hover:bg-slate-50/70">
                  {columns.map((column) => {
                    const value = cells.get(column)
                    return (
                      <td key={column} className="px-5 py-4 text-slate-700">
                        {/estado|activo|disponible/i.test(column) &&
                        typeof value === "string" ? (
                          <Badge value={value} />
                        ) : (
                          formatValue(value)
                        )}
                      </td>
                    )
                  })}
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        className={`${secondary} min-h-9 px-3 py-1 text-xs`}
                        onClick={() => onView(row)}
                      >
                        Ver
                      </button>
                      {editable && (
                        <button
                          className={`${secondary} min-h-9 px-3 py-1 text-xs`}
                          onClick={() => onEdit(row)}
                        >
                          Editar
                        </button>
                      )}
                      {deletable && (
                        <button
                          className="min-h-9 rounded-xl border border-red-200 px-3 py-1 text-xs font-medium text-red-700 hover:bg-red-50"
                          onClick={() => onDelete(row)}
                        >
                          {deleteLabel}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function PlatformWorkspace({ route, navigate }: PlatformWorkspaceProps) {
  const { accessToken, logout, user } = useAuth()
  const { role, page } = route
  const [records, setRecords] = useState<Row[]>([])
  const [addresses, setAddresses] = useState<ApiAddress[]>([])
  const [categories, setCategories] = useState<ApiCategory[]>([])
  const [eligibleTechnicians, setEligibleTechnicians] = useState<ApiUser[]>([])
  const [selectOptions, setSelectOptions] = useState<
    Record<string, FieldOption[]>
  >({})
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [editor, setEditor] = useState<EditorState | null>(null)
  const [formValues, setFormValues] = useState<FormValues>({})
  const [viewRecord, setViewRecord] = useState<Row | null>(null)
  const requestVersion = useRef(0)

  const roleNavigation = navigation[role]
  const activePage = roleNavigation.find((item) => item.page === page)
  const title = activePage?.label ?? "Inicio"
  const editorFields = editor ? getEditorFields(page, role, editor.mode) : []
  const deleteLabel =
    page === "users" || page === "technicians" ? "desactivar" : "eliminar"

  useEffect(() => {
    if (!activePage) navigate("inicio", role)
  }, [activePage, navigate, role])

  const reload = useCallback(async () => {
    const version = ++requestVersion.current
    if (
      !accessToken ||
      page === "inicio" ||
      !navigation[role].some((item) => item.page === page)
    ) {
      setRecords([])
      setAddresses([])
      setSelectOptions({})
      return
    }

    setLoading(true)
    setRecords([])
    setAddresses([])
    setCategories([])
    setEligibleTechnicians([])
    setSelectOptions({})
    try {
      let rows: Row[] = []
      let addressOptions: ApiAddress[] = []
      let categoryOptions: ApiCategory[] = []
      let technicianUsers: ApiUser[] = []
      let dynamicOptions: Record<string, FieldOption[]> = {}
      switch (page) {
        case "catalogo":
          rows = toRows(await servicesApi.list(accessToken))
          break
        case "categories":
          rows = toRows(await categoriesApi.list(accessToken))
          break
        case "services": {
          const [services, availableCategories] = await Promise.all([
            servicesApi.list(accessToken),
            categoriesApi.list(accessToken),
          ])
          rows = toRows(services)
          categoryOptions = availableCategories
          break
        }
        case "users":
          rows = toRows(await usersApi.list(accessToken))
          break
        case "technicians": {
          const [technicians, users] = await Promise.all([
            techniciansApi.listAdmin(accessToken),
            usersApi.list(accessToken),
          ])
          rows = toRows(technicians)
          const existingIds = new Set(technicians.map((item) => item.tecnicoId))
          technicianUsers = users.filter(
            (item) => item.rol === "Tecnico" && !existingIds.has(item.usuarioId),
          )
          break
        }
        case "addresses":
          {
            const [savedAddresses, zones, users] = await Promise.all([
              addressesApi.list(accessToken),
              zonesApi.list(accessToken),
              role === "admin"
                ? usersApi.list(accessToken)
                : Promise.resolve([] as ApiUser[]),
            ])
            addressOptions = savedAddresses
            dynamicOptions = {
              zonaId: zones.map((zone) => ({
                value: String(zone.zonaId),
                label: `${zone.nombre} · ${zone.municipio}, ${zone.provincia} · Zona #${zone.zonaId}`,
              })),
              ...(role === "admin"
                ? {
                    usuarioId: users
                      .filter((item) => item.rol === "Cliente")
                      .map((item) => ({
                        value: String(item.usuarioId),
                        label: `${item.nombre} ${item.apellido} · Cliente #${item.usuarioId}`,
                      })),
                  }
                : {}),
            }
          }
          rows = toRows(addressOptions)
          break
        case "requests":
          if (role === "tecnico") {
            rows = toRows(await requestsApi.list(accessToken))
          } else {
            const [requests, savedAddresses, services, users] =
              await Promise.all([
                requestsApi.list(accessToken),
                addressesApi.list(accessToken),
                servicesApi.list(accessToken),
                role === "admin"
                  ? usersApi.list(accessToken)
                  : Promise.resolve([] as ApiUser[]),
              ])
            rows = toRows(requests)
            addressOptions = savedAddresses
            dynamicOptions = {
              direccionId: savedAddresses.map((address) =>
                addressOption(address, role === "admin"),
              ),
              servicioId: services.map(serviceOption),
              ...(role === "admin"
                ? {
                    clienteId: users
                      .filter((item) => item.rol === "Cliente")
                      .map((item) => ({
                        value: String(item.usuarioId),
                        label: `${item.nombre} ${item.apellido} · Cliente #${item.usuarioId}`,
                      })),
                  }
                : {}),
            }
          }
          break
        case "assignments": {
          const [assignments, requests, technicians] = await Promise.all([
            assignmentsApi.list(accessToken),
            requestsApi.list(accessToken),
            techniciansApi.listAdmin(accessToken),
          ])
          rows = toRows(assignments)
          dynamicOptions = {
            solicitudId: requests.map(requestOption),
            tecnicoId: technicians.map(technicianOption),
          }
          break
        }
        case "quotes": {
          const [quotes, requests, technicians] = await Promise.all([
            quotesApi.list(accessToken),
            requestsApi.list(accessToken),
            role === "admin"
              ? techniciansApi.listAdmin(accessToken)
              : Promise.resolve([] as ApiTechnician[]),
          ])
          rows = toRows(quotes)
          dynamicOptions = {
            solicitudId: requests.map(requestOption),
            ...(role === "admin"
              ? { tecnicoId: technicians.map(technicianOption) }
              : {}),
          }
          break
        }
        case "payments": {
          const [payments, quotes] = await Promise.all([
            paymentsApi.list(accessToken),
            quotesApi.list(accessToken),
          ])
          rows = toRows(payments)
          dynamicOptions = {
            cotizacionId: quotes.map(quoteOption),
          }
          break
        }
        case "ratings": {
          const [ratings, requests, technicians] = await Promise.all([
            ratingsApi.list(accessToken),
            requestsApi.list(accessToken),
            role === "admin"
              ? techniciansApi.listAdmin(accessToken)
              : techniciansApi.list(accessToken),
          ])
          rows = toRows(ratings)
          dynamicOptions = {
            solicitudId: requests.map(requestOption),
            tecnicoId: technicians.map(technicianOption),
          }
          break
        }
        default:
          rows = []
      }
      if (version === requestVersion.current) {
        setRecords(rows)
        setAddresses(addressOptions)
        setCategories(categoryOptions)
        setEligibleTechnicians(technicianUsers)
        setSelectOptions(dynamicOptions)
      }
    } catch (caught) {
      if (version === requestVersion.current) {
        toast.error(
          getErrorMessage(caught, "No se pudieron cargar los datos."),
        )
      }
    } finally {
      if (version === requestVersion.current) setLoading(false)
    }
  }, [accessToken, page, role])

  useEffect(() => {
    void reload()
    return () => {
      requestVersion.current += 1
    }
  }, [reload])

  const openEditor = (mode: EditorState["mode"], record: Row | null = null) => {
    const fields = getEditorFields(page, role, mode)
    setFormValues(getInitialValues(fields, record))
    setEditor({ mode, record })
  }

  const submitEditor = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!accessToken || !editor) return
    setSaving(true)
    try {
      const message =
        editor.mode === "create"
          ? await createRecord(page, role, accessToken, formValues)
          : await updateRecord(
              page,
              accessToken,
              recordId(page, editor.record!),
              formValues,
            )
      setEditor(null)
      toast.success(
        message ||
          (editor.mode === "create"
            ? "Registro creado correctamente."
            : "Registro actualizado correctamente."),
      )
      await reload()
    } catch (caught) {
      toast.error(
        getErrorMessage(caught, "No se pudo guardar el registro."),
      )
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async (target: Row) => {
    if (!accessToken) return
    const confirmation = await Swal.fire({
      title: `¿Seguro que deseas ${deleteLabel} este registro?`,
      text: "La operación puede estar sujeta a las reglas de integridad del sistema.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#64748b",
      confirmButtonText: `Sí, ${deleteLabel}`,
      cancelButtonText: "Cancelar",
      reverseButtons: true,
      focusCancel: true,
    })

    if (!confirmation.isConfirmed) return

    setSaving(true)
    try {
      const message = await deleteRecord(
        page,
        accessToken,
        recordId(page, target),
      )
      toast.success(message || "Registro eliminado correctamente.")
      await reload()
    } catch (caught) {
      toast.error(
        getErrorMessage(caught, "No se pudo eliminar el registro."),
      )
    } finally {
      setSaving(false)
    }
  }

  const setFieldValue = (name: string, value: FormValue) =>
    setFormValues((current) => ({ ...current, [name]: value }))

  const signOut = () => {
    logout()
    navigate("login", "cliente")
  }

  const canCreateHere = canCreate(page, role)
  const createDisabled =
    (page === "technicians" && eligibleTechnicians.length === 0) ||
    (page === "services" && categories.length === 0) ||
    (page === "requests" && role === "cliente" && addresses.length === 0)

  return (
    <div className="min-h-dvh overflow-x-hidden bg-[#F4F7FB] text-[#172B4D]">
      {mobileMenuOpen && (
        <button
          aria-label="Cerrar navegación"
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col bg-[#142B4F] text-slate-300 transition-transform lg:translate-x-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[98px] shrink-0 items-center px-6">
          <Brand dark />
        </div>
        <div className="mx-4 mb-5 rounded-xl border border-white/15 bg-white/5 px-3 py-3">
          <p className="text-xs text-slate-300">SESIÓN ACTIVA</p>
          <p className="mt-1 truncate text-sm font-semibold text-white">
            {user?.name}
          </p>
          <p className="mt-0.5 truncate text-xs text-slate-300">{user?.email}</p>
        </div>
        <nav
          aria-label="Navegación principal"
          className="flex-1 space-y-1 overflow-y-auto px-4 pb-5"
        >
          {roleNavigation.map((item) => (
            <a
              key={item.page}
              href={`#/${role}/${item.page}`}
              aria-current={page === item.page ? "page" : undefined}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex min-h-11 items-center gap-3 rounded-lg px-3 py-3 text-sm transition focus-visible:ring-2 focus-visible:ring-blue-300 ${
                page === item.page
                  ? "bg-[#1675E8] font-semibold text-white shadow-lg shadow-blue-950/10"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="shrink-0 border-t border-white/10 p-4">
          <button
            className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm hover:bg-white/10 focus-visible:ring-2"
            onClick={signOut}
          >
            <Icon name="logout" /> Cerrar sesión
          </button>
          <p className="mt-3 px-3 text-xs text-slate-300">
            Conectado a TecniGO API
          </p>
        </div>
      </aside>

      <div className="min-w-0 lg:ml-[248px]">
        <header className="flex min-h-[80px] items-center justify-between gap-3 border-b border-slate-200/80 bg-white px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="Abrir navegación"
              className={`${secondary} lg:hidden`}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Icon name="menu" />
            </button>
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <span className="hidden sm:inline">Mi espacio</span>
              <Icon name="chevron" className="hidden h-3.5 w-3.5 sm:block" />
              <span className="font-medium text-[#172B4D]">{title}</span>
            </div>
          </div>
          <span className="hidden rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 md:block">
            Sesión segura
          </span>
        </header>

        <main className="mx-auto max-w-[1600px] px-4 py-7 md:px-8 md:py-8">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.13em] text-blue-700">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                {role === "admin"
                  ? "CENTRO DE OPERACIONES"
                  : role === "tecnico"
                    ? "TU TRABAJO, ORGANIZADO"
                    : "BIENVENIDO A TU ESPACIO"}
              </div>
              <h1 className="text-[27px] font-bold tracking-[-0.8px] md:text-[30px]">
                {page === "inicio"
                  ? `Hola, ${user?.name.split(" ")[0] ?? ""}`
                  : title}
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                {page === "inicio"
                  ? "Consulta los módulos habilitados para tu cuenta."
                  : "Información obtenida directamente desde TecniGO API."}
              </p>
            </div>
            {canCreateHere && (
              <button
                className={primary}
                disabled={createDisabled}
                onClick={() => openEditor("create")}
              >
                <Icon name="plus" /> {createLabels[page]}
              </button>
            )}
          </div>

          {page === "inicio" ? (
            <section className={`${card} p-6 md:p-8`}>
              <h2 className="text-lg font-bold">Tu espacio de trabajo</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Usa el menú para consultar y administrar los datos permitidos
                para tu perfil. Los permisos también se validan en el servidor.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {roleNavigation
                  .filter((item) => item.page !== "inicio")
                  .map((item) => (
                    <button
                      key={item.page}
                      className="flex min-h-16 items-center gap-3 rounded-xl border border-slate-200 p-4 text-left transition hover:border-blue-300 hover:bg-blue-50/50"
                      onClick={() => navigate(item.page, role)}
                    >
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-50 text-blue-700">
                        <Icon name={item.icon} />
                      </span>
                      <span className="font-semibold">{item.label}</span>
                      <Icon name="chevron" className="ml-auto text-slate-400" />
                    </button>
                  ))}
              </div>
              {role === "cliente" && (
                <p className="mt-6 rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
                  Guarda tus direcciones en Mis direcciones para seleccionarlas
                  fácilmente al crear solicitudes.
                </p>
              )}
            </section>
          ) : (
            <section className="space-y-4">
              {page === "requests" &&
                role === "cliente" &&
                addresses.length === 0 &&
                !loading && (
                  <div className="flex flex-col gap-3 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900 sm:flex-row sm:items-center sm:justify-between">
                    <p>
                      Agrega una dirección antes de crear una solicitud. Luego
                      podrás seleccionarla desde el formulario.
                    </p>
                    <button
                      className={`${secondary} shrink-0`}
                      onClick={() => navigate("addresses", role)}
                    >
                      Administrar direcciones
                    </button>
                  </div>
                )}
              {page === "requests" && role === "admin" && canCreateHere && (
                <p className="rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-900">
                  Elige primero el cliente; el selector de direcciones mostrará
                  únicamente las direcciones asociadas a esa cuenta.
                </p>
              )}
              {page === "technicians" && eligibleTechnicians.length === 0 && (
                <p className="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
                  Para registrar un perfil técnico, crea un usuario en el módulo
                  Usuarios, asígnale el rol Técnico y vuelve aquí.
                </p>
              )}
              {page === "services" && categories.length === 0 && !loading && (
                <p className="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">
                  Crea una categoría antes de registrar servicios.
                </p>
              )}
              {loading ? (
                <p role="status" className="py-8 text-center text-slate-600">
                  Cargando datos...
                </p>
              ) : (
                <DataTable
                  page={page}
                  rows={records}
                  role={role}
                  userId={user?.id}
                  onView={setViewRecord}
                  onEdit={(row) => openEditor("edit", row)}
                  onDelete={confirmDelete}
                />
              )}
            </section>
          )}

          <footer className="mt-8 border-t border-slate-200 pt-5 text-xs text-slate-600">
            © {new Date().getFullYear()} TecniGO · Acceso protegido por token
            JWT
          </footer>
        </main>
      </div>

      {editor && (
        <Modal
          title={`${editor.mode === "create" ? createLabels[page] : `Editar ${title.toLowerCase()}`}`}
          close={() => {
            if (!saving) setEditor(null)
          }}
        >
          <form className="space-y-4" onSubmit={submitEditor}>
            {page === "users" && editor.mode === "create" && (
              <p className="rounded-xl bg-blue-50 p-3 text-sm leading-5 text-blue-900">
                La cuenta nueva se crea como Cliente mediante el registro seguro
                del backend. Luego puedes asignar otro rol desde Editar.
              </p>
            )}
            {page === "requests" && editor.mode === "create" && (
              <p className="rounded-xl bg-amber-50 p-3 text-sm leading-5 text-amber-900">
                {role === "cliente"
                  ? "Selecciona una de tus direcciones guardadas. La API verifica la relación con tu cuenta."
                  : "Selecciona un cliente y luego una de sus direcciones."}
              </p>
            )}
            {editorFields.map((field) => {
              const value = formValues[field.name] ?? ""
              const options =
                field.name === "categoriaId"
                  ? categories.map((item) => ({
                      value: String(item.categoriaId),
                      label: item.nombre,
                    }))
                  : field.name === "tecnicoId" && page === "technicians"
                    ? eligibleTechnicians.map((item) => ({
                        value: String(item.usuarioId),
                        label: `${item.nombre} ${item.apellido} · #${item.usuarioId}`,
                      }))
                    : field.name === "direccionId" &&
                        page === "requests" &&
                        role === "admin"
                      ? addresses
                          .filter(
                            (address) =>
                              String(address.usuarioId) ===
                              String(formValues.clienteId ?? ""),
                          )
                          .map((address) => addressOption(address, true))
                      : selectOptions[field.name] ?? field.options ?? []
              return (
                <label
                  key={field.name}
                  className={`block space-y-2 text-sm font-medium ${
                    field.type === "checkbox"
                      ? "flex items-center gap-3"
                      : ""
                  }`}
                >
                  {field.type === "checkbox" ? (
                    <>
                      <input
                        type="checkbox"
                        checked={value === true}
                        onChange={(event) =>
                          setFieldValue(field.name, event.target.checked)
                        }
                        className="h-4 w-4 accent-blue-600"
                      />
                      <span>{field.label}</span>
                    </>
                  ) : (
                    <>
                      <span>{field.label}</span>
                      {field.type === "textarea" ? (
                        <textarea
                          required={field.required}
                          maxLength={field.maxLength}
                          rows={3}
                          className={input}
                          value={String(value)}
                          onChange={(event) =>
                            setFieldValue(field.name, event.target.value)
                          }
                        />
                      ) : field.type === "select" ? (
                        <select
                          required={field.required}
                          className={input}
                          value={String(value)}
                          onChange={(event) => {
                            setFieldValue(field.name, event.target.value)
                            if (field.name === "clienteId") {
                              setFieldValue("direccionId", "")
                            }
                          }}
                        >
                          <option value="">Selecciona una opción</option>
                          {options.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          required={field.required}
                          type={field.type ?? "text"}
                          min={field.min}
                          max={field.max}
                          step={field.step}
                          minLength={field.minLength}
                          maxLength={field.maxLength}
                          className={input}
                          value={String(value)}
                          autoComplete={
                            field.type === "password" ? "new-password" : undefined
                          }
                          onChange={(event) =>
                            setFieldValue(field.name, event.target.value)
                          }
                        />
                      )}
                      {field.help && (
                        <span className="block text-xs font-normal leading-5 text-slate-600">
                          {field.help}
                        </span>
                      )}
                    </>
                  )}
                </label>
              )
            })}
            <button className={`${primary} w-full`} disabled={saving}>
              {saving ? "Guardando..." : "Guardar"}
            </button>
          </form>
        </Modal>
      )}

      {viewRecord && (
        <Modal
          title={`Detalle · ${title}`}
          close={() => setViewRecord(null)}
        >
          <dl className="grid gap-3 sm:grid-cols-2">
            {flattenRow(viewRecord).map(([key, value]) => (
              <div key={key} className="rounded-xl bg-slate-50 p-3">
                <dt className="text-xs font-medium text-slate-600">
                  {humanize(key)}
                </dt>
                <dd className="mt-1 break-words text-sm font-medium">
                  {formatValue(value)}
                </dd>
              </div>
            ))}
          </dl>
        </Modal>
      )}

    </div>
  )
}
