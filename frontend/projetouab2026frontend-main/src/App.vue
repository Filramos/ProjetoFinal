<template>
  <div class="bg-light-portal text-dark min-vh-100 d-flex flex-column">
    <NavBar v-if="isNavBarVisible" />

    <main class="flex-grow-1">
      <router-view />
    </main>

    <AppFooter />
  </div>
</template>

<script>
import NavBar from "./components/NavBar.vue";
import AppFooter from "./components/Footer.vue";
import { computed } from "vue";
import { useRoute } from "vue-router";

export default {
  name: "App",
  components: { NavBar, AppFooter },
  setup() {
    const route = useRoute();
    const isNavBarVisible = computed(() => {
      const noNavBarRoutes = [
        "LandingPage",
        "Register",
        "ForgotPassword",
        "RecoverPassword",
      ];
      return !noNavBarRoutes.includes(route.name);
    });
    return { isNavBarVisible };
  },
};
</script>

<style>
html,
body {
  background-color: #f8f9fa;
  height: 100%;
  margin: 0;
}

#app {
  font-family: "Inter", "Avenir", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-align: center;
  color: #2c3e50;
  min-height: 100vh;
}

.container {
  min-height: 70vh;
  margin-top: 0 !important;
  padding-top: 1.5rem; 
}

.bg-light-portal {
  background-color: #f8f9fa;
}

.row {
  margin-right: 0 !important;
  margin-left: 0 !important;
}

@media screen and (max-width: 991px) {
  .container {
    padding-top: 1rem;
  }
}
</style>
