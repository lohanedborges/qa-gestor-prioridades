import express from 'express';
import { Ticket } from '../models/Ticket.js';
import { calcularUrgencia } from '../services/sla.js';

export const router = express.Router();

// GET /api/tickets?status=PENDENTE|CLASSIFICADO
router.get('/', async (req, res) => {
  try {
    const where = {};
    if (req.query.status) where.status = req.query.status;
    const tickets = await Ticket.findAll({ where, order: [['id', 'ASC']] });
    res.status(200).json(tickets);
  } catch (err) {
    res.status(500).json({ message: 'Erro ao listar tickets', detail: err.message });
  }
});

// POST /api/tickets
router.post('/', async (req, res) => {
  try {
    const { titulo, descricao, tipo_cliente } = req.body;
    const novoTicket = await Ticket.create({ titulo, descricao, tipo_cliente, status: 'PENDENTE' });
    res.status(201).json(novoTicket);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro ao criar ticket.' });
  }
});

// POST /api/tickets/process
router.post('/process', async (_req, res) => {
  try {
    const pendentes = await Ticket.findAll({ where: { status: 'PENDENTE' } });
    for (const t of pendentes) {
      const urg = calcularUrgencia(t.tipo_cliente, t.descricao);
      t.urgencia_calculada = urg;
      t.status = 'CLASSIFICADO';
      await t.save();
    }
    res.status(200).json({ processed: pendentes.length });
  } catch (err) {
    res.status(500).json({ message: 'Erro ao processar fila', detail: err.message });
  }
});
