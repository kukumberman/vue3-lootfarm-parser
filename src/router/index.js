import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Parser from "@/views/Parser.vue"
import Artificers from "@/views/Artificers.vue"

const routes = [
  {
    path: '/',
    name: 'Parser',
    component: Parser
  },
  {
    path: '/artificers',
    name: 'Artificers',
    component: Artificers
  },
  {
    path: '/about',
    name: 'About',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/About.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
