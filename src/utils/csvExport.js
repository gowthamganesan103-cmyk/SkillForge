const FORMULA_PREFIX = /^[=+\-@\t\r]/

export function escapeCsvCell(value) {
  const raw = value === null || value === undefined ? '' : String(value)
  const safe = FORMULA_PREFIX.test(raw) ? `'${raw}` : raw
  return /[",\n\r]/.test(safe) ? `"${safe.replaceAll('"', '""')}"` : safe
}

export function buildCsv(columns, rows) {
  const header = columns.map((col) => escapeCsvCell(col.label)).join(',')
  const body = rows.map((row) => columns.map((col) => escapeCsvCell(row[col.key])).join(','))
  return [header, ...body].join('\n')
}

export function downloadCsv(filename, content) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
