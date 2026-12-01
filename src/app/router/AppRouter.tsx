import { useEffect } from "react"
import { AuthPage } from "@/features/auth"
import { useAuth } from "@/features/auth/hooks/useAuth"
import { PlatformWorkspace } from "@/features/platform/components/PlatformWorkspace"
import { ProtectedRoute } from "./ProtectedRoute"

import { useHashRouter } from "./useHashRouter"

export function AppRouter() {
  const { route, navigate } = useHashRouter()
  const { user } = useAuth()

  useEffect(() => {
    if (user && (route.page === "login" || route.page === "registro")) {
      navigate("inicio", user.role)
    }
  }, [navigate, route.page, user])

  if (route.page === "login" || route.page === "registro") {
    return user ? null : <AuthPage navigate={navigate} />
  }

  return (
    <ProtectedRoute role={route.role} navigate={navigate}>
      <PlatformWorkspace route={route} navigate={navigate} />
    </ProtectedRoute>
  )
}
