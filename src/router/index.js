import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/Pages/Home2.vue'
import Development from '@/Pages/Development.vue'
import Construction from '@/Pages/Construction.vue'
import Glassco from '@/Pages/Glassco.vue'
import OurProjects from '@/Pages/OurProjects.vue'
import ProjectDetail from '@/Pages/ProjectDetail.vue'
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
        component: () => import("@/Pages/ProjectWrapper.vue"),
        meta: { title: "BADA Project" }
    },
    {
        path: "/ProjectDetail",
        name: 'ProjectDetail',
        component: ProjectDetail,
        meta: {
            title: "BADA Our Projects"
        }
    },
    {
        path: "/Contact",
        component: Contact,
        meta: {
            title: "BADA Contact"
        }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0, behavior: 'smooth' }
        }
    }
})
router.afterEach((to) => {
    document.title = to.meta.title || "BADA Group"
    const visitKey = "bada_visit_tracked"
    if (sessionStorage.getItem(visitKey)) {
        return
    }
    sessionStorage.setItem(visitKey, "1")

    const apiBase = import.meta.env.VITE_API_BASE_URL || "http://185.33.143.16:3001"
    fetch(`${apiBase}/api/visits/track`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path: to.fullPath }),
        keepalive: true
    }).catch(() => { })
})

export default router
