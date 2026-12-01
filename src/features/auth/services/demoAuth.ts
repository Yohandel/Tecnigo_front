import type { Role, Row } from "@/types"

export function createDemoUser(
  name: string,

  email: string,

  role: Role,
): Row {
  return {
    id: `u-${Date.now()}`,

    Nombre: name,

    Correo: email,

    Rol: role === "tecnico" ? "Técnico" : "Cliente",

    Estado: "Activo",
  }
}

export function createRecoveryRequest(email: string): Row {
  return {
    id: `rec-${Date.now()}`,

    Correo: email,

    Solicitud: new Date().toLocaleString("es-DO"),

    Estado: "Simulada",
  }
}
