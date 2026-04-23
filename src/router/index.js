import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('../views/homeView.vue')
    },
        {
      path: '/products/:id',
      component: () => import('../views/productsView.vue')
    },
    {
        path: '/oneProduct/:categoryID/:id',
        component: () => import('../views/productInfo.vue')
    },{
      path:'/checkout',
      component: () => import('../views/checkoutView.vue')
    },

  ],
})
export default router
