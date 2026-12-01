import { apiRequest } from "@/services/apiClient"

import type {
  ApiMessage,
  ApiMutation,
  ApiRequest,
} from "@/features/platform/types/api"

export type CreateRequest = {
  clienteId?: number

  direccionId: number

  servicioId: number

  descripcion: string

  fechaProgramada: string

  urgente: boolean
}

export type UpdateRequest = Omit<CreateRequest, "clienteId" | "direccionId">

export const requestsApi = {
  list: (token: string) => apiRequest<ApiRequest[]>("Solicitudes", { token }),

  get: (token: string, id: number) =>
    apiRequest<ApiRequest>(`Solicitudes/${id}`, { token }),

  create: (token: string, body: CreateRequest) =>
    apiRequest<ApiRequest>("Solicitudes", { method: "POST", token, body }),

  update: (token: string, id: number, body: UpdateRequest) =>
    apiRequest<ApiMutation<ApiRequest, "solicitud">>(`Solicitudes/${id}`, {
      method: "PUT",

      token,

      body,
    }),

  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Solicitudes/${id}`, { method: "DELETE", token }),
}
