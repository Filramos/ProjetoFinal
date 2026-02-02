<template>
  <div class="landing-page">
    <div
      v-if="errorMessage"
      class="alert alert-danger shadow-sm error-floating border-0 rounded-pill px-4"
    >
      <i class="fas fa-exclamation-circle me-2"></i> {{ errorMessage }}
    </div>

    <div
      class="container d-flex flex-column align-items-center justify-content-center min-vh-100"
    >
      <div class="text-center mb-5 title-section">
        <h1 class="display-4 fw-bold text-uab-navy mb-0">
          Portal Académico 2026
        </h1>
        <div class="badge bg-uab-blue px-3 py-2 mt-2 rounded-pill shadow-sm">
          Gestão de Propostas de Projeto Final
        </div>
      </div>

      <div class="login-card bg-white p-5 rounded-4 shadow-lg border-0">
        <div class="row align-items-center">
          <div class="col-lg-5 text-center border-end d-none d-lg-block pe-5">
            <img
              src="@/assets/logo.png"
              alt="Logotipo"
              class="img-fluid mb-3"
              style="max-height: 120px"
            />
            <h5 class="text-uab-navy fw-bold small">UNIVERSIDADE ABERTA</h5>
            <p class="text-muted extra-small">
              Inovação e Excelência Académica
            </p>
          </div>

          <div class="col-lg-7 ps-lg-5">
            <div class="mb-4">
              <h3 class="fw-bold text-uab-navy">Bem-vindo</h3>
              <p class="text-muted small">
                Inicie sessão para aceder à sua área docente.
              </p>
            </div>

            <form @submit.prevent="login">
              <div class="mb-3">
                <label class="form-label small fw-bold text-muted"
                  >USERNAME</label
                >
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0"
                    ><i class="fas fa-user text-muted"></i
                  ></span>
                  <input
                    v-model="username"
                    type="text"
                    class="form-control bg-light border-start-0"
                    placeholder="Insira o seu utilizador"
                    required
                  />
                </div>
              </div>

              <div class="mb-4">
                <label class="form-label small fw-bold text-muted"
                  >PASSWORD</label
                >
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0"
                    ><i class="fas fa-lock text-muted"></i
                  ></span>
                  <input
                    v-model="password"
                    type="password"
                    class="form-control bg-light border-start-0"
                    placeholder="password here"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                class="btn btn-uab-blue w-100 py-3 fw-bold rounded-3 shadow-sm"
              >
                ENTRAR NO PORTAL <i class="fas fa-sign-in-alt ms-2"></i>
              </button>
            </form>

            <div class="mt-4 pt-3 border-top text-center">
              <router-link
                to="/register"
                class="text-uab-blue text-decoration-none fw-bold small hover-underline me-3"
              >
                Novo Docente? Registe-se
              </router-link>
              <router-link
                to="/forgot"
                class="text-muted text-decoration-none small hover-underline"
              >
                Recuperar Senha
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <p class="mt-5 text-uab-navy opacity-50 extra-small">
        © 2026 Sistema de Gestão de Projetos Académicos
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "LandingPage",
  data() {
    return { username: "", password: "", errorMessage: "" };
  },
  methods: {
    async login() {
      try {
        const res = await axios.post(
          `${process.env.VUE_APP_BACKEND_URL}/auth/login`,
          {
            username: this.username,
            password: this.password,
          },
        );

        if (res.data.token) {
          localStorage.setItem("authToken", res.data.token);
          localStorage.setItem("username", res.data.username);
          localStorage.setItem("id_utilizador", res.data.id);
          localStorage.setItem("avatarUser", res.data.avatarUser);
          this.$router.push("/dashboard");
        }
      } catch (error) {
        this.errorMessage =
          error.response?.data?.message || "Credenciais inválidas.";
        setTimeout(() => {
          this.errorMessage = "";
        }, 4000);
      }
    },
  },
};
</script>

<style scoped>
.landing-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
  position: relative;
}

.text-uab-navy {
  color: #2c3e50;
}
.text-uab-blue {
  color: #1a73e8;
}
.bg-uab-blue {
  background-color: #1a73e8;
  color: white;
}

.login-card {
  width: 100%;
  max-width: 850px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.8) !important;
}

.form-control {
  border: 1px solid #e9ecef;
  padding: 12px;
}

.form-control:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 0.25rem rgba(26, 115, 232, 0.1);
}

.btn-uab-blue {
  background-color: #1a73e8;
  color: white;
  border: none;
  transition: all 0.3s ease;
}

.btn-uab-blue:hover {
  background-color: #1557b0;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(26, 115, 232, 0.3) !important;
}

.error-floating {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1050;
}

.extra-small {
  font-size: 0.75rem;
  font-weight: 700;
}
.hover-underline:hover {
  text-decoration: underline !important;
}
</style>
