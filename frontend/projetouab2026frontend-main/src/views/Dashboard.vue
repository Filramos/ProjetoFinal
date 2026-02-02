<template>
  <div class="dashboard-page">
    <div class="dashboard container pt-3 pb-5">
      <div class="row mb-4 align-items-center">
        <div class="col-12 col-md-8 text-start">
          <h2 class="title-acad mb-1">Minhas Propostas</h2>
          <p class="text-muted small">
            Gira os teus temas de projeto final de curso e acompanha as
            atribuições em tempo real.
          </p>
        </div>
        <div class="col-12 col-md-4 text-md-end mt-2 mt-md-0">
          <router-link
            to="/proposta/nova"
            class="btn btn-uab-green shadow-sm px-4 fw-bold"
          >
            <i class="fas fa-plus me-2"></i> Nova Proposta
          </router-link>
        </div>
      </div>

      <div class="table-card bg-white p-4 rounded-4 shadow-sm border text-dark">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th class="border-0 ps-0">Título do Projeto</th>
                <th class="border-0">Estado</th>
                <th class="border-0">Alunos</th>
                <th class="border-0 text-center">Gestão</th>
              </tr>
            </thead>
            <tbody v-if="minhasPropostas.length > 0">
              <tr v-for="proposta in minhasPropostas" :key="proposta._id">
                <td class="fw-bold text-uab-navy ps-0">
                  {{ proposta.titulo }}
                </td>
                <td>
                  <span :class="getStatusClass(proposta.estado)">
                    {{ proposta.estado }}
                  </span>
                </td>
                <td>
                  <div class="d-flex align-items-center">
                    <i
                      class="fas fa-users-graduate me-2 text-muted opacity-50"
                    ></i>
                    <span class="small fw-semibold"
                      >{{
                        proposta.alunos ? proposta.alunos.length : 0
                      }}
                      associado(s)</span
                    >
                  </div>
                </td>
                <td class="text-center pe-0">
                  <div
                    class="btn-group shadow-sm rounded-3 overflow-hidden"
                    role="group"
                  >
                    <button
                      @click="verDetalhes(proposta._id)"
                      class="btn btn-sm btn-light border-end"
                      title="Ver Detalhes"
                    >
                      <i class="fas fa-eye text-info"></i>
                    </button>
                    <button
                      @click="editarProposta(proposta._id)"
                      class="btn btn-sm btn-light border-end"
                      title="Editar"
                    >
                      <i class="fas fa-edit text-warning"></i>
                    </button>
                    <button
                      @click="eliminarProposta(proposta._id)"
                      class="btn btn-sm btn-light"
                      title="Apagar"
                    >
                      <i class="fas fa-trash text-danger"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>

            <tbody v-else>
              <tr>
                <td colspan="4" class="text-center py-5">
                  <div class="opacity-25 mb-3">
                    <i class="fas fa-folder-open fa-3x"></i>
                  </div>
                  <p class="text-muted italic mb-0">
                    Ainda não criou nenhuma proposta académica.
                  </p>
                  <small class="text-muted"
                    >Clique em "Nova Proposta" para começar o semestre.</small
                  >
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Dashboard",
  data() {
    return { minhasPropostas: [] };
  },
  mounted() {
    this.fetchMinhasPropostas();
  },
  methods: {
    async fetchMinhasPropostas() {
      const token = localStorage.getItem("authToken");
      const url = `${process.env.VUE_APP_BACKEND_URL}/propostas/minhas`;

      try {
        const response = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.minhasPropostas = response.data;
      } catch (err) {
        console.error("Erro ao carregar propostas:", err);
        if (err.response?.status === 401) {
          this.$router.push("/");
        }
      }
    },
    getStatusClass(estado) {
      return {
        "badge rounded-pill bg-success-subtle text-success border border-success px-3":
          estado === "disponível",
        "badge rounded-pill bg-primary-subtle text-primary border border-primary px-3":
          estado === "atribuída",
        "badge rounded-pill bg-secondary-subtle text-secondary border border-secondary px-3":
          estado === "concluída",
      };
    },
    verDetalhes(id) {
      this.$router.push(`/proposta/${id}`);
    },
    editarProposta(id) {
      this.$router.push(`/proposta/editar/${id}`);
    },
    async eliminarProposta(id) {
      if (
        confirm(
          "Tem a certeza que deseja eliminar definitivamente esta proposta?",
        )
      ) {
        const token = localStorage.getItem("authToken");
        const url = `${process.env.VUE_APP_BACKEND_URL}/propostas/${id}`;
        try {
          await axios.delete(url, {
            headers: { Authorization: `Bearer ${token}` },
          });
          this.fetchMinhasPropostas();
        } catch (err) {
          alert(err.response?.data?.message || "Erro ao eliminar.");
        }
      }
    },
  },
};
</script>

<style scoped>
.dashboard-page {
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

.table-card {
  border: 1px solid #eee !important;
}

.table thead th {
  color: #a0aec0;
  text-transform: uppercase;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 1px;
  padding-bottom: 1.5rem;
}

.text-uab-navy {
  color: #2c3e50;
}
.btn-uab-green {
  background-color: #28a745;
  color: white;
  border: none;
}
.btn-uab-green:hover {
  background-color: #218838;
  transform: translateY(-1px);
}

.btn-light {
  background-color: #f8f9fa;
  border-color: #eee;
}

.btn-light:hover {
  background-color: #fff;
}

.badge {
  font-weight: 700;
}
</style>
