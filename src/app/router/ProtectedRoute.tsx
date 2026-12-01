import { useEffect, type ReactNode } from "react"

import { useAuth } from "@/features/auth/hooks/useAuth"

import type { Role } from "@/types"

type ProtectedRouteProps = {
  role: Role

  navigate: (page: string, role?: Role) => void

  children: ReactNode
}

export function ProtectedRoute({
  role,

  navigate,

  children,
}: ProtectedRouteProps) {
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      navigate("login", "cliente")
    } else if (role !== user.role) {
      navigate("inicio", user.role)
    }
  }, [navigate, role, user])

  if (!user || role !== user.role) return null

  return children
}
