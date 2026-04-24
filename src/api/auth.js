
import request from './client'

export const authAPI = {
  register: (data) => request('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  login: (data) => request('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data)
  }),

  getMe: () => request('/auth/me'),

  updateMe: (data) => request('/auth/me', {
    method: 'PUT',
    body: JSON.stringify(data)
  })
}

export default authAPI
