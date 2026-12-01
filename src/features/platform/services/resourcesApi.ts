import { apiRequest } from "@/services/apiClient"
import type {
  AddressPayload,
  ApiAddress,
  ApiCategory,
  ApiMessage,
  ApiMutation,
  ApiService,
  ApiTechnician,
  ApiTechnicianCreation,
  ApiTechnicianUpdate,
  ApiUser,
  ApiUserUpdate,
  ApiZone,
  ServicePayload,
} from "../types/api"

export const addressesApi = {
  list: (token: string) => apiRequest<ApiAddress[]>("Direcciones", { token }),
  get: (token: string, id: number) =>
    apiRequest<ApiAddress>(`Direcciones/${id}`, { token }),
  create: (
    token: string,
    body: AddressPayload & { usuarioId?: number },
  ) => apiRequest<ApiAddress>("Direcciones", { method: "POST", token, body }),
  update: (token: string, id: number, body: AddressPayload) =>
    apiRequest<ApiMutation<ApiAddress, "direccion">>(`Direcciones/${id}`, {
      method: "PUT",
      token,
      body,
    }),
  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Direcciones/${id}`, { method: "DELETE", token }),
}

export const zonesApi = {
  list: (token: string) => apiRequest<ApiZone[]>("Zonas", { token }),
}

export const categoriesApi = {
  list: (token: string) => apiRequest<ApiCategory[]>("Categorias", { token }),
  get: (token: string, id: number) =>
    apiRequest<ApiCategory>(`Categorias/${id}`, { token }),
  create: (token: string, body: { nombre: string; descripcion?: string }) =>
    apiRequest<ApiCategory>("Categorias", { method: "POST", token, body }),
  update: (
    token: string,
    id: number,
    body: { nombre: string; descripcion?: string },
  ) =>
    apiRequest<ApiMutation<ApiCategory, "categoria">>(`Categorias/${id}`, {
      method: "PUT",
      token,
      body,
    }),
  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Categorias/${id}`, { method: "DELETE", token }),
}

export const servicesApi = {
  list: (token: string) => apiRequest<ApiService[]>("Servicios", { token }),
  get: (token: string, id: number) =>
    apiRequest<ApiService>(`Servicios/${id}`, { token }),
  create: (token: string, body: ServicePayload) =>
    apiRequest<ApiService>("Servicios", { method: "POST", token, body }),
  update: (token: string, id: number, body: ServicePayload) =>
    apiRequest<ApiMutation<ApiService, "servicio">>(`Servicios/${id}`, {
      method: "PUT",
      token,
      body,
    }),
  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Servicios/${id}`, { method: "DELETE", token }),
}

export const usersApi = {
  list: (token: string) => apiRequest<ApiUser[]>("Usuarios", { token }),
  get: (token: string, id: number) =>
    apiRequest<ApiUser>(`Usuarios/${id}`, { token }),
  update: (
    token: string,
    id: number,
    body: {
      rolId: number
      nombre: string
      apellido: string
      email: string
      telefono?: string
    },
  ) =>
    apiRequest<ApiUserUpdate>(`Usuarios/${id}`, {
      method: "PUT",
      token,
      body,
    }),
  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Usuarios/${id}`, { method: "DELETE", token }),
}

export const techniciansApi = {
  list: (token: string) => apiRequest<ApiTechnician[]>("Tecnicos", { token }),
  get: (token: string, id: number) =>
    apiRequest<ApiTechnician>(`Tecnicos/${id}`, { token }),
  listAdmin: (token: string) =>
    apiRequest<ApiTechnician[]>("Tecnicos/admin", { token }),
  getAdmin: (token: string, id: number) =>
    apiRequest<ApiTechnician>(`Tecnicos/admin/${id}`, { token }),
  create: (
    token: string,
    body: { tecnicoId: number; cedula: string; biografia?: string },
  ) =>
    apiRequest<ApiTechnicianCreation>("Tecnicos", {
      method: "POST",
      token,
      body,
    }),
  update: (
    token: string,
    id: number,
    body: { cedula: string; biografia?: string; disponible: boolean },
  ) =>
    apiRequest<ApiTechnicianUpdate>(`Tecnicos/${id}`, {
      method: "PUT",
      token,
      body,
    }),
  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Tecnicos/${id}`, { method: "DELETE", token }),
}
