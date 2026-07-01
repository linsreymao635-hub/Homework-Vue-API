import { createRouter, createWebHistory } from 'vue-router'
import UsersView from '../view/UsersView.vue'
import UserDetailView from '../view/UserDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // keep your existing routes here (e.g. home) and add these:
    { path: '/', redirect: '/users' },
    { path: '/users', name: 'users', component: UsersView },
    { path: '/users/:id', name: 'user-detail', component: UserDetailView }
  ]
})

export default router
