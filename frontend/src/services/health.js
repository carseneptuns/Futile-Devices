import { apiRequest } from './api.js'

export const getHealth = (options) => apiRequest('/health', options)
