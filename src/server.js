import express from "express";

const app = express();
const PORTA = 3000;

app.use(express.json());

// array em memória
const tarefas = [
  { id: 1, titulo: "Estudar Node", concluida: false }
];

// rota GET
app.get("/tarefas", (req, res) => {
  res.status(200).json(tarefas);
});

// rota POST
app.post("/tarefas", (req, res) => {
  const { titulo } = req.body;

  // validação obrigatória
  if (!titulo || titulo.trim() === "") {
    return res.status(400).json({ erro: "Título é obrigatório." });
  }

  const novaTarefa = {
    id: tarefas.length + 1,
    titulo,
    concluida: false
  };

  tarefas.push(novaTarefa);

  res.status(201).json(novaTarefa);
});
// iniciar servidor
app.listen(PORTA, () => {
  console.log(`Servidor rodando na porta ${PORTA}`);
});