import { ref, watch } from 'vue'

export const isLoggedIn = ref(localStorage.getItem('isLoggedIn') === 'true')
export const currentUser = ref(JSON.parse(localStorage.getItem('currentUser') || 'null'))

export function login(token, user) {
  isLoggedIn.value = true
  currentUser.value = user
  localStorage.setItem('isLoggedIn', 'true')
  localStorage.setItem('token', token)
  localStorage.setItem('currentUser', JSON.stringify(user))
}

export function logout() {
  isLoggedIn.value = false
  currentUser.value = null
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('token')
  localStorage.removeItem('currentUser')
}

export function updateUser(user) {
  currentUser.value = { ...currentUser.value, ...user }
  localStorage.setItem('currentUser', JSON.stringify(currentUser.value))
}
