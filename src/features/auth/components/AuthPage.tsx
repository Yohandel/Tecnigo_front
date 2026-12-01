import { useState, type FormEvent } from "react"

import { Brand } from "@/components/ui"

import { input, primary, secondary } from "@/components/ui/styles"

import { useAuth } from "../hooks/useAuth"

import type { Role } from "@/types"

type AuthPageProps = {
  navigate: (page: string, role?: Role) => void
}

export function AuthPage({ navigate }: AuthPageProps) {
  const { login, register } = useAuth()

  const [mode, setMode] = useState<"login" | "register">("login")

  const [submitting, setSubmitting] = useState(false)

  const [error, setError] = useState("")

  const [message, setMessage] = useState("")

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    setSubmitting(true)

    setError("")

    setMessage("")

    const form = new FormData(event.currentTarget)

    try {
      if (mode === "login") {
        const user = await login({
          email: String(form.get("email")),

          password: String(form.get("password")),
        })

        navigate("inicio", user.role)

        return
      }

      const response = await register({
        nombre: String(form.get("nombre")),

        apellido: String(form.get("apellido")),

        email: String(form.get("email")),

        password: String(form.get("password")),

        telefono: String(form.get("telefono") || "") || undefined,
      })

      setMode("login")

      setMessage(`${response.mensaje} Inicia sesión para continuar.`)
    } catch (caught) {
      setError(
        caught instanceof Error
          ? caught.message
          : "No se pudo completar la solicitud.",
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-[#F4F7FB] px-4 py-10 text-[#172B4D]">
      <section className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-7 shadow-sm">
        <Brand />
        <h1 className="mt-8 text-2xl font-bold">
          {mode === "login" ? "Inicia sesión" : "Crea tu cuenta"}
        </h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Acceso conectado de forma segura con TecniGO API.
        </p>
        {message && (
          <p
            role="status"
            className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800"
          >
            {message}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-800"
          >
            {error}
          </p>
        )}
        <form className="mt-6 space-y-4" onSubmit={submit}>
          {mode === "register" && (
            <>
              <label className="block space-y-2 text-sm font-medium">
                <span>Nombre</span>
                <input
                  required
                  maxLength={80}
                  name="nombre"
                  autoComplete="given-name"
                  className={input}
                />
              </label>
              <label className="block space-y-2 text-sm font-medium">
                <span>Apellido</span>
                <input
                  required
                  maxLength={80}
                  name="apellido"
                  autoComplete="family-name"
                  className={input}
                />
              </label>
              <label className="block space-y-2 text-sm font-medium">
                <span>Teléfono (opcional)</span>
                <input
                  maxLength={20}
                  name="telefono"
                  autoComplete="tel"
                  className={input}
                />
              </label>
            </>
          )}
          <label className="block space-y-2 text-sm font-medium">
            <span>Correo electrónico</span>
            <input
              required
              type="email"
              maxLength={150}
              name="email"
              autoComplete="email"
              className={input}
            />
          </label>
          <label className="block space-y-2 text-sm font-medium">
            <span>Contraseña</span>
            <input
              required
              minLength={8}
              maxLength={100}
              type="password"
              name="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              className={input}
            />
          </label>
          <button className={`${primary} w-full`} disabled={submitting}>
            {submitting
              ? "Procesando..."
              : mode === "login"
                ? "Entrar"
                : "Crear cuenta de cliente"}
          </button>
        </form>
        <button
          type="button"
          className={`${secondary} mt-4 w-full`}
          onClick={() => {
            setMode(mode === "login" ? "register" : "login")

            setError("")

            setMessage("")
          }}
        >
          {mode === "login"
            ? "¿No tienes cuenta? Regístrate"
            : "Ya tengo una cuenta"}
        </button>
      </section>
    </main>
  )
}
