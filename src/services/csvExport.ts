import type { Row } from "@/types"

export function downloadCsv(key: string, fields: string[], rows: Row[]) {
  const csv = [fields, ...rows.map((row) => fields.map((field) => row[field]))]

    .map((row) =>
      row
        .map((value) => `"${String(value || "").replace(/"/g, '""')}"`)
        .join(","),
    )

    .join("\n")

  const url = URL.createObjectURL(
    new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }),
  )

  const anchor = document.createElement("a")

  anchor.href = url

  anchor.download = `TecniGO-${key}.csv`

  anchor.click()

  URL.revokeObjectURL(url)
}
