import { Charts } from "@/features/dashboard/components/Charts"
import { Badge, Icon, Stats } from "@/components/ui"
import { card, primary, secondary } from "@/components/ui/styles"
import { categories } from "@/features/platform/data/demoData"
import { money } from "@/utils/format"
import type { Role, Row } from "@/types"

type DashboardProps = {
  role: Role
  jobs: Row[]
  activeJobs: Row[]
  completed: Row[]
  pendingQuotes: Row[]
  addressesCount: number
  payments: Row[]
  ratings: Row[]
  history: Row[]
  search: string
  onNavigate: (page: string) => void
  onCreateBooking: (service?: string) => void
  onSelectJob: (row: Row) => void
}

type RequestCardsProps = {
  rows: Row[]
  onSelect: (row: Row) => void
}

type CategoryGridProps = {
  search: string
  full?: boolean
  onCreateBooking: (service?: string) => void
}

export function RequestCards({ rows, onSelect }: RequestCardsProps) {
  return (
    <div className="divide-y divide-slate-100">
      {rows.length ? (
        rows.map((r) => (
          <button
            key={r.id}
            onClick={() => onSelect(r)}
            className="flex min-h-24 w-full items-center gap-4 py-5 text-left hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <span
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${categories.find((c) => c.name === r.Servicio)?.color || "bg-blue-50 text-blue-700"}`}
            >
              <Icon
                name={
                  categories.find((c) => c.name === r.Servicio)?.icon || "tool"
                }
              />
            </span>
            <div className="min-w-0 flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                <strong className="text-sm">{r.Servicio}</strong>
                <span className="text-xs text-slate-600">#{r.Código}</span>
              </div>
              <p className="text-sm text-slate-600">
                {r.Fecha} · {r.Horario}
              </p>
            </div>
            <div className="hidden text-right sm:block">
              <Badge value={r.Estado} />
              <p className="mt-1 text-xs text-slate-600">{r.Técnico}</p>
            </div>
            <Icon name="chevron" className="text-slate-500" />
          </button>
        ))
      ) : (
        <p className="py-8 text-sm text-slate-600">
          No hay servicios en esta sección.
        </p>
      )}
    </div>
  )
}

export function CategoryGrid({
  search,
  full = false,
  onCreateBooking,
}: CategoryGridProps) {
  return (
    <div
      className={`grid grid-cols-2 gap-3 ${
        full ? "lg:grid-cols-3" : "lg:grid-cols-3 xl:grid-cols-6"
      }`}
    >
      {categories
        .filter((c) =>
          `${c.name} ${c.desc}`.toLowerCase().includes(search.toLowerCase()),
        )
        .map((c) => (
          <button
            key={c.name}
            onClick={() => onCreateBooking(c.name)}
            className={`${card} group p-4 text-left transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-blue-500`}
          >
            <span
              className={`mb-4 grid h-12 w-12 place-items-center rounded-xl ${c.color}`}
            >
              <Icon name={c.icon} className="h-6 w-6" />
            </span>
            <h3 className="text-sm font-semibold">{c.name}</h3>
            {full ? (
              <>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {c.desc}
                </p>
                <p className="mt-5 text-sm font-semibold text-blue-700">
                  Desde {money(c.price)}
                </p>
              </>
            ) : (
              <p className="mt-2 flex items-center gap-1 text-xs text-slate-600">
                Explorar <Icon name="arrow" className="h-3 w-3" />
              </p>
            )}
          </button>
        ))}
    </div>
  )
}

export function Dashboard({
  role,
  jobs,
  activeJobs,
  completed,
  pendingQuotes,
  addressesCount,
  payments,
  ratings,
  history,
  search,
  onNavigate,
  onCreateBooking,
  onSelectJob,
}: DashboardProps) {
  return (
    <div className="space-y-7">
      {role === "cliente" && (
        <section className="relative overflow-hidden rounded-[20px] border border-blue-100 bg-[#eaf3ff] p-6 md:p-8">
          <div className="relative z-10 max-w-[540px]">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-blue-700">
              <Icon name="shield" className="h-3.5 w-3.5" /> Expertos que cuidan
              tu hogar
            </span>
            <h2 className="text-2xl font-bold leading-tight tracking-tight md:text-[30px]">
              Tu hogar, en buenas manos.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
              Encuentra al profesional ideal para cada tarea.
              <br className="hidden sm:block" /> Nosotros nos encargamos de
              conectarlos.
            </p>
            <button
              className={`${primary} mt-5`}
              onClick={() => onCreateBooking()}
            >
              Solicitar un servicio <Icon name="arrow" className="h-4 w-4" />
            </button>
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-8 top-4 hidden h-64 w-80 items-center justify-center rounded-full border-[32px] border-blue-200/50 md:flex"
          >
            <div className="rotate-[-8deg] rounded-3xl bg-white p-8 text-blue-600 shadow-lg">
              <Icon name="home" className="h-24 w-24" />
              <span className="absolute -bottom-3 -right-3 rounded-2xl bg-[#1675E8] p-3 text-white">
                <Icon name="check" className="h-8 w-8" />
              </span>
            </div>
          </div>
        </section>
      )}
      <Stats
        items={
          role === "cliente"
            ? [
                [
                  "Servicios activos",
                  String(activeJobs.length),
                  "tool",
                  "Estamos cuidando de tu hogar",
                ],
                [
                  "Cotizaciones pendientes",
                  String(pendingQuotes.length),
                  "file",
                  "Listas para tu aprobación",
                ],
                [
                  "Servicios completados",
                  String(completed.length),
                  "check",
                  "Soluciones que dan tranquilidad",
                ],
                [
                  "Direcciones guardadas",
                  String(addressesCount),
                  "map",
                  "Siempre cerca de ti",
                ],
              ]
            : [
                [
                  "Solicitudes",
                  String(jobs.length),
                  "file",
                  "Registros de demostración",
                ],
                [
                  "Servicios activos",
                  String(activeJobs.length),
                  "tool",
                  "En seguimiento",
                ],
                [
                  "Ingresos registrados",
                  money(
                    payments
                      .filter(
                        (p) =>
                          role === "admin" ||
                          jobs.some((j) => j.Código === p.Solicitud),
                      )
                      .reduce((n, p) => n + Number(p.Monto), 0),
                  ),
                  "wallet",
                  "Pagos locales, no transacciones reales",
                ],
                [
                  "Calificación promedio",
                  (
                    ratings.reduce((n, r) => n + Number(r.Puntuación), 0) /
                    Math.max(ratings.length, 1)
                  ).toFixed(1),
                  "star",
                  `${ratings.length} opiniones de demostración`,
                ],
              ]
        }
      />
      {role === "cliente" && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold">¿Qué necesitas hoy?</h2>
            <button
              className="min-h-11 text-sm font-semibold text-blue-700"
              onClick={() => onNavigate("catalogo")}
            >
              Ver todos los servicios <span className="ml-1">→</span>
            </button>
          </div>
          {<CategoryGrid search={search} onCreateBooking={onCreateBooking} />}
        </section>
      )}
      <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,1fr)]">
        <section className={`${card} min-w-0 p-6`}>
          <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold">
              {role === "cliente"
                ? "Mis solicitudes recientes"
                : "Servicios en seguimiento"}
            </h2>
            <button
              className="min-h-11 text-sm font-semibold text-blue-700"
              onClick={() => onNavigate("requests")}
            >
              Ver todas →
            </button>
          </div>
          {<RequestCards rows={jobs.slice(0, 3)} onSelect={onSelectJob} />}
        </section>
        <section className={`${card} p-6`}>
          <h2 className="mb-5 text-lg font-bold">
            {role === "cliente"
              ? "Tu próximo servicio"
              : "Actividad de la plataforma"}
          </h2>
          {role === "cliente" ? (
            <>
              <div className="mb-4 flex gap-3">
                <div className="flex h-14 w-14 flex-col items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <span className="text-xs">JUL</span>
                  <b className="text-xl">24</b>
                </div>
                <div>
                  <h3 className="text-sm font-semibold">
                    Mantenimiento de aire
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">09:00 – 12:00</p>
                  <Badge
                    value={activeJobs[0]?.Estado || "Sin servicios activos"}
                  />
                </div>
              </div>
              <div className="my-5 border-t border-slate-100" />
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-slate-100 text-sm font-bold text-slate-600">
                  CM
                </div>
                <div>
                  <p className="text-sm font-semibold">Carlos Méndez</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-slate-600">
                    <Icon name="star" className="h-3.5 w-3.5 text-amber-600" />{" "}
                    4.9 · Técnico verificado
                  </p>
                </div>
                <Icon name="shield" className="ml-auto text-blue-600" />
              </div>
              <button
                className={`${secondary} mt-5 w-full`}
                onClick={() =>
                  activeJobs[0]
                    ? onSelectJob(activeJobs[0])
                    : onNavigate("requests")
                }
              >
                Ver seguimiento <Icon name="arrow" className="h-4 w-4" />
              </button>
            </>
          ) : (
            <div className="space-y-5">
              {history.slice(0, 3).map((r) => (
                <div key={r.id} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                  <div>
                    <p className="text-sm font-medium">
                      {r.Solicitud} · {r.Estado}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {r.Responsable} · {r.Fecha}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      {role !== "cliente" && <Charts jobs={jobs} />}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 px-6 py-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-blue-700">
            <Icon name="shield" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">
              Estamos aquí para ayudarte
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Consulta tus servicios o cuéntanos qué necesitas resolver.
            </p>
          </div>
        </div>
        <button
          onClick={() =>
            onNavigate(role === "tecnico" ? "documents" : "disputes")
          }
          className={secondary}
        >
          Centro de ayuda <Icon name="arrow" className="h-4 w-4" />
        </button>
      </section>
    </div>
  )
}
