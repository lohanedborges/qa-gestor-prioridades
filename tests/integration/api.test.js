/**
 * Marcar testes de integração com @integration para facilitar filtros.
 * Este arquivo demonstra criação e processamento via API usando supertest.
 * Requer banco configurado e acessível.
 */
import request from 'supertest';
import dotenv from 'dotenv';
dotenv.config();

// Carrega app real iniciando o servidor? Para simplificar, importamos rotas e DB
// Aqui vamos apenas verificar que rotas existem (sanity).
// Em um cenário real, separaríamos app.listen para outro arquivo.
import express from 'express';
import { connectDB } from '../../src/config/database.js';
import { router as ticketsRouter } from '../../src/routes/tickets.js';

const app = express();
app.use(express.json());
app.use('/api/tickets', ticketsRouter);

describe('@integration API tickets', () => {
  beforeAll(async () => { await connectDB(); }, 30000);

  test('POST /api/tickets cria ticket pendente', async () => {
    const res = await request(app).post('/api/tickets').send({
      titulo: 'Teste Integração',
      descricao: 'Sistema offline',
      tipo_cliente: 'PREMIUM'
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe('PENDENTE');
  }, 30000);
});
