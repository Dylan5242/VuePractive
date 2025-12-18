import { createRouter, createWebHistory } from 'vue-router'

import IndexView from '@/views/Index.vue'
import PaletteView from '@/views/Palette.vue'

const routes = [
    {
        path: '/',
        name: 'index',
        component: IndexView
    },
    {
        path: '/palettes',
        name: 'palettes',
        component: PaletteView
    }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})
