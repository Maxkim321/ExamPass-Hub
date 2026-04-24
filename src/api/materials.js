
import request from './client'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const getToken = () => localStorage.getItem('token')

export const materialsAPI = {
  getList: (params = {}) => {
    const query = new URLSearchParams(params).toString()
    return request(`/materials${query ? `?${query}` : ''}`)
  },

  getDetail: (id) => request(`/materials/${id}`),

  upload: (formData) => request('/materials', {
    method: 'POST',
    body: formData
  }),

  download: (id) => {
    const token = getToken()
    window.open(`${API_BASE_URL}/materials/${id}/download?token=${token}`, '_blank')
  },

  toggleFavorite: (id) => request(`/materials/${id}/favorite`, {
    method: 'POST'
  }),

  checkFavorite: (id) => request(`/materials/${id}/favorite/status`)
}

export default materialsAPI
