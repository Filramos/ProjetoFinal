<template>
  <div class="propostas-page">
    <div class="propostas container py-4 text-start">
      <div class="header-section mb-4 border-bottom pb-3">
        <h2 class="title-acad">Todas as Propostas</h2>
        <p class="text-muted">
          Consulte todos os projetos disponíveis no portal académico.
        </p>
      </div>

      <div class="row" v-if="propostas.length > 0">
        <div
          class="col-12 col-md-6 col-lg-4 mb-4"
          v-for="p in propostas"
          :key="p._id"
        >
          <div class="card h-100 shadow-sm border-0 proposta-card">
            <div class="card-body d-flex flex-column p-4">
              <div
                class="d-flex justify-content-between align-items-center mb-3"
              >
                <div class="d-flex align-items-center">
                  <img
                    v-if="p.orientador_id"
                    :src="`/assets/images/avatars/${
                      p.orientador_id.avatarUser || 1
                    }.png`"
                    class="rounded-circle border me-2 shadow-sm"
                    style="width: 32px; height: 32px; object-fit: cover"
                    @error="
                      (e) => (e.target.src = '/assets/images/avatars/1.png')
                    "
                  />
                  <i
                    v-else
                    class="fas fa-user-circle me-2 text-muted"
                    style="font-size: 32px"
                  ></i>
                  <small class="text-muted fw-bold"
                    >Prof. {{ p.orientador_id?.nome || "Docente" }}</small
                  >
                </div>
                <span :class="getStatusClass(p.estado)">{{ p.estado }}</span>
              </div>

              <h5 class="card-title text-uab-navy fw-bold mb-2">
                {{ p.titulo }}
              </h5>
              <p
                class="card-text text-muted small flex-grow-1 mb-3 text-truncate-3"
              >
                {{ p.descricaoObjetivos }}
              </p>

              <div class="mb-3">
                <span
                  v-for="tag in p.palavrasChave"
                  :key="tag"
                  class="badge bg-light text-primary border me-1"
                  >#{{ tag }}</span
                >
              </div>

              <router-link
                :to="`/proposta/${p._id}`"
                class="btn btn-uab-blue btn-sm w-100 fw-bold py-2 shadow-sm"
              >
                <i class="fas fa-search-plus me-2"></i>Ver Detalhes
              </router-link>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-5">
        <div class="spinner-grow text-primary" role="status"></div>
        <p class="mt-3 text-muted fw-bold">
          A sincronizar propostas com o servidor...
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Propostas",
  data() {
    return { propostas: [] };
  },
  mounted() {
    this.fetchPropostas();
  },
  methods: {
    async fetchPropostas() {
      const url = `${process.env.VUE_APP_BACKEND_URL}/propostas/todas`;
      try {
        const res = await axios.get(url);
        this.propostas = Array.isArray(res.data) ? res.data : [];
      } catch (err) {
        console.error("Erro ao carregar propostas:", err);
      }
    },
    getStatusClass(estado) {
      return {
        "badge rounded-pill bg-success-subtle text-success border border-success":
          estado === "disponível",
        "badge rounded-pill bg-primary-subtle text-primary border border-primary":
          estado === "atribuída",
        "badge rounded-pill bg-secondary-subtle text-secondary border border-secondary":
          estado === "concluída",
      };
    },
  },
};
</script>

<style scoped>
.propostas-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
}
.title-acad {
  color: #2c3e50;
  font-weight: 800;
  text-transform: uppercase;
}
.text-uab-navy {
  color: #2c3e50;
}
.proposta-card {
  border-radius: 16px;
  transition: transform 0.2s ease;
  background: white;
  border: 1px solid #eee;
}
.proposta-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08) !important;
}
.btn-uab-blue {
  background-color: #1a73e8;
  color: white;
  border: none;
}
.text-truncate-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
