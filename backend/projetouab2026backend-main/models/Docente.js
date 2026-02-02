const mongoose = require("mongoose");
const validator = require("validator");

const DocenteSchema = new mongoose.Schema(
  {
    nome: { type: String, required: true, trim: true },
    apelido: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "E-mail inválido"],
    },
    password_hash: { type: String, required: true },
    especialidade: { type: String },
    tokenSessao: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model("Docente", DocenteSchema, "docentes");
