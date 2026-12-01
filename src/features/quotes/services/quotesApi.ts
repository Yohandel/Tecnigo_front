import { apiRequest } from "@/services/apiClient"

import type {
  ApiMessage,
  ApiMutation,
  ApiQuote,
} from "@/features/platform/types/api"

export type CreateQuote = {
  solicitudId: number

  tecnicoId?: number

  manoObra: number

  materiales: number

  descripcion?: string
}

export type UpdateQuote = Omit<CreateQuote, "solicitudId" | "tecnicoId">

export const quotesApi = {
  list: (token: string) => apiRequest<ApiQuote[]>("Cotizaciones", { token }),

  get: (token: string, id: number) =>
    apiRequest<ApiQuote>(`Cotizaciones/${id}`, { token }),

  create: (token: string, body: CreateQuote) =>
    apiRequest<ApiQuote>("Cotizaciones", { method: "POST", token, body }),

  update: (token: string, id: number, body: UpdateQuote) =>
    apiRequest<ApiMutation<ApiQuote, "cotizacion">>(`Cotizaciones/${id}`, {
      method: "PUT",

      token,

      body,
    }),

  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Cotizaciones/${id}`, {
      method: "DELETE",

      token,
    }),
}
