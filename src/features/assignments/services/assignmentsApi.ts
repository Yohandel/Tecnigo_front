import { apiRequest } from "@/services/apiClient"

import type {
  ApiAssignment,
  ApiMessage,
  ApiMutation,
} from "@/features/platform/types/api"

export type AssignmentPayload = {
  solicitudId: number

  tecnicoId: number
}

export const assignmentsApi = {
  list: (token: string) =>
    apiRequest<ApiAssignment[]>("Asignaciones", { token }),

  get: (token: string, id: number) =>
    apiRequest<ApiAssignment>(`Asignaciones/${id}`, { token }),

  create: (token: string, body: AssignmentPayload) =>
    apiRequest<ApiAssignment>("Asignaciones", {
      method: "POST",

      token,

      body,
    }),

  update: (token: string, id: number, body: AssignmentPayload) =>
    apiRequest<ApiMutation<ApiAssignment, "asignacion">>(
      `Asignaciones/${id}`,

      {
        method: "PUT",

        token,

        body,
      },
    ),

  remove: (token: string, id: number) =>
    apiRequest<ApiMessage>(`Asignaciones/${id}`, {
      method: "DELETE",

      token,
    }),
}
