<template>
  <div class="docentes-page">
    <div class="docentes container py-4 text-start">
      <div class="header-section mb-4 border-bottom pb-3">
        <h2 class="title-acad">Corpo Docente</h2>
        <p class="text-muted">
          Conheça os orientadores e as suas áreas de especialidade académica.
        </p>
      </div>

      <div class="row">
        <div
          class="col-12 col-md-6 col-lg-4 mb-4"
          v-for="docente in listaDocentes"
          :key="docente._id"
        >
          <div class="card h-100 shadow-sm border-0 docente-card">
            <div class="card-body d-flex align-items-center p-4">
              <div class="me-3 position-relative">
                <img
                  :src="`/assets/images/avatars/${docente.avatarUser || 1}.png`"
                  alt="Avatar"
                  class="rounded-circle border border-3 border-white shadow-sm"
                  style="width: 70px; height: 70px; object-fit: cover"
                />
              </div>

              <div>
                <h5 class="card-title text-uab-navy mb-1 fw-bold">
                  {{ docente.nome }} {{ docente.apelido }}
                </h5>
                <h6
                  class="card-subtitle mb-2 text-uab-blue small fw-bold text-uppercase"
                >
                  <i class="fas fa-microscope me-1"></i>
                  {{ docente.especialidade || "Investigador" }}
                </h6>
                <p class="card-text small text-muted mb-0">
                  <i class="fas fa-envelope me-1"></i> {{ docente.email }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div v-if="listaDocentes.length === 0" class="col-12 text-center py-5">
          <div class="spinner-grow text-primary" role="status"></div>
          <p class="mt-2 text-muted fw-bold">A aceder aos registos...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Docentes",
  data() {
    return { listaDocentes: [] };
  },
  mounted() {
    this.fetchDocentes();
  },
  methods: {
    async fetchDocentes() {
      const url = `${process.env.VUE_APP_BACKEND_URL}/docentes`;
      try {
        const response = await axios.get(url);
        this.listaDocentes = response.data;
      } catch (err) {
        console.error("Erro ao carregar docentes:", err);
      }
    },
  },
};
</script>

<style scoped>
.docentes-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
}
.title-acad {
  color: #2c3e50;
  font-weight: 800;
  letter-spacing: -0.5px;
}
.text-uab-navy {
  color: #2c3e50;
}
.text-uab-blue {
  color: #1a73e8;
}

.docente-card {
  background-color: #ffffff;
  border-radius: 16px;
  transition: all 0.3s ease;
}
.docente-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.08) !important;
}
</style>
