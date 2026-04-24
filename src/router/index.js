import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'
import HomeView from '../views/HomeView.vue'
import MaterialsView from '../views/MaterialsView.vue'
import PlaceholderView from '../views/PlaceholderView.vue'
import AuthView from '../views/AuthView.vue'
import ProfileView from '../views/ProfileView.vue'
import CreatorDashboardView from '../views/CreatorDashboardView.vue'
import AboutView from '../views/AboutView.vue'
import InstructionsView from '../views/InstructionsView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'landing', component: LandingView },
    { path: '/home', name: 'home', component: HomeView },
    { path: '/materials', name: 'materials', component: MaterialsView },
    { path: '/practice', name: 'practice', component: PlaceholderView },
    { path: '/messages', name: 'messages', component: PlaceholderView },
    { path: '/login', name: 'login', component: AuthView },
    { path: '/register', name: 'register', component: AuthView },
    { path: '/profile', name: 'profile', component: ProfileView },
    { path: '/creator-dashboard', name: 'creator-dashboard', component: CreatorDashboardView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/instructions', name: 'instructions', component: InstructionsView }
  ]
})

export default router
