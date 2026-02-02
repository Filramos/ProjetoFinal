<template>
  <div class="register-page d-flex align-items-center justify-content-center">
    <div class="container py-5">
      <div class="text-center mb-4">
        <h2 class="fw-bold text-uab-navy">Criar Conta Docente</h2>
        <p class="text-muted small">
          Registe-se para começar a submeter e gerir propostas de projeto.
        </p>
      </div>

      <div
        class="auth-card bg-white p-4 p-md-5 rounded-4 shadow-lg border-0 mx-auto"
      >
        <form @submit.prevent="register">
          <div class="row">
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Nome</label
              >
              <input
                v-model="nome"
                type="text"
                class="form-control bg-light"
                placeholder="Ex: João"
                required
              />
            </div>
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Apelido</label
              >
              <input
                v-model="apelido"
                type="text"
                class="form-control bg-light"
                placeholder="Ex: Silva"
                required
              />
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Nome de utilizador</label
              >
              <input
                v-model="username"
                type="text"
                class="form-control bg-light"
                placeholder="utilizador2026"
                required
              />
            </div>
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Área / Especialidade</label
              >
              <input
                v-model="especialidade"
                type="text"
                class="form-control bg-light"
                placeholder="Ex: IA, Web"
                required
              />
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >E-mail Institucional</label
              >
              <input
                v-model="email"
                type="email"
                class="form-control bg-light"
                placeholder="docente@uab.pt"
                required
              />
            </div>
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Confirmar E-mail</label
              >
              <input
                v-model="confirmEmail"
                type="email"
                class="form-control bg-light"
                placeholder="Repita o e-mail"
                required
              />
            </div>
          </div>

          <div class="row">
            <div class="col-md-6 mb-3 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Senha</label
              >
              <input
                v-model="password"
                type="password"
                class="form-control bg-light"
                placeholder="password here"
                required
              />
            </div>
            <div class="col-md-6 mb-4 text-start">
              <label class="form-label small fw-bold text-muted text-uppercase"
                >Confirmar Senha</label
              >
              <input
                v-model="confirmPassword"
                type="password"
                class="form-control bg-light"
                placeholder="password here"
                required
              />
            </div>
          </div>

          <div class="mb-4 text-start">
            <label
              class="form-label small fw-bold text-muted text-uppercase d-block mb-3"
              >Selecione o seu avatar:</label
            >
            <div
              class="d-flex flex-wrap gap-3 justify-content-center bg-light p-3 rounded-3 border"
            >
              <div
                v-for="avatar in avataresDisponiveis"
                :key="avatar"
                class="avatar-option"
              >
                <img
                  :src="`/assets/images/avatars/${avatar}.png`"
                  :alt="`Avatar ${avatar}`"
                  @click="selectAvatar(avatar)"
                  :class="{ 'selected-avatar': avatarSelecionado === avatar }"
                  class="img-fluid rounded-circle pointer border-avatar shadow-sm"
                />
              </div>
            </div>
          </div>

          <div class="d-flex justify-content-between gap-3 mt-4">
            <router-link
              to="/"
              class="btn btn-outline-secondary w-50 py-3 fw-bold rounded-3"
            >
              CANCELAR
            </router-link>
            <button
              type="submit"
              class="btn btn-uab-blue w-50 py-3 fw-bold rounded-3 shadow-sm"
            >
              FINALIZAR REGISTO <i class="fas fa-check-circle ms-2 small"></i>
            </button>
          </div>
        </form>

        <div class="mt-4 text-center border-top pt-3">
          <p class="text-muted small mb-0">
            Já tem conta?
            <router-link
              to="/"
              class="text-uab-blue fw-bold text-decoration-none hover-underline"
            >
              Inicie sessão aqui
            </router-link>
          </p>
        </div>
      </div>

      <p class="mt-5 text-uab-navy opacity-50 extra-small">
        © 2026 Sistema de Gestão Académica
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import validator from "validator";

export default {
  name: "Register",
  data() {
    return {
      nome: "",
      apelido: "",
      username: "",
      especialidade: "",
      email: "",
      confirmEmail: "",
      password: "",
      confirmPassword: "",
      avataresDisponiveis: [1, 2, 3, 4, 5, 6],
      avatarSelecionado: 1,
    };
  },
  methods: {
    async register() {
      if (!validator.isEmail(this.email)) {
        alert("Por favor, insira um e-mail válido.");
        return;
      }
      if (this.email !== this.confirmEmail) {
        alert("Os e-mails não coincidem.");
        return;
      }
      if (this.password !== this.confirmPassword) {
        alert("As senhas não coincidem.");
        return;
      }

      try {
        await axios.post(`${process.env.VUE_APP_BACKEND_URL}/auth/register`, {
          nome: this.nome,
          apelido: this.apelido,
          username: this.username,
          especialidade: this.especialidade,
          email: this.email,
          password: this.password,
          avatarUser: this.avatarSelecionado,
        });
        alert("Registo efetuado com sucesso!");
        this.$router.push("/");
      } catch (error) {
        alert(error.response?.data?.message || "Erro ao registar docente.");
      }
    },
    selectAvatar(avatar) {
      this.avatarSelecionado = avatar;
    },
  },
};
</script>

<style scoped>
.register-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
}

.text-uab-navy {
  color: #2c3e50;
}
.text-uab-blue {
  color: #1a73e8;
}

.auth-card {
  width: 100%;
  max-width: 750px;
  border: 1px solid rgba(0, 0, 0, 0.05) !important;
}

.form-control {
  border: 1px solid #e9ecef;
  padding: 12px;
  border-radius: 8px;
}

.form-control:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 0.25rem rgba(26, 115, 232, 0.1);
  background-color: #fff !important;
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
}

.pointer {
  cursor: pointer;
}
.border-avatar {
  width: 60px;
  height: 60px;
  border: 3px solid transparent;
  transition: all 0.3s ease;
  object-fit: cover;
}

.selected-avatar {
  border-color: #1a73e8 !important;
  transform: scale(1.1);
  box-shadow: 0 0 15px rgba(26, 115, 232, 0.3);
}

.extra-small {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.hover-underline:hover {
  text-decoration: underline !important;
}
</style>
