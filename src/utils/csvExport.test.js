import { describe, expect, it } from 'vitest'
import { buildCsv, escapeCsvCell } from './csvExport.js'

describe('csvExport utilities', () => {
  it('escapes commas, quotes, and formula prefixes', () => {
    expect(escapeCsvCell('Hello, "World"')).toBe('"Hello, ""World"""')
    expect(escapeCsvCell('=1+1')).toBe("'=1+1")
  })

  it('generates CSV output from columns and rows', () => {
    const csv = buildCsv(
      [{ key: 'name', label: 'Name' }, { key: 'score', label: 'Score' }],
      [{ name: 'Alex', score: 95 }],
    )
    expect(csv).toBe('Name,Score\nAlex,95')
  })
})
