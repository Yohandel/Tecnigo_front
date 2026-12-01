export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
    this.name = "ApiError"
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  token?: string
  body?: unknown
  signal?: AbortSignal
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || "/api").replace(
  /\/+$/,
  "",
)

function getErrorMessage(payload: unknown, fallback: string) {
  if (typeof payload === "string" && payload.trim()) return payload
  if (!payload || typeof payload !== "object") return fallback

  const body = payload as Record<string, unknown>
  if (typeof body.mensaje === "string") return body.mensaje
  if (typeof body.title === "string") return body.title
  if (body.errors && typeof body.errors === "object") {
    const messages = Object.values(body.errors)
      .flatMap((value) => (Array.isArray(value) ? value : [value]))
      .filter((value): value is string => typeof value === "string")
    if (messages.length) return messages.join(" ")
  }

  return fallback
}

export async function apiRequest<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const headers = new Headers({ Accept: "application/json" })
  if (options.body !== undefined) {
    headers.set("Content-Type", "application/json")
  }
  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`)
  }

  const response = await fetch(`${apiBaseUrl}/${path.replace(/^\/+/, "")}`, {
    method: options.method ?? "GET",
    headers,
    body:
      options.body === undefined ? undefined : JSON.stringify(options.body),
    signal: options.signal,
  })

  const text = await response.text()
  let payload: unknown
  if (text) {
    try {
      payload = JSON.parse(text)
    } catch {
      payload = text
    }
  }

  if (!response.ok) {
    if (response.status === 401 && options.token) {
      window.dispatchEvent(new Event("tecnigo:unauthorized"))
    }
    throw new ApiError(
      getErrorMessage(payload, response.statusText || "Error de conexión."),
      response.status,
    )
  }

  if (response.status === 204 || payload === undefined) {
    return undefined as T
  }
  return payload as T
}
