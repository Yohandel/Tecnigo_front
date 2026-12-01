import { Badge } from "@/components/ui"
import { card } from "@/components/ui/styles"
import { categories } from "@/features/platform/data/demoData"
import type { Row } from "@/types"

export function Charts({ jobs }: { jobs: Row[] }) {
  const groups = categories.map((c) => ({
    ...c,
    count: jobs.filter((j) => j.Servicio === c.name).length,
  }))
  const max = Math.max(...groups.map((c) => c.count), 1)
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className={`${card} p-6`}>
        <h2 className="text-lg font-bold">Solicitudes por categoría</h2>
        <p className="mt-1 text-sm text-slate-600">
          Distribución de los {jobs.length} servicios registrados
        </p>
        <div className="mt-6 space-y-4">
          {groups.map((c) => (
            <div key={c.name}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-600">{c.name}</span>
                <strong>{c.count}</strong>
              </div>
              <div
                role="img"
                aria-label={`${c.name}: ${c.count} solicitudes`}
                className="h-2.5 overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className="h-full rounded-full bg-[#1675E8]"
                  style={{ width: `${(c.count / max) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className={`${card} p-6`}>
        <h2 className="text-lg font-bold">Estado de los servicios</h2>
        <p className="mt-1 text-sm text-slate-600">
          Resumen actualizado de esta demostración
        </p>
        <div className="mt-8 space-y-6">
          {[...new Set(jobs.map((j) => j.Estado))].map((s) => {
            const count = jobs.filter((j) => j.Estado === s).length
            return (
              <div className="flex items-center justify-between" key={s}>
                <Badge value={s} />
                <div className="flex items-center gap-5">
                  <span className="text-sm text-slate-600">
                    {Math.round((count / Math.max(jobs.length, 1)) * 100)}%
                  </span>
                  <strong className="text-lg">{count}</strong>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
