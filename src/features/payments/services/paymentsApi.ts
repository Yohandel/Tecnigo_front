import { apiRequest } from "@/services/apiClient"

import type {
  ApiMessage,
  ApiMutation,
  ApiPayment,
} from "@/features/platform/types/api"

export type PaymentPayload = {
  cotizacionId: number

  monto: number

  metodo: string

  estado: string

  referencia?: string

  fechaPago: string
}

export const paymentsApi = {
  list: (token: string) => apiRequest<ApiPayment[]>("Pagos", { token }),

  get: (token: string, id: number) =>
    apiRequest<ApiPayment>(`Pagos/${id}`, { token }),

  create: (token: string, body: PaymentPayload) =>
    apiRequest<ApiPayment>("Pagos", { method: "POST", token, body }),

  update: (token: string, id: number, body: PaymentPayload) =>
    apiRequest<ApiMutation<ApiPayment, "pago">>(`Pagos/${id}`, {
      method: "PUT",

      token,

      body,
    }),

  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Pagos/${id}`, { method: "DELETE", token }),
}
