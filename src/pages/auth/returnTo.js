export function getReturnTo(locationState) {
  const from = locationState?.from
  if (!from?.pathname) return '/dashboard'
  return `${from.pathname}${from.search || ''}${from.hash || ''}`
}
