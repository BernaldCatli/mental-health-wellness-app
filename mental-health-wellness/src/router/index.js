import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue')
  },
  {
    path: '/breathing',
    name: 'breathing',
    component: () => import('../views/Breathing.vue')
  },
  {
    path: '/wellness',
    name: 'wellness',
    component: () => import('../views/Wellness.vue')
  },
  {
    path: '/ai-support',
    name: 'ai-support',
    component: () => import('../views/AiSupport.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router