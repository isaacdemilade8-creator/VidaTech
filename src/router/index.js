import LandingPage from '@/view/landingPage.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landingPage',
      component: LandingPage,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../view/about.vue'),
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('../view/Projects.vue'),
    },
    {
      path: '/Contact',
      name: 'Contact',
      component: () => import('../view/Contact.vue'),
    },
  ],
})

export default router
