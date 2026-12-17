import { apiRequest } from './api.js'

export const getFeaturedCast = (options) => apiRequest('/cast/featured', options)
export const getCast = (options) => apiRequest('/cast', options)
export const getCastMember = (slug, options) => apiRequest(`/cast/${encodeURIComponent(slug)}`, options)
export const getPlaces = (options) => apiRequest('/places', options)
export const getPlace = (slug, options) => apiRequest(`/places/${encodeURIComponent(slug)}`, options)
export const getAuthor = (options) => apiRequest('/author', options)
