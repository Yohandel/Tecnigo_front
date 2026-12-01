import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

import { ApiError } from "@/services/apiClient"

import {
  login as loginRequest,
  register as registerRequest,
} from "../services/authApi"

import type {
  LoginCredentials,
  RegistrationData,
  RegistrationResponse,
} from "../services/authApi"

import type { AuthSession, AuthUser } from "../types/session"

import type { Role } from "@/types"

type AuthContextValue = {
  accessToken: string | null

  user: AuthUser | null

  login: (credentials: LoginCredentials) => Promise<AuthUser>

  register: (data: RegistrationData) => Promise<RegistrationResponse>

  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function getRole(value: string): Role {
  switch (value) {
    case "Cliente":
      return "cliente"

    case "Tecnico":
      return "tecnico"

    case "Administrador":
      return "admin"

    default:
      throw new ApiError("La API devolvió un rol no reconocido.", 500)
  }
}

function getTokenExpiry(token: string) {
  const payload = token.split(".")[1]

  if (!payload) throw new ApiError("La API devolvió un token inválido.", 500)

  try {
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/")

    const claims = JSON.parse(
      window.atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "=")),
    ) as { exp?: unknown }

    if (typeof claims.exp !== "number") {
      throw new Error("Missing expiration claim")
    }

    return claims.exp * 1000
  } catch {
    throw new ApiError("No se pudo validar la expiración del token.", 500)
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(null)

  const logout = useCallback(() => setSession(null), [])

  const login = useCallback(async (credentials: LoginCredentials) => {
    const response = await loginRequest(credentials)

    const user: AuthUser = {
      id: response.usuarioId,

      name: response.nombreCompleto,

      email: response.email,

      role: getRole(response.rol),
    }

    const expiresAt = getTokenExpiry(response.token)

    if (expiresAt <= Date.now()) {
      throw new ApiError("La API devolvió un token vencido.", 401)
    }

    setSession({ accessToken: response.token, expiresAt, user })

    return user
  }, [])

  const register = useCallback(
    (data: RegistrationData) => registerRequest(data),

    [],
  )

  useEffect(() => {
    window.addEventListener("tecnigo:unauthorized", logout)

    return () => window.removeEventListener("tecnigo:unauthorized", logout)
  }, [logout])

  useEffect(() => {
    if (!session) return

    const timeout = window.setTimeout(
      logout,

      Math.max(session.expiresAt - Date.now(), 0),
    )

    return () => window.clearTimeout(timeout)
  }, [logout, session])

  const value = useMemo(
    () => ({
      accessToken: session?.accessToken ?? null,

      user: session?.user ?? null,

      login,

      register,

      logout,
    }),

    [login, logout, register, session],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const auth = useContext(AuthContext)

  if (!auth) throw new Error("useAuth must be used within AuthProvider")

  return auth
}
