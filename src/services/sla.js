/**
 * RN004 - Matriz de decisão de urgência
 */

const keywords = {
  CRITICAS: [/\bparado\b/i, /\boffline\b/i, /n[ãa]o funciona/i, /\bdown\b/i, /fora do ar/i],
  ALTAS: [/\berro\b/i, /\bbug\b/i, /\blento\b/i, /lentid[aã]o/i, /falha de acesso/i],
  MEDIAS: [/d[úu]vida/i, /como fazer/i, /ajuda/i, /orienta[cç][aã]o/i],
};

function maxImpactFromDescription(descricao = '') {
  const text = descricao || '';
  let impact = 'NONE'; // NONE < MEDIAS < ALTAS < CRITICAS

  if (keywords.MEDIAS.some(r => r.test(text))) impact = 'MEDIAS';
  if (keywords.ALTAS.some(r => r.test(text))) impact = 'ALTAS';
  if (keywords.CRITICAS.some(r => r.test(text))) impact = 'CRITICAS'; // highest priority wins
  return impact;
}

/**
 * Calcula urgência com base em tipo_cliente e palavras-chave
 * @param {string} tipo_cliente 'GRATUITO' | 'BASICO' | 'PREMIUM'
 * @param {string} descricao
 * @returns {'BAIXA'|'MEDIA'|'ALTA'|'CRITICA'}
 */
export function calcularUrgencia(tipo_cliente, descricao) {
  const impact = maxImpactFromDescription(descricao);

  switch (tipo_cliente) {
    case 'PREMIUM':
      if (impact === 'CRITICAS') return 'CRITICA';
      if (impact === 'ALTAS') return 'ALTA';
      return 'MEDIA'; // Médias ou nenhuma palavra
    case 'BASICO':
      if (impact === 'CRITICAS') return 'ALTA';
      if (impact === 'ALTAS') return 'MEDIA';
      return 'BAIXA'; // Médias ou nenhuma
    case 'GRATUITO':
      if (impact === 'CRITICAS') return 'MEDIA';
      return 'BAIXA'; // Qualquer outra ou nenhuma
    default:
      throw new Error('tipo_cliente inválido');
  }
}
