import { createRouter, createWebHistory } from "vue-router";

import LoginView from "../views/LoginView.vue";
import DashboardView from "../views/DashboardView.vue";
import CitasView from "../views/CitasView.vue";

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
        component: DashboardView,

        // Esta ruta necesita que exista una sesión.
        meta: {
            requiresAuth: true
        }
    },

    {
        path: "/citas",
        component: CitasView,

        // Esta ruta también necesita autenticación.
        meta: {
            requiresAuth: true
        }
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

// =====================================================
// PROTECCIÓN DE RUTAS
// =====================================================
//
// beforeEach se ejecuta antes de cambiar de página.
//
// Aquí comprobamos si el usuario tiene una sesión
// guardada en localStorage.
router.beforeEach((to) => {

    const usuario = localStorage.getItem("usuario");

    // Comprobamos si la página necesita autenticación.
    if (to.meta.requiresAuth && !usuario) {

        // Si no hay sesión, obligamos al usuario
        // a iniciar sesión.
        return "/login";
    }

    // Si el usuario ya inició sesión y trata
    // de volver al login, lo enviamos al Dashboard.
    if (to.path === "/login" && usuario) {
        return "/dashboard";
    }

    // Si todo está correcto, permitimos la navegación.
    return true;
});

export default router;