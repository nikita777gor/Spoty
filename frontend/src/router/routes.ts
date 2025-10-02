import type { RouteRecordRaw } from 'vue-router'

export const routes:RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Main',
    component: () => import('@/views/Main.vue')
  },
  {
    path: '/auth',
    name: 'Login',
    component: () => import('@/views/auth/LoginAuth.vue'),
    children: [
      {
        path: '/register',
        name: 'Register',
        component: () => import('@/views/auth/RegisterAuth.vue')
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import ('@/views/errors/NotFound.vue'),
  }
] as const;
