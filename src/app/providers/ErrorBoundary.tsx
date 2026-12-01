import { Component, type ErrorInfo, type ReactNode } from "react"

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<{
  children: ReactNode
}, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Application rendering failed.", error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-dvh place-items-center bg-slate-50 p-6 text-center text-slate-900">
          <div>
            <h1 className="text-xl font-bold">
              La aplicación encontró un error
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Recarga la página para volver a intentarlo.
            </p>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
