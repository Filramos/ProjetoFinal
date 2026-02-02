<template>
  <div class="perfil-page">
    <div class="content container pt-3 pb-5 text-start">
      <div class="row justify-content-center">
        <div class="col-12 col-lg-10 bg-white p-4 rounded-4 shadow-sm border">
          <div class="row align-items-center mb-4 border-bottom pb-4">
            <div class="col-md-3 text-center mb-3 mb-md-0">
              <img
                :src="`/assets/images/avatars/${avatarUser}.png`"
                alt="Docente"
                class="img-fluid rounded-circle shadow-sm border border-4 border-white profile-avatar"
                @error="(e) => (e.target.src = '/assets/images/avatars/1.png')"
              />
            </div>
            <div class="col-md-9">
              <h2 class="title-acad mb-1">{{ nome }} {{ apelido }}</h2>
              <p class="text-uab-blue fs-5 mb-3 fw-semibold">
                {{ especialidade || "Área de Especialidade não definida" }}
              </p>
              <button
                v-if="!isEditing"
                @click="isEditing = true"
                class="btn btn-uab-blue btn-sm px-4 fw-bold shadow-sm"
              >
                <i class="fas fa-user-edit me-2"></i> Editar Perfil
              </button>
            </div>
          </div>

          <div class="row">
            <div class="col-md-7 border-end">
              <h4
                class="mb-4 text-uab-navy fw-bold small text-uppercase letter-spacing-1"
              >
                Informações Académicas
              </h4>
              <form @submit.prevent="updateProfile">
                <div class="row mb-3">
                  <div class="col-md-6">
                    <label class="form-label fw-bold small text-muted"
                      >NOME</label
                    >
                    <input
                      v-model="nome"
                      :disabled="!isEditing"
                      type="text"
                      class="form-control bg-light-subtle"
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label fw-bold small text-muted"
                      >APELIDO</label
                    >
                    <input
                      v-model="apelido"
                      :disabled="!isEditing"
                      type="text"
                      class="form-control bg-light-subtle"
                      required
                    />
                  </div>
                </div>
                <div class="mb-3">
                  <label class="form-label fw-bold small text-muted"
                    >EMAIL INSTITUCIONAL</label
                  >
                  <input
                    v-model="email"
                    :disabled="!isEditing"
                    type="email"
                    class="form-control bg-light-subtle"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label fw-bold small text-muted"
                    >ESPECIALIDADE / INVESTIGAÇÃO</label
                  >
                  <input
                    v-model="especialidade"
                    :disabled="!isEditing"
                    type="text"
                    class="form-control bg-light-subtle"
                  />
                </div>

                <div v-if="isEditing" class="mt-4 pt-3 border-top d-flex gap-2">
                  <button
                    type="submit"
                    class="btn btn-success px-4 fw-bold shadow-sm"
                  >
                    Guardar
                  </button>
                  <button
                    type="button"
                    @click="cancelUpdate"
                    class="btn btn-outline-secondary px-4"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>

            <div class="col-md-5 mt-4 mt-md-0 ps-md-4">
              <h4
                class="mb-4 text-uab-navy fw-bold text-center small text-uppercase"
              >
                Atividade
              </h4>
              <div class="row g-3">
                <div class="col-6">
                  <div
                    class="card text-center border-0 bg-primary-subtle h-100 p-2 shadow-sm"
                  >
                    <div class="card-body">
                      <h3 class="text-primary fw-bold mb-0">
                        {{ estatisticas.total }}
                      </h3>
                      <small
                        class="text-primary-emphasis fw-bold text-uppercase"
                        style="font-size: 0.6rem"
                        >Propostas</small
                      >
                    </div>
                  </div>
                </div>
                <div class="col-6">
                  <div
                    class="card text-center border-0 bg-success-subtle h-100 p-2 shadow-sm"
                  >
                    <div class="card-body">
                      <h3 class="text-success fw-bold mb-0">
                        {{ estatisticas.atribuidas }}
                      </h3>
                      <small
                        class="text-success-emphasis fw-bold text-uppercase"
                        style="font-size: 0.6rem"
                        >Atribuídas</small
                      >
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Profile",
  data() {
    return {
      nome: "",
      apelido: "",
      email: "",
      especialidade: "",
      avatarUser: localStorage.getItem("avatarUser") || 1,
      isEditing: false,
      dadosOriginais: {},
      estatisticas: { total: 0, atribuidas: 0, alunos: 0 },
    };
  },
  mounted() {
    this.fetchUserProfile();
    this.fetchEstatisticas();
  },
  methods: {
    async fetchUserProfile() {
      const token = localStorage.getItem("authToken");
      const url = `${process.env.VUE_APP_BACKEND_URL}/utilizador/meu-perfil`;
      try {
        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data;
        this.nome = data.nome;
        this.apelido = data.apelido;
        this.email = data.email;
        this.especialidade = data.especialidade;
        this.dadosOriginais = { ...data };
      } catch (err) {
        console.error("Erro perfil:", err);
      }
    },
    async fetchEstatisticas() {
      const token = localStorage.getItem("authToken");
      const url = `${process.env.VUE_APP_BACKEND_URL}/propostas/minhas`;
      try {
        const res = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.estatisticas.total = res.data.length;
        this.estatisticas.atribuidas = res.data.filter(
          (p) => p.estado === "atribuída",
        ).length;
      } catch (err) {
        console.error("Erro estatísticas:", err);
      }
    },
    async updateProfile() {
      const token = localStorage.getItem("authToken");
      const url = `${process.env.VUE_APP_BACKEND_URL}/utilizador/meu-perfil`;
      try {
        await axios.put(
          url,
          {
            nome: this.nome,
            apelido: this.apelido,
            email: this.email,
            especialidade: this.especialidade,
          },
          { headers: { Authorization: `Bearer ${token}` } },
        );
        alert("Perfil atualizado!");
        this.isEditing = false;
        this.dadosOriginais = {
          nome: this.nome,
          apelido: this.apelido,
          email: this.email,
          especialidade: this.especialidade,
        };
      } catch (err) {
        alert("Erro ao guardar.");
      }
    },
    cancelUpdate() {
      Object.assign(this, this.dadosOriginais);
      this.isEditing = false;
    },
  },
};
</script>

<style scoped>
.perfil-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
}
.title-acad {
  color: #2c3e50;
  font-weight: 800;
}
.text-uab-blue {
  color: #1a73e8;
}
.profile-avatar {
  max-width: 140px;
  background-color: white;
}

.btn-uab-blue {
  background-color: #1a73e8;
  color: white;
  border: none;
  transition: all 0.2s ease-in-out;
  border-radius: 8px;
}
.btn-uab-blue:hover {
  background-color: #1557b0;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(26, 115, 232, 0.2) !important;
  opacity: 1 !important;
}
</style>
