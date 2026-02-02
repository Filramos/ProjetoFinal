import { createRouter, createWebHistory } from "vue-router";
import LandingPage from "@/views/LandingPage.vue";
import Register from "@/views/Register.vue";
import ForgotPassword from "@/views/ForgotPassword.vue";
import RecoverPassword from "@/views/RecoverPassword.vue";
import Dashboard from "@/views/Dashboard.vue";
import Profile from "@/views/Profile.vue";
import Propostas from "@/views/Propostas.vue";
import Docentes from "@/views/Docentes.vue";
import NovaProposta from "@/views/NovaProposta.vue";
import DetalhesProposta from "@/views/DetalhesProposta.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/", name: "LandingPage", component: LandingPage },
    { path: "/register", name: "Register", component: Register },
    { path: "/forgot", name: "ForgotPassword", component: ForgotPassword },
    {
      path: "/recover/redefinir-password/:token",
      name: "RecoverPassword",
      component: RecoverPassword,
    },

    {
      path: "/docentes",
      name: "Docentes",
      component: Docentes,
      meta: { requiresAuth: true },
    },
    {
      path: "/dashboard",
      name: "Dashboard",
      component: Dashboard,
      meta: { requiresAuth: true },
    },
    {
      path: "/perfil",
      name: "Profile",
      component: Profile,
      meta: { requiresAuth: true },
    },
    {
      path: "/propostas",
      name: "Propostas",
      component: Propostas,
      meta: { requiresAuth: true },
    },
    {
      path: "/proposta/nova",
      name: "NovaProposta",
      component: NovaProposta,
      meta: { requiresAuth: true },
    },
    {
      path: "/proposta/:id",
      name: "DetalhesProposta",
      component: DetalhesProposta,
      meta: { requiresAuth: true },
    },
    {
      path: "/proposta/editar/:id",
      name: "EditarProposta",
      component: NovaProposta,
      meta: { requiresAuth: true },
    },
  ],
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem("authToken");

  if (
    to.matched.some((record) => record.meta.requiresAuth) &&
    !isAuthenticated
  ) {
    next({ name: "LandingPage" });
  } else {
    next();
  }
});

export default router;
