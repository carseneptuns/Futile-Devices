import axios from 'axios'

const api = axios.create({ baseURL: '/api', timeout: 30000 })

// Human-readable message from any axios error
export function errorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return err?.response?.data?.error || (err?.code === 'ERR_NETWORK' ? 'Cannot reach the server. Is the backend running?' : fallback)
}

export default api
