# 🧩 Gestor de Prioridades — Avaliação Prática QA

**Autoria:** Lohane Borges 💜
**Processo Seletivo:** 02521/2025 — Analista de Qualidade de Software Júnior
**Data:** Novembro / 2025

---

## 🎯 Objetivo

O **Gestor de Prioridades** foi desenvolvido como prova prática para demonstrar domínio do ciclo de qualidade de software — da análise à automação de testes.
A aplicação simula a triagem de tickets de suporte, atribuindo níveis de urgência com base em regras de negócio e tipo de cliente.

---

## ⚙️ Tecnologias Utilizadas

| Camada                   | Tecnologias                            |
| ------------------------ | -------------------------------------- |
| **Frontend**             | HTML5, CSS3, JavaScript                |
| **Backend**              | Node.js + Express + Sequelize (SQLite) |
| **Banco de Dados**       | SQLite (persistência local)            |
| **Testes Automatizados** | Cypress 13.17.0                        |
| **Infraestrutura**       | Docker + Docker Compose                |
| **Controle de Versão**   | Git + GitHub                           |

---

## 💻 Funcionalidades

* 🟣 Criação de tickets com título, descrição e tipo de cliente
* 🟢 Classificação automática de urgência
* 🔄 Processamento da fila pendente
* 📋 Listagem de tickets classificados e pendentes
* 💬 Feedback visual de sucesso e erro
* 🧪 Testes automatizados E2E com Cypress

---

## 🧪 Testes Automatizados (Cypress)

Arquivo: `cypress/e2e/gestor.cy.js`

| Cenário                   | Resultado Esperado                           | Status |
| ------------------------- | -------------------------------------------- | ------ |
| PREMIUM + “parado”        | Urgência **CRÍTICA**                         | ✅      |
| BÁSICO + “parado”         | Urgência **ALTA**                            | ✅      |
| GRATUITO + “lento”        | Urgência **BAIXA**                           | ✅      |
| PREMIUM sem palavra-chave | Urgência **MÉDIA**                           | ✅      |
| Ticket duplicado          | Mostrar “Ticket duplicado” (Melhoria futura) | ⚠️     |

---

## 🧠 Cenários em Linguagem Gherkin

```gherkin
Feature: Triagem automática de tickets por urgência

  Scenario: Cliente PREMIUM com sistema parado
    Given que o cliente é do tipo "PREMIUM"
    And o sistema está "parado"
    When o ticket é criado
    Then o sistema deve classificar a urgência como "CRÍTICA"

  Scenario: Cliente BÁSICO com sistema parado
    Given que o cliente é do tipo "BÁSICO"
    And o sistema está "parado"
    When o ticket é criado
    Then a urgência deve ser "ALTA"

  Scenario: Cliente GRATUITO com lentidão
    Given que o cliente é do tipo "GRATUITO"
    And o sistema está "lento"
    When o ticket é criado
    Then a urgência deve ser "BAIXA"

  Scenario: Cliente PREMIUM sem palavra-chave
    Given que o cliente é do tipo "PREMIUM"
    And a descrição não contém palavras críticas
    When o ticket é criado
    Then a urgência deve ser "MÉDIA"
```

---

## 🧩 Melhoria Planejada

**MELH-001 – Validação de Duplicidade de Tickets**
Durante a criação (`POST /api/tickets`), o sistema deve verificar se já existe um ticket com o mesmo **título** e **tipo de cliente**, evitando duplicações.
Status: *Planejado – Iteração futura.*

---

## 📦 Execução Local

### 1️⃣ Inicializar containers

```bash
docker compose up --build
```

### 2️⃣ Acessar a aplicação

* Frontend → [http://localhost:3000](http://localhost:3000)
* API → [http://localhost:3000/api/tickets](http://localhost:3000/api/tickets)

### 3️⃣ Rodar os testes Cypress

```bash
npx cypress open

```
📊 **Relatório de Qualidade de Código (SonarQube):**
Gerado via SonarScanner CLI (modo local).  
Resultado disponível em `/docs/sonarqube_log.txt`.  
Classificação geral: **A (Excelente)** — sem bugs ou vulnerabilidades.

---

## 🏁 Resultado Final

Sistema 100% funcional, testado e documentado.
Demonstra domínio das práticas de QA, automação, versionamento e comunicação técnica.

> Desenvolvido com 💜 por **Lohane Borges**
