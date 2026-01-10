import { createRouter, createWebHistory } from 'vue-router'

// Import the page components you created in Activity 4
import Home from '../views/Home.vue'
import Breathing from '../views/Breathing.vue'
import Wellness from '../views/Wellness.vue'
import AiSupport from '../views/AiSupport.vue'

const routes = [
  { 
    path: '/', 
    name: 'home',
    component: Home 
  },
  { 
    path: '/breathing', 
    name: 'breathing',
    component: Breathing 
  },
  { 
    path: '/wellness', 
    name: 'wellness',
    component: Wellness 
  },
  { 
    path: '/ai-support', 
    name: 'ai-support',
    component: AiSupport 
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router