/**
 * Converte duas cartas para a notação padrão de mãos de poker
 * @param cards Array de duas cartas no formato "A♥", "K♦", etc.
 * @returns Notação de mão como "AKs" (suited - mesmo naipe) ou "QTo" (offsuit - naipes diferentes) ou null se entrada inválida
 */
export const convertCardsToHandNotation = (cards: string[]): string | null => {
  if (cards.length !== 2) return null;
  
  // Extrair ranks e naipes
  const rank1 = cards[0][0];
  const rank2 = cards[1][0];
  const suit1 = cards[0].slice(1);
  const suit2 = cards[1].slice(1);
  
  // Verificar se é um par
  if (rank1 === rank2) {
    return `${rank1}${rank1}`;
  }
  
  // Determinar se é suited (mesmo naipe) ou offsuit (naipes diferentes)
  const isSuited = suit1 === suit2;
  
  // Ordenar ranks (rank maior primeiro)
  const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
  const rank1Index = ranks.indexOf(rank1);
  const rank2Index = ranks.indexOf(rank2);
  
  if (rank1Index < rank2Index) {
    return `${rank1}${rank2}${isSuited ? 's' : 'o'}`;
  } else {
    return `${rank2}${rank1}${isSuited ? 's' : 'o'}`;
  }
}; 