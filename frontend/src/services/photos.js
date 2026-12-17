import { apiRequest } from './api.js'

export const listPhotos = (options) => apiRequest('/photos', options)

export function uploadPhoto(file) {
  const body = new FormData()
  body.append('image', file)
  return apiRequest('/photos/upload', { method: 'POST', body })
}

export const generatePhoto = (settings) =>
  apiRequest('/photos/generate', { method: 'POST', json: settings })
export const deletePhoto = (id) => apiRequest(`/photos/${id}`, { method: 'DELETE' })
