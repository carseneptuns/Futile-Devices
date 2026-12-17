const DATE = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Formats YYYY-MM-DD or an ISO timestamp without shifting the day. */
export const formatDate = (value) => (value ? DATE.format(new Date(value)) : '')

export const today = () => {
  const now = new Date()
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
