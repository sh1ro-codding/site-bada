import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/Pages/Home.vue'
import Development from '@/Pages/Development.vue'
import Construction from '@/Pages/Construction.vue'
import Glassco from '@/Pages/Glassco.vue'
import OurProjects from '@/Pages/OurProjects.vue'
import ProjectDetail from "@/Pages/ProjectDetail.vue"
import Contact from "@/Pages/Contact.vue"

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: {
            title: "BADA Group — Home"
        }
    },
    {
        path: '/Construction',
        name: 'Construction',
        component: Construction,
        meta: {
            title: "BADA Construction"
        }
    },
    {
        path: '/Development',
        name: 'Development',
        component: Development,
        meta: {
            title: "BADA Development"
        }
    },
    {
        path: '/Glassco',
        name: 'Glassco',
        component: Glassco,
        meta: {
            title: "BADA Glassco"
        }
    },
    {
        path: '/OurProjects',
        name: 'OurProjects',
        component: OurProjects,
        meta: {
            title: "BADA Our Projects"
        }
    },
    {
        path: "/projects/:slug",
        component: ProjectDetail
    },
    {
        path: "/Contact",
        component: Contact
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})
router.afterEach((to) => {
    document.title = to.meta.title || "BADA Group"
})

export default router
