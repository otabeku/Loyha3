import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '@/views/AboutView.vue'
import KarzinkaView from '@/views/KarzinkaView.vue'
import CabinetView from '@/views/CabinetView.vue'
import IzbrenView from '@/views/IzbrenView.vue'
import SravneniyeView from '@/views/SravneniyeView.vue'
import ErrorView from '@/views/ErrorView.vue'
import OfferView from '@/views/OfferView.vue'
import ResorchView from '@/views/ResorchView.vue'
import NasheView from '@/views/NasheView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
      {
      path: '/',
      name: 'about',
      component: AboutView,
    },
       {
      path: '/',
      name: 'cab',
      component: CabinetView,
    },
       {
      path: '/',
      name: 'karz',
      component: KarzinkaView,
    },
       {
      path: '/',
      name: 'izb',
      component: IzbrenView,
    },
       {
      path: '/',
      name: 'srav',
      component: SravneniyeView,
    },
         {
      path: '/',
      name: 'error',
      component: ErrorView,
    },
         {
      path: '/',
      name: 'ofer',
      component: OfferView,
    },
        {
      path: '/',
      name: 'res',
      component: ResorchView,
    },
          {
      path: '/',
      name: 'nash',
      component: NasheView,
    },
  ],
})

export default router
