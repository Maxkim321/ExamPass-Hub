
import request from './client'

export const profileAPI = {
  getFavorites: () => request('/profile/favorites'),
  getHistory: () => request('/profile/history'),
  getDownloads: () => request('/profile/downloads'),
  removeFavorite: (id) => request(`/profile/favorites/${id}`, {
    method: 'DELETE'
  })
}

export default profileAPI
