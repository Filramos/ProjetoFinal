const mongoose = require("mongoose");

const AlunoSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true },
    numeroAluno: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    curso: { type: String, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Aluno", AlunoSchema, "alunos");
