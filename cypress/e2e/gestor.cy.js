// Teste E2E cobrindo o fluxo principal da interface - Gestor de Prioridade
describe('Gestor de Prioridade - E2E', () => {
  it('Cenário 1: PREMIUM + "parado" -> CRITICA', () => {
    cy.visit('/');
    cy.get('#titulo').type('Ticket 1');
    cy.get('#descricao').type('Está parado há horas');
    cy.get('#tipo_cliente').select('PREMIUM');
    cy.contains('button', 'Criar Ticket').click();
    cy.wait(1000);
    cy.get('#pendentes tbody tr').should('have.length.greaterThan', 0);

    cy.contains('button', 'Processar Fila Pendente').click();
    cy.wait(1500);
    cy.get('#classificados tbody tr').last().should('contain.text', 'CRITICA');
  });

  it('Cenário 2: BASICO + "parado" -> ALTA (rebaixada)', () => {
    cy.visit('/');
    cy.get('#titulo').type('Ticket 2');
    cy.get('#descricao').type('Sistema parado');
    cy.get('#tipo_cliente').select('BASICO');
    cy.contains('button', 'Criar Ticket').click();
    cy.wait(1000);
    cy.contains('button', 'Processar Fila Pendente').click();
    cy.wait(1500);
    cy.get('#classificados tbody tr').last().should('contain.text', 'ALTA');
  });

  it('Cenário 3: GRATUITO + "lento" -> BAIXA', () => {
    cy.visit('/');
    cy.get('#titulo').type('Ticket 3');
    cy.get('#descricao').type('Sistema muito lento');
    cy.get('#tipo_cliente').select('GRATUITO');
    cy.contains('button', 'Criar Ticket').click();
    cy.wait(1000);
    cy.contains('button', 'Processar Fila Pendente').click();
    cy.wait(1500);
    cy.get('#classificados tbody tr').last().should('contain.text', 'BAIXA');
  });

  it('Cenário 4: PREMIUM sem palavra-chave -> MÉDIA', () => {
    cy.visit('/');
    cy.get('#titulo').type('Ticket 4');
    cy.get('#descricao').type('Apenas um agradecimento pelo suporte');
    cy.get('#tipo_cliente').select('PREMIUM');
    cy.contains('button', 'Criar Ticket').click();
    cy.wait(1000);
    cy.contains('button', 'Processar Fila Pendente').click();
    cy.wait(1500);
    cy.get('#classificados tbody tr').last().should('contain.text', 'MEDIA');
  });
// it('Cenário: Ticket duplicado não deve ser criado', () => {
//   cy.visit('/');
//   cy.get('#titulo').type('Sistema parado');
//   cy.get('#descricao').type('Tentando criar o mesmo ticket');
//   cy.get('#tipo_cliente').select('PREMIUM');
//   cy.contains('button', 'Criar Ticket').click();
//   cy.contains('Ticket duplicado').should('exist');
// });

});
