import { createRouter, createWebHistory } from "vue-router";

import LoginView from "../views/LoginView.vue";
import DashboardView from "../views/DashboardView.vue";
import CitasView from "../views/CitasView.vue";

// Definimos las rutas de nuestra aplicación.
const routes = [
    {
        path: "/",
        redirect: "/login"
    },

    {
        path: "/login",
        component: LoginView
    },

    {
        path: "/dashboard",
        component: DashboardView
    },

    {
        path: "/citas",
        component: CitasView
    }
];

// Creamos el router.
const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;