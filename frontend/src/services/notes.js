import { apiRequest } from './api.js'

export const listNotes = (options) => apiRequest('/notes', options)
export const getNote = (id, options) => apiRequest(`/notes/${id}`, options)
export const createNote = (note) => apiRequest('/notes', { method: 'POST', json: note })
export const updateNote = (id, note) => apiRequest(`/notes/${id}`, { method: 'PUT', json: note })
export const deleteNote = (id) => apiRequest(`/notes/${id}`, { method: 'DELETE' })
