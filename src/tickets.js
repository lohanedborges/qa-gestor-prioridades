import express from "express";
const router = express.Router();

router.post("/", (req, res) => {
  const { descricao, tipo_cliente } = req.body;
  const descLower = descricao.toLowerCase();

  let urgencia = "BAIXA";

  // --- PALAVRAS-CHAVE ---
  if (descLower.includes("parado")) urgencia = "CRITICA";
  else if (descLower.includes("lento")) urgencia = "ALTA";
  else if (descLower.includes("dúvida") || descLower.includes("duvida")) urgencia = "MEDIA";

  // --- AJUSTE POR TIPO DE CLIENTE ---
  if (tipo_cliente === "BASICO") {
    if (urgencia === "CRITICA") urgencia = "ALTA";
    else if (urgencia === "ALTA") urgencia = "MEDIA";
    else urgencia = "BAIXA";
  } else if (tipo_cliente === "GRATUITO") {
    if (urgencia === "CRITICA") urgencia = "MEDIA";
    else urgencia = "BAIXA";
  }

  return res.json({ urgencia });
});

export default router;
