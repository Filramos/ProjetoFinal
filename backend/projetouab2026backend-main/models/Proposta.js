const mongoose = require("mongoose");

const PropostaSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true },
    orientador_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Docente",
      required: true,
    },
    coorientadores: [{ type: mongoose.Schema.Types.ObjectId, ref: "Docente" }],
    palavrasChave: [{ type: String }],
    alunos: [{ type: mongoose.Schema.Types.ObjectId, ref: "Aluno" }],
    descricaoObjetivos: { type: String, required: true },
    estado: { type: String, default: "disponível" },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Proposta", PropostaSchema, "propostas");
