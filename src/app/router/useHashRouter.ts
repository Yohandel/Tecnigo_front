import { useEffect, useState } from "react"

import type { Role } from "@/types"

import type { AppRoute } from "./types"

const roles: Role[] = ["cliente", "tecnico", "admin"]

function readRoute(): AppRoute {
  const [first, second] = window.location.hash.replace("#/", "").split("/")

  if (first === "login" || first === "registro") {
    return { role: "cliente", page: first }
  }

  return {
    role: roles.includes(first as Role) ? first as Role : "cliente",
    page: roles.includes(first as Role) ? second || "inicio" : "inicio",
  }
}

export function useHashRouter() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const updateRoute = () => setRoute(readRoute())

    window.addEventListener("hashchange", updateRoute)

    return () => window.removeEventListener("hashchange", updateRoute)
  }, [])

  const navigate = (page: string, role = route.role) => {
    window.location.hash = `/${role}/${page}`
  }

  return { route, navigate }
}
