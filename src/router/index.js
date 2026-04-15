import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'users',
      component: () => import('../views/UserView.vue')
    },
    {
      path: '/users/:username',
      name: 'user-detail',
      component: () => import('../views/UserDetailView.vue')
    }
  ],
})

export default router
