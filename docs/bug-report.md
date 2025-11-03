# Bug Report — Exemplo

**Título:** Mensagem de erro genérica em falha de rede ao criar ticket

**Severidade:** Baixa  
**Componente:** Frontend (web/main.js)

## Passos para reproduzir
1. Abrir a aplicação (`/`).
2. Desconectar a internet (ou derrubar a API).
3. Tentar criar um ticket.

## Resultado Atual
Mensagem "Falha de rede" pouco informativa.

## Resultado Esperado
Mensagem orientativa: "Verifique sua conexão e tente novamente".

## Evidências
- Captura de tela
- Console do navegador

## Sugestão de Correção
Tratar erros 4xx/5xx separadamente do erro de `fetch` (network error), mostrando mensagens amigáveis.
