import { describe, expect, it } from 'vitest'
import { formatCompactNumber, formatDuration, formatPrice, isValidEmail } from './formatters.js'

describe('formatters utilities', () => {
  it('formats prices, durations, and compact numbers', () => {
    expect(formatPrice(0)).toBe('Free')
    expect(formatPrice(49)).toBe('$49')
    expect(formatDuration(8.5)).toBe('8.5h')
    expect(formatDuration(10)).toBe('10h')
    expect(formatCompactNumber(2480)).toBe('2.5k')
    expect(formatCompactNumber(42)).toBe('42')
  })

  it('validates email addresses accurately', () => {
    expect(isValidEmail('alex@example.com')).toBe(true)
    expect(isValidEmail('invalid')).toBe(false)
    expect(isValidEmail('')).toBe(false)
  })
})
