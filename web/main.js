const API = '/api/tickets';

const msg = document.getElementById('msg');
const form = document.getElementById('ticketForm');
const tabelaPendentes = document.querySelector('#pendentes tbody');
const tabelaClassificados = document.querySelector('#classificados tbody');
const processarBtn = document.getElementById('processar');

function setMsg(text, ok = true) {
  msg.textContent = text;
  msg.className = ok ? 'status-ok' : 'status-err';
  setTimeout(() => (msg.textContent = ''), 2500);
}

async function listar() {
  const [pend, clas] = await Promise.all([
    fetch(API + '?status=PENDENTE').then(r => r.json()),
    fetch(API + '?status=CLASSIFICADO').then(r => r.json()),
  ]);

  tabelaPendentes.innerHTML = pend.map(t => `
    <tr><td>${t.id}</td><td>${t.titulo}</td><td>${t.tipo_cliente}</td><td>${t.status}</td></tr>
  `).join('');

  tabelaClassificados.innerHTML = clas.map(t => `
    <tr><td>${t.id}</td><td>${t.titulo}</td><td>${t.tipo_cliente}</td><td><strong>${t.urgencia_calculada}</strong></td></tr>
  `).join('');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const titulo = document.getElementById('titulo').value.trim();
  const descricao = document.getElementById('descricao').value.trim();
  const tipo_cliente = document.getElementById('tipo_cliente').value;

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, descricao, tipo_cliente })
    });
    if (!res.ok) {
      const err = await res.json();
      setMsg(err.message || 'Erro ao criar', false);
      return;
    }
    setMsg('Ticket criado com sucesso');
    form.reset();
    await listar();
  } catch (err) {
    setMsg('Falha de rede', false);
  }
});

processarBtn.addEventListener('click', async () => {
  try {
    const res = await fetch(API + '/process', { method: 'POST' });
    if (!res.ok) {
      const err = await res.json();
      setMsg(err.message || 'Erro ao processar', false);
      return;
    }
    const data = await res.json();
    setMsg(`Processados: ${data.processed}`);
    await listar();
  } catch (err) {
    setMsg('Falha de rede', false);
  }
});

listar();
