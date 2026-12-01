import type { Role } from "@/types"

export type AuthUser = {
  id: number
  name: string
  email: string
  role: Role
}

export type AuthSession = {
  accessToken: string
  expiresAt: number
  user: AuthUser
}
