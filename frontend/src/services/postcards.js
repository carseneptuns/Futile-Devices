import { apiRequest } from './api.js'

export const listPostcards = (options) => apiRequest('/postcards', options)
export const createPostcard = (formData) =>
  apiRequest('/postcards', { method: 'POST', body: formData })
export const deletePostcard = (id) => apiRequest(`/postcards/${id}`, { method: 'DELETE' })
