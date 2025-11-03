# Plano de Testes — Gestor de Prioridade

## 1. Objetivo
Garantir que a aplicação atenda aos requisitos funcionais e não funcionais com o máximo de cobertura possível em curto prazo.

## 2. Escopo
- Frontend (UI/UX): formulário, feedback de erros, atualização dinâmica das filas.
- Backend (API): criação de tickets, processamento em lote, regras RN004.
- Banco: persistência no PostgreSQL.

## 3. Estratégia
Combinar **caixa-preta** (validação por entradas/saídas) com **caixa-branca** (cobertura de ramos na função `calcularUrgencia`).

## 4. Tipos/Categorias de Testes
- Unitários (RN004)
- Integração (API) — diferencial
- E2E (Cypress)
- Smoke
- Regressão leve

## 5. Priorização (curto prazo)
1) Unidade da regra de negócio
2) Fluxo crítico E2E (criar → processar → validar)
3) Tratamento de erros de API/UX
4) Status HTTP por cenário (sucesso e erro)

## 6. Ambientes
- Local com Node 20+ e PostgreSQL 16+ ou Docker compose.

## 7. Matriz de Rastreamento
| Cenário (Enunciado) | Teste Unit | Teste E2E |
|---|---|---|
| 1 | ✔ | ✔ |
| 2 | ✔ | ◻ |
| 3 | ✔ | ✔ |
| 4 | ✔ | ◻ |
| 5 | ✔ | ◻ |
| 6 | ✔ | ◻ |

## 8. Critérios de Saída
- Todos os unitários passam.
- E2E smoke passa.
- README atualizado.
