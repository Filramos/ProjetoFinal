<template>
  <div class="detalhes-page" v-if="proposta">
    <div class="container py-5 text-start">
      <div class="row justify-content-center">
        <div class="col-12 col-lg-10 bg-white p-4 rounded-4 shadow-sm border">
          <div
            class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-3"
          >
            <h2 class="title-acad m-0">{{ proposta.titulo }}</h2>
            <span
              :class="getStatusClass(proposta.estado)"
              class="fs-6 px-3 py-2 rounded-pill shadow-sm"
            >
              {{ proposta.estado }}
            </span>
          </div>

          <div class="row">
            <div class="col-md-8 detailsContent">
              <h4 class="text-uab-blue mb-3 fw-bold">Descrição e Objetivos</h4>
              <p
                class="text-dark border-start border-4 ps-3 py-3 bg-light-subtle rounded border"
              >
                {{ proposta.descricaoObjetivos }}
              </p>

              <h4 class="text-uab-blue mt-4 fw-bold">Equipa de Orientação</h4>
              <div class="bg-light p-3 rounded border">
                <div class="mb-3 pb-2 border-bottom border-white">
                  <i class="fas fa-user-tie me-2 text-secondary"></i>
                  <strong>Orientador Principal:</strong>
                  <span class="text-uab-navy fw-bold"
                    >Prof. {{ proposta.orientador_id.nome }}
                    {{ proposta.orientador_id.apelido }}</span
                  >
                </div>

                <div
                  v-if="
                    proposta.coorientadores && proposta.coorientadores.length
                  "
                >
                  <p class="mb-2 small fw-bold text-muted text-uppercase">
                    Coorientação:
                  </p>
                  <div class="d-flex flex-wrap gap-2">
                    <span
                      v-for="co in proposta.coorientadores"
                      :key="co._id"
                      class="coorientador-chip shadow-sm"
                    >
                      <i class="fas fa-user-graduate me-2 opacity-50"></i>
                      Prof. {{ co.nome }} {{ co.apelido }}
                      <small class="ms-1 opacity-75 fw-normal"
                        >({{ co.especialidade || "Docente" }})</small
                      >
                    </span>
                  </div>
                </div>
              </div>

              <h4 class="text-uab-blue mt-4 fw-bold">Palavras-Chave</h4>
              <div class="mb-4">
                <span
                  v-for="tag in proposta.palavrasChave"
                  :key="tag"
                  class="badge bg-primary-subtle text-primary border border-primary-subtle me-2 px-3 py-2"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>

            <div class="col-md-4">
              <div class="p-3 rounded border bg-light shadow-sm h-100">
                <h5 class="header-alunos mb-3 border-bottom pb-2">
                  Alunos Associados
                </h5>
                <ul
                  class="list-group list-group-flush mb-4 bg-transparent"
                  v-if="proposta.alunos && proposta.alunos.length"
                >
                  <li
                    v-for="aluno in proposta.alunos"
                    :key="aluno._id"
                    class="list-group-item bg-transparent px-0 border-0"
                  >
                    <div class="d-flex align-items-center">
                      <i
                        class="fas fa-user-graduate fa-2x me-3 text-secondary"
                      ></i>
                      <div>
                        <span class="fw-bold d-block">{{ aluno.nome }}</span>
                        <small class="text-muted"
                          >Nº {{ aluno.numeroAluno }}</small
                        >
                      </div>
                    </div>
                  </li>
                </ul>
                <p v-else class="text-muted small italic">
                  Nenhum aluno associado até ao momento.
                </p>

                <div class="mt-4 pt-3 border-top">
                  <p class="small text-muted mb-1">
                    <strong>Criada em:</strong>
                    {{ formatarData(proposta.createdAt) }}
                  </p>
                  <p class="small text-muted">
                    <strong>Última atualização:</strong>
                    {{ formatarData(proposta.updatedAt) }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-4 pt-4 border-top text-center">
            <button
              @click="$router.push('/dashboard')"
              class="btn btn-outline-secondary px-4 me-2"
            >
              <i class="fas fa-arrow-left me-2"></i> Voltar
            </button>
            <button
              v-if="isDonoDaProposta"
              @click="irParaEdicao"
              class="btn btn-warning px-4 fw-bold"
            >
              <i class="fas fa-edit me-2"></i> Editar Proposta
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div
    v-else
    class="detalhes-page d-flex flex-column align-items-center justify-content-center"
  >
    <div class="spinner-grow text-primary" role="status"></div>
    <p class="mt-3 text-muted fw-bold">A aceder aos registos académicos...</p>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "DetalhesProposta",
  data() {
    return {
      proposta: null,
      idDocenteLogado: localStorage.getItem("id_utilizador"),
    };
  },
  computed: {
    isDonoDaProposta() {
      return (
        this.proposta &&
        this.proposta.orientador_id?._id === this.idDocenteLogado
      );
    },
  },
  mounted() {
    this.fetchDetalhes();
  },
  methods: {
    async fetchDetalhes() {
      const id = this.$route.params.id;
      const token = localStorage.getItem("authToken");
      const url = `${process.env.VUE_APP_BACKEND_URL}/propostas/${id}`;

      try {
        const response = await axios.get(url, {
          headers: { Authorization: `Bearer ${token}` },
        });
        this.proposta = response.data;
      } catch (err) {
        console.error("Erro ao carregar detalhes:", err);
        alert("Sessão expirada ou proposta inexistente.");
        this.$router.push("/dashboard");
      }
    },
    getStatusClass(estado) {
      return {
        "badge bg-success-subtle text-success border border-success":
          estado === "disponível",
        "badge bg-primary-subtle text-primary border border-primary":
          estado === "atribuída",
        "badge bg-secondary-subtle text-secondary border border-secondary":
          estado === "concluída",
      };
    },
    formatarData(data) {
      return new Date(data).toLocaleDateString("pt-PT", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    },
    irParaEdicao() {
      this.$router.push(`/proposta/editar/${this.proposta._id}`);
    },
  },
};
</script>

<style scoped>
.detalhes-page {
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
.text-uab-navy {
  color: #2c3e50;
}

.header-alunos {
  color: #1a73e8;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.9rem;
  letter-spacing: 0.5px;
}

.coorientador-chip {
  background-color: #ffffff;
  color: #2c3e50;
  padding: 0.5rem 1rem;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  border: 1px solid #e9ecef;
  transition: all 0.2s ease;
}

.coorientador-chip:hover {
  background-color: #f1f3f5;
  transform: translateY(-2px);
}

.detailsContent p {
  line-height: 1.8;
  font-size: 1.05rem;
}

.badge {
  font-weight: 600;
}
</style>
