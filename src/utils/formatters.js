export function formatPrice(price) {
  if (!price || Number(price) === 0) return 'Free'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(price)
}

export function formatDuration(hours) {
  const num = Number(hours) || 0
  return `${num.toFixed(num % 1 === 0 ? 0 : 1)}h`
}

export function formatCompactNumber(value) {
  const num = Number(value) || 0
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k`
  return String(num)
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())
}
