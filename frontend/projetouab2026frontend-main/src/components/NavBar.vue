<template>
  <nav
    class="navbar navbar-expand-lg navbar-light bg-white shadow-sm border-bottom py-1"
  >
    <div class="container-fluid px-lg-5">
      <router-link
        to="/dashboard"
        class="navbar-brand d-flex align-items-center"
      >
        <img
          src="@/assets/logo.png"
          alt="Portal Académico"
          class="navbar-logo me-2"
        />
        <div class="brand-text d-none d-sm-block">
          <span class="fw-bold text-uab-navy d-block lh-1"
            >PORTAL ACADÉMICO</span
          >
          <small class="text-muted fw-normal" style="font-size: 0.65rem"
            >Gestão de Projetos 2026</small
          >
        </div>
      </router-link>

      <button class="navbar-toggler" type="button" @click="toggleMenu">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div
        class="collapse navbar-collapse justify-content-center"
        id="navbarNav"
        ref="navbarMenu"
      >
        <ul class="navbar-nav fw-bold">
          <li class="nav-item mx-1" @click="closeMenu">
            <router-link class="nav-link px-3" to="/dashboard"
              >Dashboard</router-link
            >
          </li>
          <li class="nav-item mx-1" @click="closeMenu">
            <router-link
              class="nav-link px-3"
              to="/propostas"
              :class="{ active: isActivePropostas }"
              >Propostas</router-link
            >
          </li>
          <li class="nav-item mx-1" @click="closeMenu">
            <router-link class="nav-link px-3" to="/docentes"
              >Docentes</router-link
            >
          </li>
          <li class="nav-item mx-1" @click="closeMenu">
            <router-link class="nav-link px-3" to="/perfil"
              >Meu Perfil</router-link
            >
          </li>
        </ul>
      </div>

      <div class="navbar-nav d-flex align-items-center" v-if="isLoggedIn">
        <div
          class="profile-pill d-flex align-items-center bg-light p-1 pe-3 rounded-pill border"
        >
          <img
            v-if="avatarUser"
            :src="`/assets/images/avatars/${avatarUser}.png`"
            alt="avatar"
            class="avatar-nav shadow-sm me-2"
            @error="(e) => (e.target.src = '/assets/images/avatars/1.png')"
          />
          <div class="profile-text text-start me-3">
            <span
              class="d-block fw-bold text-dark lh-1"
              style="font-size: 0.8rem"
              >{{ username }}</span
            >
            <small class="text-uab-blue fw-semibold" style="font-size: 0.65rem"
              >Docente</small
            >
          </div>
          <button class="btn-logout-minimal" @click="logout" title="Sair">
            <i class="fas fa-sign-out-alt"></i>
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBar",
  data() {
    return {
      isLoggedIn: !!localStorage.getItem("authToken"),
      username: localStorage.getItem("username") || "Docente",
      avatarUser: localStorage.getItem("avatarUser") || "1",
    };
  },
  watch: {
    $route() {
      this.isLoggedIn = !!localStorage.getItem("authToken");
      this.username = localStorage.getItem("username") || "Docente";
      this.avatarUser = localStorage.getItem("avatarUser") || "1";
    },
  },
  computed: {
    isActivePropostas() {
      return ["Propostas", "NovaProposta", "DetalhesProposta"].includes(
        this.$route.name,
      );
    },
  },
  methods: {
    toggleMenu() {
      this.$refs.navbarMenu.classList.toggle("show");
    },
    closeMenu() {
      this.$refs.navbarMenu.classList.remove("show");
    },
    logout() {
      localStorage.clear();
      this.isLoggedIn = false;
      this.$router.push("/");
    },
  },
};
</script>

<style scoped>
.navbar-logo {
  height: 32px;
  width: auto;
}
.text-uab-navy {
  color: #2c3e50;
}
.text-uab-blue {
  color: #1a73e8;
}

.nav-link {
  color: #5a6a7a !important;
  font-size: 0.9rem;
  padding: 0.4rem 1rem !important;
  border-radius: 8px;
  transition: all 0.2s;
}

.nav-link:hover,
.router-link-exact-active,
.nav-link.active {
  color: #1a73e8 !important;
  background-color: rgba(26, 115, 232, 0.08);
}

.profile-pill {
  border: 1px solid #e9ecef !important;
  background-color: #f8f9fa !important;
}

.avatar-nav {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid white;
  object-fit: cover;
}

.btn-logout-minimal {
  background: none;
  border: none;
  color: #dc3545;
  font-size: 0.9rem;
  padding: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  transition: transform 0.2s;
}

.btn-logout-minimal:hover {
  transform: scale(1.1);
  color: #a71d2a;
}

@media (max-width: 991px) {
  .navbar-collapse {
    background: white;
    padding: 1rem;
    border-radius: 12px;
    margin-top: 0.5rem;
    box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
  }
}
</style>
