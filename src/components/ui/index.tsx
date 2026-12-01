import { useEffect, useRef, type ReactNode } from "react"
import { card, secondary } from "./styles"

const icons: Record<string, ReactNode> = {
  home: (
    <>
      <path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  tool: (
    <path d="M14 6a5 5 0 0 1 6-3l-3 3 1 3 3 1a5 5 0 0 1-6 5l-6 6-4-4 6-6a5 5 0 0 1 3-5Z" />
  ),
  file: (
    <>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 8h6M9 12h6M9 16h4" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="5" width="18" height="15" rx="3" />
      <path d="M3 9h18M16 14h5M7 5V3h11" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a7 7 0 0 1 14 0v2M17 3a4 4 0 0 1 0 8M19 15a5 5 0 0 1 3 6" />
    </>
  ),
  map: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 2v6M17 2v6M3 11h18M8 15h2M14 15h2" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  star: <path d="m12 3 3 6 6 1-4.5 4.5 1 6.5-5.5-3-5.5 3 1-6.5L3 10l6-1Z" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="7" />
      <path d="m16 16 5 5" />
    </>
  ),
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  chevron: <path d="m9 5 7 7-7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12 4 4L19 6" />,
  x: <path d="m6 6 12 12M18 6 6 18" />,
  bell: (
    <>
      <path d="M5 9a7 7 0 0 1 14 0c0 7 3 7 3 9H2c0-2 3-2 3-9M10 22h4" />
    </>
  ),
  logout: (
    <>
      <path d="M10 4H4v16h6M9 12h12m-5-5 5 5-5 5" />
    </>
  ),
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  bolt: <path d="m14 2-10 12h7l-1 8L20 9h-7Z" />,
  drop: <path d="M12 2S4 11 4 15a8 8 0 0 0 16 0c0-4-8-13-8-13Z" />,
  snow: (
    <>
      <path d="M12 2v20M3 7l18 10M3 17 21 7M8 4l4 4 4-4M8 20l4-4 4 4" />
    </>
  ),
  screen: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M12 17v4M7 21h10" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="5" />
      <path d="m12 12 9 9m-5-5 3-3m-6 0 3-3" />
    </>
  ),
  edit: (
    <>
      <path d="m4 16-1 5 5-1L21 7l-4-4ZM14 6l4 4" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18M8 6V3h8v3M5 6l1 15h12l1-15M10 10v7M14 10v7" />
    </>
  ),
}
export function Icon({
  name,
  className = "",
}: {
  name: string
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      className={`h-5 w-5 shrink-0 ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name] || icons.file}
    </svg>
  )
}
export function Brand({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-2.5 ${
        dark ? "text-white" : "text-[#142B4F]"
      }`}
    >
      <span className="relative text-[#3295F5]">
        <Icon name="home" className="h-10 w-10" />
        <Icon
          name="tool"
          className="absolute bottom-0 right-0 h-5 w-5 rounded bg-[#142B4F] text-white"
        />
      </span>
      <div>
        <div className="text-[27px] font-extrabold tracking-[-1.3px]">
          Tecni<span className="text-[#3295F5]">GO</span>
        </div>
        <p className={`text-xs ${dark ? "text-slate-300" : "text-slate-600"}`}>
          Tu técnico, a un clic.
        </p>
      </div>
    </div>
  )
}
export function Badge({ value }: { value: string }) {
  const tone = /rechaz|cancel|inactiv|expir/i.test(value)
    ? "bg-red-50 text-red-700"
    : /complet|aprobad|pagad|validado|activo|acept/i.test(value)
      ? "bg-emerald-50 text-emerald-700"
      : /pendiente|revisión|disponible/i.test(value)
        ? "bg-amber-50 text-amber-800"
        : "bg-blue-50 text-blue-700"
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ${tone}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  )
}
export function Modal({
  title,
  children,
  close,
}: {
  title: string
  children: ReactNode
  close: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement
    const el = ref.current!
    const focusable = () =>
      Array.from(
        el.querySelectorAll<HTMLElement>(
          "button,input,select,textarea,a[href]",
        ),
      ).filter((e) => !e.hasAttribute("disabled"))
    focusable()[0]?.focus()
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "Tab") {
        const all = focusable()
        const first = all[0]
        const last = all[all.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener("keydown", handler)
    return () => {
      document.removeEventListener("keydown", handler)
      previous?.focus()
    }
  }, [])
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1f3a]/50 p-3 backdrop-blur-sm"
      onMouseDown={(e) => e.target === e.currentTarget && close()}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dialog-title"
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 id="dialog-title" className="text-xl font-bold">
            {title}
          </h2>
          <button
            className={secondary}
            aria-label="Cerrar diálogo"
            onClick={close}
          >
            <Icon name="x" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
export function Stats({
  items,
}: {
  items: [string, string, string, string][]
}) {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {items.map(([label, value, icon, note], i) => (
        <article key={label} className={`${card} p-5`}>
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm text-slate-600">{label}</span>
            <span
              className={`grid h-10 w-10 place-items-center rounded-xl ${["bg-blue-50 text-blue-700", "bg-amber-50 text-amber-700", "bg-emerald-50 text-emerald-700", "bg-violet-50 text-violet-700"][i]}`}
            >
              <Icon name={icon} />
            </span>
          </div>
          <strong className="text-[29px] font-bold tracking-tight">
            {value}
          </strong>
          <p className="mt-2 text-xs text-slate-600">{note}</p>
        </article>
      ))}
    </div>
  )
}
