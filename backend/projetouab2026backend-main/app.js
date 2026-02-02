require("dotenv").config();
const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

// --- LIGAÇÃO AO MONGODB ATLAS ---
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Conectado com sucesso ao MongoDB Atlas!"))
  .catch((err) => console.error("❌ Erro ao ligar ao MongoDB:", err));

// --- IMPORTAÇÃO DOS MODELOS ---
const Docente = require("./models/Docente");
const Proposta = require("./models/Proposta");

// --- MIDDLEWARE DE AUTENTICAÇÃO ---
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Acesso negado." });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: "Token expirado." });
    req.user = decoded;
    next();
  });
};

app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const docente = await Docente.findOne({ username });
    if (!docente)
      return res.status(404).json({ message: "Utilizador não encontrado." });

    const isMatch = await bcrypt.compare(password, docente.password_hash);
    if (!isMatch)
      return res.status(400).json({ message: "Password incorreta." });

    const token = jwt.sign(
      { id: docente._id, username: docente.username },
      process.env.JWT_SECRET,
      { expiresIn: "2h" },
    );

    res.json({
      token,
      id: docente._id,
      username: docente.username,
      avatarUser: docente.avatarUser || 1,
      nomeCompleto: `${docente.nome} ${docente.apelido}`,
    });
  } catch (error) {
    res.status(500).json({ message: "Erro no servidor." });
  }
});

app.get("/api/utilizador/meu-perfil", authMiddleware, async (req, res) => {
  try {
    const docente = await Docente.findById(req.user.id).select(
      "-password_hash",
    );
    if (!docente)
      return res.status(404).json({ message: "Docente não encontrado." });
    res.json(docente);
  } catch (error) {
    res.status(500).json({ message: "Erro ao obter perfil." });
  }
});

app.put("/api/utilizador/meu-perfil", authMiddleware, async (req, res) => {
  try {
    const atualizado = await Docente.findByIdAndUpdate(
      req.user.id,
      { $set: req.body },
      { new: true },
    ).select("-password_hash");
    res.json(atualizado);
  } catch (error) {
    res.status(500).json({ message: "Erro ao atualizar." });
  }
});

app.get("/api/propostas/minhas", authMiddleware, async (req, res) => {
  try {
    const minhas = await Proposta.find({ orientador_id: req.user.id });
    res.json(minhas);
  } catch (error) {
    res.status(500).json({ message: "Erro nas propostas." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor na porta ${PORT}`));
