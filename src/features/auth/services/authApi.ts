import { apiRequest } from "@/services/apiClient"

export type LoginCredentials = {
  email: string
  password: string
}

export type RegistrationData = {
  nombre: string
  apellido: string
  email: string
  password: string
  telefono?: string
}

export type LoginResponse = {
  token: string
  nombreCompleto: string
  email: string
  rol: string
  usuarioId: number
}

export type RegistrationResponse = {
  mensaje: string
  usuarioId: number
  nombre: string
  email: string
  rol: string
}

export function login(credentials: LoginCredentials) {
  return apiRequest<LoginResponse>("Auth/login", {
    method: "POST",
    body: credentials,
  })
}

export function register(data: RegistrationData) {
  return apiRequest<RegistrationResponse>("Auth/registro", {
    method: "POST",
    body: data,
  })
}
