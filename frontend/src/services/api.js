const BASE_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'network_error' } = {}) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

/** Turns an API-relative image path into a URL the browser can load. */
export const apiAsset = (path) => `${BASE_URL}${path}`

/** Calls the Flask API and unwraps its {success, data, error} envelope. */
export async function apiRequest(path, { json, headers, ...options } = {}) {
  const init = {
    ...options,
    // The anonymous owner cookie must travel with every call.
    credentials: 'include',
    headers: { 'X-Futile-Client': '1', ...headers },
  }
  if (json !== undefined) {
    init.body = JSON.stringify(json)
    init.headers['Content-Type'] = 'application/json'
  }

  let response
  try {
    response = await fetch(`${BASE_URL}/api${path}`, init)
  } catch (cause) {
    if (cause.name === 'AbortError') throw cause
    throw new ApiError('Cannot reach the server. Check that Flask is running, then try again.')
  }

  const body = await response.json().catch(() => null)
  if (!response.ok || !body?.success) {
    throw new ApiError(
      body?.error?.message || 'The server did not answer. Check that Flask is running on port 5000.',
      { status: response.status, code: body?.error?.code || 'bad_response' },
    )
  }
  return body.data
}
