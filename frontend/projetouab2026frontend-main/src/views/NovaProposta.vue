<template>
  <div class="proposta-page">
    <div class="container py-4 text-start">
      <div class="row justify-content-center">
        <div class="col-12 col-lg-9 bg-white p-4 rounded-4 shadow-sm border">
          <h2 class="title-acad mb-4 border-bottom pb-2">
            <i class="fas fa-file-medical me-2"></i>
            {{ isEditMode ? "Editar Proposta" : "Nova Proposta de Projeto" }}
          </h2>

          <form @submit.prevent="submeterProposta">
            <div class="mb-3">
              <label class="form-label fw-bold text-secondary"
                >Título do Projeto *</label
              >
              <input
                v-model="form.titulo"
                type="text"
                class="form-control"
                required
                placeholder="Ex: Sistema de Gestão com IA"
              />
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold text-secondary"
                >Descrição e Objetivos *</label
              >
              <textarea
                v-model="form.descricaoObjetivos"
                class="form-control"
                rows="4"
                required
                placeholder="Detalhes do projeto..."
              ></textarea>
            </div>

            <div class="mb-3">
              <label class="form-label fw-bold text-secondary"
                >Tecnologias / Palavras-Chave</label
              >
              <input
                v-model="palavrasInput"
                type="text"
                class="form-control"
                placeholder="Ex: Vue.js, Node.js, MongoDB"
              />
            </div>

            <div class="row mt-4">
              <div class="col-md-6 mb-3">
                <label class="form-label fw-bold label-destaque"
                  >Coorientadores (Opcional)</label
                >
                <select
                  v-model="form.coorientadores"
                  class="form-select select-custom"
                  multiple
                >
                  <option v-for="d in docentes" :key="d._id" :value="d._id">
                    Prof. {{ d.nome }} {{ d.apelido }}
                  </option>
                </select>
                <small class="text-muted"
                  >Mantenha Ctrl para selecionar vários.</small
                >
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label fw-bold label-destaque-alunos"
                  >Alunos Associados (Opcional)</label
                >
                <select
                  v-model="form.alunos"
                  class="form-select select-custom"
                  multiple
                >
                  <option v-for="a in alunos" :key="a._id" :value="a._id">
                    {{ a.numeroAluno }} - {{ a.nome }}
                  </option>
                </select>
                <small
                  v-if="alunos.length === 0"
                  class="text-danger d-block mt-1"
                >
                  ⚠️ Nenhum aluno encontrado na base de dados.
                </small>
              </div>
            </div>

            <div class="text-end mt-4 border-top pt-3">
              <button
                type="button"
                @click="$router.push('/dashboard')"
                class="btn btn-outline-secondary me-2"
              >
                Cancelar
              </button>
              <button
                type="submit"
                class="btn btn-success px-5 fw-bold shadow-sm"
              >
                {{ isEditMode ? "Atualizar Proposta" : "Publicar Projeto" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "NovaProposta",
  data() {
    return {
      form: {
        titulo: "",
        descricaoObjetivos: "",
        coorientadores: [],
        alunos: [],
      },
      palavrasInput: "",
      docentes: [],
      alunos: [],
    };
  },
  computed: {
    isEditMode() {
      return !!this.$route.params.id;
    },
  },
  async mounted() {
    await this.carregarDadosAuxiliares();
    if (this.isEditMode) {
      this.carregarPropostaParaEdicao();
    }
  },
  methods: {
    async carregarDadosAuxiliares() {
      const token = localStorage.getItem("authToken");
      const baseUrl = process.env.VUE_APP_BACKEND_URL;
      try {
        const [resDoc, resAlu] = await Promise.all([
          axios.get(`${baseUrl}/docentes`),
          axios.get(`${baseUrl}/alunos`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);
        this.docentes = resDoc.data;
        this.alunos = resAlu.data;
      } catch (err) {
        console.error("Erro ao carregar listas auxiliares:", err);
      }
    },

    async carregarPropostaParaEdicao() {
      const token = localStorage.getItem("authToken");
      const id = this.$route.params.id;
      try {
        const res = await axios.get(
          `${process.env.VUE_APP_BACKEND_URL}/propostas/${id}`,
          { headers: { Authorization: `Bearer ${token}` } },
        );
        const p = res.data;
        this.form.titulo = p.titulo;
        this.form.descricaoObjetivos = p.descricaoObjetivos;
        this.form.coorientadores = p.coorientadores.map((c) => c._id || c);
        this.form.alunos = p.alunos.map((a) => a._id || a);
        this.palavrasInput = p.palavrasChave ? p.palavrasChave.join(", ") : "";
      } catch (err) {
        alert("Erro ao carregar proposta.");
        this.$router.push("/dashboard");
      }
    },

    async submeterProposta() {
      const token = localStorage.getItem("authToken");
      const baseUrl = process.env.VUE_APP_BACKEND_URL;
      const estadoFinal =
        this.form.alunos.length > 0 ? "atribuída" : "disponível";

      const dados = {
        ...this.form,
        estado: estadoFinal,
        palavrasChave: this.palavrasInput
          ? this.palavrasInput.split(",").map((p) => p.trim())
          : [],
      };

      try {
        if (this.isEditMode) {
          await axios.put(
            `${baseUrl}/propostas/${this.$route.params.id}`,
            dados,
            {
              headers: { Authorization: `Bearer ${token}` },
            },
          );
          alert("Proposta atualizada!");
        } else {
          await axios.post(`${baseUrl}/propostas`, dados, {
            headers: { Authorization: `Bearer ${token}` },
          });
          alert("Proposta criada!");
        }
        this.$router.push("/dashboard");
      } catch (err) {
        alert("Erro ao gravar proposta. Verifique os campos obrigatórios.");
      }
    },
  },
};
</script>

<style scoped>
.proposta-page {
  min-height: 100vh;
  background-color: #f8f9fa;
  background-image: radial-gradient(#dee2e6 0.5px, #f8f9fa 0.5px);
  background-size: 20px 20px;
  padding-bottom: 40px;
}

.title-acad {
  color: #2c3e50;
  font-weight: 800;
  text-transform: uppercase;
}

.label-destaque-alunos {
  color: #1a73e8; 
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.label-destaque {
  color: #2c3e50;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.select-custom {
  height: 140px;
  border-radius: 8px;
  border: 1px solid #ced4da;
}

.form-control {
  border-radius: 8px;
  padding: 0.6rem 1rem;
}

.form-control:focus,
.form-select:focus {
  border-color: #1a73e8;
  box-shadow: 0 0 0 0.25rem rgba(26, 115, 232, 0.1);
}
</style>
