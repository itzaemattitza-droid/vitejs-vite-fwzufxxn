import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/design', component: () => import('@/views/Design.vue') },
  { path: '/projects', component: () => import('@/views/Projects.vue') },
  { path: '/export', component: () => import('@/views/Export.vue') },
  { path: '/account', component: () => import('@/views/Account.vue') },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
