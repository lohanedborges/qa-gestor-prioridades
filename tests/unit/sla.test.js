import { calcularUrgencia } from '../../src/services/sla.js';

describe('Regra de Negócio - SLA', () => {
  test('Cenário 1: PREMIUM com "parado" -> CRITICA', () => {
    expect(calcularUrgencia('PREMIUM', 'Sistema parado')).toBe('CRITICA');
  });

  test('Cenário 2: BASICO com "parado" -> ALTA', () => {
    expect(calcularUrgencia('BASICO', 'Aplicação está parado')).toBe('ALTA');
  });

  test('Cenário 3: GRATUITO com "lento" -> BAIXA', () => {
    expect(calcularUrgencia('GRATUITO', 'Está muito lento hoje')).toBe('BAIXA');
  });

  test('Cenário 4: PREMIUM com "dúvida" e "não funciona" -> CRITICA', () => {
    expect(calcularUrgencia('PREMIUM', 'Tenho uma dúvida, mas está não funciona')).toBe('CRITICA');
  });

  test('Cenário 5: BASICO sem palavras-chave -> BAIXA', () => {
    expect(calcularUrgencia('BASICO', 'Apenas acompanhamento')).toBe('BAIXA');
  });

  test('Cenário 6: PREMIUM com "AJUDA" -> MEDIA', () => {
    expect(calcularUrgencia('PREMIUM', 'PRECISO DE AJUDA')).toBe('MEDIA');
  });
});
