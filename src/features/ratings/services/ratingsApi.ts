import { apiRequest } from "@/services/apiClient"

import type {
  ApiMessage,
  ApiMutation,
  ApiRating,
} from "@/features/platform/types/api"

export type CreateRating = {
  solicitudId: number

  tecnicoId: number

  puntuacion: number

  comentario?: string
}

export type UpdateRating = Omit<CreateRating, "solicitudId" | "tecnicoId">

export const ratingsApi = {
  list: (token: string) => apiRequest<ApiRating[]>("Calificaciones", { token }),

  get: (token: string, id: number) =>
    apiRequest<ApiRating>(`Calificaciones/${id}`, { token }),

  create: (token: string, body: CreateRating) =>
    apiRequest<ApiRating>("Calificaciones", { method: "POST", token, body }),

  update: (token: string, id: number, body: UpdateRating) =>
    apiRequest<ApiMutation<ApiRating, "calificacion">>(
      `Calificaciones/${id}`,

      {
        method: "PUT",

        token,

        body,
      },
    ),

  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Calificaciones/${id}`, {
      method: "DELETE",

      token,
    }),
}
