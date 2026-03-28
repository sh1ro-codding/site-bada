import { createRouter, createWebHistory } from 'vue-router'
import i18n from '@/i18n'

import Home from '@/Pages/Home2.vue'
import Development from '@/Pages/Development.vue'
import Construction from '@/Pages/Construction.vue'
import Glassco from '@/Pages/Glassco.vue'
import OurProjects from '@/Pages/OurProjects.vue'
import ProjectDetail from '@/Pages/ProjectDetail.vue'
import Contact from "@/Pages/Contact.vue"

const LOCALE_TO_URL = { en: 'en', ge: 'ka' }
const URL_TO_LOCALE = { en: 'en', ka: 'ge' }

const langChildren = [
  { path: '',             name: 'Home',         component: Home,         meta: { title: 'BADA Group — Home' } },
  { path: 'Construction', name: 'Construction', component: Construction, meta: { title: 'BADA Construction' } },
  { path: 'Development',  name: 'Development',  component: Development,  meta: { title: 'BADA Development' } },
  { path: 'Glassco',      name: 'Glassco',      component: Glassco,      meta: { title: 'BADA Glassco' } },
  { path: 'OurProjects',  name: 'OurProjects',  component: OurProjects,  meta: { title: 'BADA Our Projects' } },
  { path: 'ProjectDetail',name: 'ProjectDetail',component: ProjectDetail,meta: { title: 'BADA Our Projects' } },
  { path: 'Contact',      name: 'Contact',      component: Contact,      meta: { title: 'BADA Contact' } },
  {
    path: 'projects/:slug',
    component: () => import('@/Pages/ProjectWrapper.vue'),
    meta: { title: 'BADA Project' }
  },
]

const routes = [
  {
    path: '/:lang(en|ka)',
    children: langChildren,
  },
  {
    path: '/',
    redirect: () => {
      const saved = localStorage.getItem('lang') || 'en'
      return `/${LOCALE_TO_URL[saved] || 'en'}/`
    }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: () => {
      const saved = localStorage.getItem('lang') || 'en'
      return `/${LOCALE_TO_URL[saved] || 'en'}/`
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

router.beforeEach((to, from, next) => {
  document.title = to.meta?.title || 'BADA Group'

  const lang = to.params?.lang
  if (lang && URL_TO_LOCALE[lang]) {
    const locale = URL_TO_LOCALE[lang]
    i18n.global.locale.value = locale
    localStorage.setItem('lang', locale)
  }

  next()
})

export { LOCALE_TO_URL, URL_TO_LOCALE }
export default router
