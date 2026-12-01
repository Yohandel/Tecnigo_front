import { Badge, Icon } from "@/components/ui"
import { card, secondary } from "@/components/ui/styles"
import { money } from "@/utils/format"
import type { Collection, EditState, Role, Row } from "@/types"

type RecordTableProps = {
  collection: Collection
  current: string
  role: Role
  rows: Row[]
  statuses: string[]
  search: string
  filter: string
  canCreate: boolean
  onSearchChange: (value: string) => void
  onFilterChange: (value: string) => void
  onExport: () => void
  onSelectDetail: (row: Row) => void
  onEdit: (edit: EditState) => void
}

export function RecordTable({
  collection,
  current,
  role,
  rows,
  statuses,
  search,
  filter,
  canCreate,
  onSearchChange,
  onFilterChange,
  onExport,
  onSelectDetail,
  onEdit,
}: RecordTableProps) {
  return (
    <section className={`${card} overflow-hidden`}>
      <div className="flex flex-wrap gap-3 border-b border-slate-100 p-5">
        <label className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 text-slate-600">
          <Icon name="search" />
          <input
            aria-label={`Buscar ${collection.label}`}
            placeholder={`Buscar ${collection.label.toLowerCase()}...`}
            className="w-full min-w-0 bg-transparent py-2 text-base outline-none"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </label>
        {collection.fields.includes("Estado") && (
          <select
            aria-label="Filtrar por estado"
            className={secondary}
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
          >
            {["Todos", ...new Set(statuses)].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
        <button className={secondary} onClick={onExport}>
          Exportar CSV
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-600">
            <tr>
              {collection.fields.map((f) => (
                <th className="px-5 py-4 font-medium" key={f}>
                  {f}
                </th>
              ))}
              <th className="px-5 py-4">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50/70">
                {collection.fields.map((f, i) => (
                  <td
                    key={f}
                    className={`px-5 py-5 ${
                      i === 0 ? "font-semibold" : "text-slate-600"
                    }`}
                  >
                    {f === "Estado" ? (
                      <Badge value={r[f]} />
                    ) : [
                        "Monto",
                        "Precio",
                        "Total",
                        "Mano de obra",
                        "Materiales",
                      ].includes(f) ? (
                      money(r[f])
                    ) : (
                      r[f]
                    )}
                  </td>
                ))}
                <td className="px-5 py-3">
                  <div className="flex gap-1">
                    <button
                      className={secondary}
                      aria-label={`Ver ${r[collection.fields[0]]}`}
                      onClick={() =>
                        current === "requests"
                          ? onSelectDetail(r)
                          : onEdit({ key: current, row: r, mode: "view" })
                      }
                    >
                      <Icon name="chevron" />
                    </button>
                    {canCreate && (
                      <button
                        className={secondary}
                        aria-label="Editar registro"
                        onClick={() =>
                          onEdit({ key: current, row: { ...r }, mode: "edit" })
                        }
                      >
                        <Icon name="edit" />
                      </button>
                    )}
                    {role === "admin" &&
                      !["audit", "history", "recovery"].includes(current) && (
                        <button
                          className={`${secondary} text-red-700`}
                          aria-label="Eliminar registro"
                          onClick={() =>
                            onEdit({ key: current, row: r, mode: "delete" })
                          }
                        >
                          <Icon name="trash" />
                        </button>
                      )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <div className="p-12 text-center">
          <Icon name="search" className="mx-auto mb-3 h-8 w-8 text-slate-500" />
          <h3 className="font-semibold">No hay registros para mostrar</h3>
          <p className="mt-2 text-sm text-slate-600">
            Cambia la búsqueda o crea un nuevo registro.
          </p>
        </div>
      )}
      <div className="flex justify-between border-t border-slate-100 p-5 text-sm text-slate-600">
        <span>{rows.length} registros · datos de demostración</span>
        <span>Página 1 de 1</span>
      </div>
    </section>
  )
}
