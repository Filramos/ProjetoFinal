<template>
  <div
    class="forgot-password-page d-flex align-items-center justify-content-center"
  >
    <div class="container d-flex flex-column align-items-center">
      <div class="text-center mb-4">
        <h2 class="fw-bold text-uab-navy">Recuperar Senha</h2>
        <p class="text-muted small px-3">
          Insira o seu e-mail institucional para receber as instruções de
          acesso.
        </p>
      </div>

      <div class="auth-card bg-white p-4 p-md-5 rounded-4 shadow-lg border-0">
        <form @submit.prevent="recoverPassword">
          <div class="mb-4">
            <label class="form-label small fw-bold text-muted text-uppercase"
              >E-mail de Registo</label
            >
            <div class="input-group">
              <span class="input-group-text bg-light border-end-0">
                <i class="fas fa-envelope text-muted"></i>
              </span>
              <input
                v-model="email"
                type="email"
                class="form-control bg-light border-start-0"
                placeholder="exemplo@uab.pt"
                required
              />
            </div>
          </div>

          <div class="d-flex gap-3 mt-4">
            <router-link
              to="/"
              class="btn btn-outline-secondary w-50 py-2 fw-bold rounded-3"
            >
              CANCELAR
            </router-link>
            <button
              type="submit"
              class="btn btn-uab-blue w-50 py-2 fw-bold rounded-3 shadow-sm"
            >
              ENVIAR <i class="fas fa-paper-plane ms-2 small"></i>
            </button>
          </div>
        </form>
      </div>

      <p class="mt-5 text-uab-navy opacity-50 extra-small text-uppercase">
        © 2026 Portal Académico de Projetos
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ForgotPassword",
  data() {
    return {
      email: "",
    };
  },
  methods: {
    async recoverPassword() {
      try {
        const url = `${process.env.VUE_APP_BACKEND_URL}/forgot/recuperar-password`;
        await axios.post(url, { email: this.email });

        alert(
          "Instruções enviadas! Verifique o seu e-mail (ou o terminal do VS Code).",
        );
      } catch (error) {
        const msg =
          error.response?.status === 404
            ? "Utilizador não encontrado."
            : "Erro ao enviar instruções.";
        alert(msg);
      }
    },
  },
};
</script>

<style scoped>
.forgot-password-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  /* Padrão de pontos académico idêntico ao Dashboard */
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
}

.text-uab-navy {
  color: #2c3e50;
}

.btn-uab-blue {
  background-color: #1a73e8;
  color: white;
  border: none;
  transition: all 0.3s ease;
}

.btn-uab-blue:hover {
  background-color: #1557b0;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(26, 115, 232, 0.2);
}

.auth-card {
  width: 100%;
  max-width: 480px;
  border: 1px solid rgba(0, 0, 0, 0.05) !important;
}

.form-control:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 0.25rem rgba(26, 115, 232, 0.1);
}

.extra-small {
  font-size: 0.7rem;
  letter-spacing: 1px;
}
</style>
