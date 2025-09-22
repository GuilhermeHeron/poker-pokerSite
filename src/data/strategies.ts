import { Strategy, HandPercentages, PositionStrategy } from '../types';




// --------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------
// ----------------------------------------- mudar mao UTG inicio de raise -------------------------------------------- 
// ----------------------------------------- mudar mao HJ inicio de raise --------------------------------------------- 
// ----------------------------------------- mudar mao CO inicio de raise --------------------------------------------- 
// ----------------------------------------- mudar mao BTN inicio de raise -------------------------------------------- 
// ----------------------------------------- mudar mao SB inicio de raise --------------------------------------------- 
// ----------------------------------------- mudar mao BB inicio de raise --------------------------------------------- 
// -------------------------------------------------------------------------------------------------------------------- 
// -------------------------------------------------------------------------------------------------------------------- 


// "criar grafico": (hand) => {
//   switch (hand) {
//     case "AA": return { raise: 0, call: 100, fold: 0, allin: 0 };
//     // ... outras mãos ...
//     default: return { raise: 0, call: 0, fold: 100, allin: 0 }; // Adicione um default
//   }
// }, 




// Função auxiliar para gerar todas as mãos possíveis
const generateAllHands = (): string[] => {
  const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
  const hands: string[] = [];

  // Gerar todos os pares
  ranks.forEach(rank => {
    hands.push(`${rank}${rank}`);
  });

  // Gerar todas as mãos não-pareadas
  ranks.forEach((rank1, i) => {
    ranks.forEach((rank2, j) => {
      if (i < j) { // Evitar duplicações
        hands.push(`${rank1}${rank2}s`); // suited
        hands.push(`${rank1}${rank2}o`); // offsuit
      }
    });
  });

  return hands;
};

// Função para criar uma estratégia completa
const createStrategy = (
  name: string,
  description: string,
  positionHandlers: {
    [position: string]: {
      [action: string]: (hand: string) => HandPercentages
    }
  }
): Strategy => {
  const positions: { [position: string]: PositionStrategy } = {};

  const allHands = generateAllHands();

  // Para cada posição, gerar estratégias para todas as mãos e ações
  Object.keys(positionHandlers).forEach(position => {
    positions[position] = {};

    Object.keys(positionHandlers[position]).forEach(action => {
      positions[position][action] = allHands.map(hand => ({
        hand,
        percentages: positionHandlers[position][action](hand)
      }));
    });
  });

  return {
    name,
    description,
    positions
  };
};




// ----------------------------------------- mudar mao UTG inicio de raise -------------------------------------------- 
export const pokerStrategy: Strategy = createStrategy(
  "GTO Poker Strategy",
  "Estratégia de poker baseada em princípios GTO (Game Theory Optimal)",
  {
    "UTG": {
      "RFI 2bb": (hand) => {
        // Estratégia RFI para UTG (existente)
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "55": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "44": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "33": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "22": return { raise: 25, call: 0, fold: 75, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K7s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K6s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K5s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "QTo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B HJ 6.5bb": (hand) => {
        // Nova estratégia para UTG vs 3bet do HJ
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "JJ": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "88": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 75, call: 25, fold: 100, allin: 0 };
          case "A4s": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "QTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B CO 6.5bb": (hand) => {
        // Nova estratégia para UTG vs 3bet do CO
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "TT": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "88": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "ATs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "QTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BTN 7.5bb": (hand) => {
        // Nova estratégia para UTG vs 3bet do BTN
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "TT": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "88": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "33": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "22": return { raise: 0, call: 75, fold: 25, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "ATs": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTs": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          // case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 25, fold: 50, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B SB 10bb": (hand) => {
        // Nova estratégia para UTG vs 3bet do SB
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "JJ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "88": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "22": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 27, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "QTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BB 12bb": (hand) => {
        // Nova estratégia para UTG vs 3bet do BB
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QQ": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "JJ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "TT": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "99": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "88": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A8s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "A4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJs": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "KTs": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "QTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          // case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      }
    },


    // ----------------------------------------- mudar mao HJ inicio de raise --------------------------------------------- 
    "HJ": {
      "RFI 2bb": (hand) => {
        // Estratégia RFI para HJ (existente)
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "55": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "44": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "33": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "22": return { raise: 25, call: 0, fold: 75, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "Q6s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI UTG 2bb": (hand) => {
        // Nova estratégia para HJ vs 3bet do UTG
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "88": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A8s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      // Adicione outras ações para HJ
      "vs 3B CO 6.5bb": (hand) => {
        // Estratégia simplificada
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "TT": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "77": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "A4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "QTs": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AQo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BTN 7.5bb": (hand) => {
        // Estratégia simplificada
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "99": return { raise: 50, call: 25, fold: 25, allin: 0 };
          case "88": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "22": return { raise: 0, call: 75, fold: 25, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 50, call: 25, fold: 25, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 25, call: 0, fold: 100, allin: 0 };
          case "QTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 50, fold: 25, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B SB 11bb": (hand) => {
        // Estratégia simplificada
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "JJ": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "88": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "A4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 25, fold: 25, allin: 0 };
          case "KTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AQo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BB 12.3bb": (hand) => {
        // Estratégia simplificada
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QQ": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "JJ": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "TT": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "88": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "77": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A8s": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "QTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          // case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI UTG 2.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "55": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "44": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "33": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "22": return { raise: 25, call: 0, fold: 75, allin: 0 };
          
          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A2s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          
          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "Q6s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Oito suited
          case "87s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Dama offsuit
          case "QJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Valete offsuit
          case "JTo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          
          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };        
        }
      }
    },



    // ----------------------------------------- mudar mao CO inicio de raise --------------------------------------------- 
    "CO": {
      "RFI 2.3bb": (hand) => {
        // Estratégia RFI para CO (existente)
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "55": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "44": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "33": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "22": return { raise: 50, call: 0, fold: 50, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q4s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "86s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9o": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9o": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      // Adicione outras ações para CO
      "vs RFI UTG 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A8s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI HJ 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A8s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "KJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      // Adicione outras ações para CO
      "vs 3B BTN 7.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "77": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "A8s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AJo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B SB 11.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "77": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "22": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BB 13.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "JJ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "TT": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "88": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "77": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "66": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "A8s": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J6s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T6s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "96s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "95s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "94s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "93s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "92s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "85s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "84s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "83s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "82s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "75s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "74s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "73s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "72s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          // case "64s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "63s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "62s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          // case "53s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "52s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          // case "43s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "42s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três suited
          // case "32s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "A4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "A2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "K8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "K2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "Q9o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "Q2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "J8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "J2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          // case "T8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "T2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove offsuit
          // case "98o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "97o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "96o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "95o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "94o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "93o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "92o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito offsuit
          // case "87o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "86o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "85o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "84o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "83o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "82o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete offsuit
          // case "76o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "75o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "74o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "73o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "72o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis offsuit
          // case "65o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "64o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "63o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "62o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco offsuit
          // case "54o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "53o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "52o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro offsuit
          // case "43o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          // case "42o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três offsuit
          // case "32o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      }
    },




    // ----------------------------------------- mudar mao BTN inicio de raise -------------------------------------------- 
    "BTN": {
      "RFI 2.5bb": (hand) => {
        // Estratégia RFI para BTN (existente)
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "55": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "44": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "33": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "22": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "96s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "86s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "85s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "75s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8o": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8o": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      // Adicione outras ações para BTN
      "vs RFI UTG 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "88": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A8s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI HJ 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "88": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A7s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI CO 2.3bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A6s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B SB 12bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BB 13bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 25, fold: 50, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      }
    },






    // ----------------------------------------- mudar mao SB inicio de raise --------------------------------------------- 
    "SB": {
      "RFI 3bb": (hand) => {
        // Estratégia RFI para SB (existente)
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "55": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "44": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "33": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "22": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q3s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q2s": return { raise: 100, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T7s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T6s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T5s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "96s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "86s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "85s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "75s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "74s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "64s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "53s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A6o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A5o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8o": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8o": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8o": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      // Adicione outras ações para SB
      "vs RFI UTG 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "88": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "AJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI HJ 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "88": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "J9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "KJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI CO 2.3bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "77": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "66": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A8s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "T8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "ATo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI BTN 2.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "88": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "77": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "66": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "55": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "44": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A8s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A7s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "A2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "Q9s": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "Q8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATo": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "KTo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs 3B BB 10bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 50, call: 0, fold: 0, allin: 50 };
          case "99": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "77": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "66": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "44": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "33": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "22": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A5s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A4s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A3s": return { raise: 0, call: 50, fold: 0, allin: 50 };
          case "A2s": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 0, call: 75, fold: 0, allin: 25 };
          case "KJs": return { raise: 0, call: 0, fold: 0, allin: 100 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "K7s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5s": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "97s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "86s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "75s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "64s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "53s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 25, call: 0, fold: 0, allin: 75 };
          case "AQo": return { raise: 0, call: 25, fold: 0, allin: 75 };
          case "AJo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "ATo": return { raise: 75, call: 0, fold: 25, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "KTo": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "QTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 0, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 0, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      }
    },





    // ----------------------------------------- mudar mao BB inicio de raise --------------------------------------------- 
    "BB": {
      "vs RFI UTG 2bb": (hand) => {
        // Estratégia RFI para BB (existente)
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "TT": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 25, call: 75, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 75, fold: 25, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "T4s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "T3s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "93s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "92s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "75s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 75, fold: 25, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T8o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "97o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "86o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      // Adicione outras ações para BB
      "vs RFI HJ 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "TT": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 25, call: 75, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "QTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J9s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "T8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T4s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "T3s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "T2s": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "93s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "92s": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "82s": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "75s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A5o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "K8o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "K7o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K6o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T8o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "97o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "86o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI CO 2.3bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 25, call: 75, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "J9s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "75s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 75, fold: 25, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A8o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A7o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI BTN 2.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "T4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T3s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "86s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "75s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A8o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A7o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A5o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A4o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q9o": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI SB 3bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "88": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A7s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "A4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K7s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K6s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "J9s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "T8s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T4s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T3s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T2s": return { raise: 25, call: 75, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "97s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "93s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "75s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6o": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A5o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3o": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A2o": return { raise: 75, call: 25, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K8o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K7o": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K6o": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K5o": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8o": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8o": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "J7o": return { raise: 25, call: 0, fold: 75, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T8o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T7o": return { raise: 50, call: 0, fold: 50, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "97o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI UTG 2.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "TT": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K5s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K2s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "75s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "64s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AQo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "A9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "KTo": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "QTo": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI HJ 2.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "TT": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 25, call: 75, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KTs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K5s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K4s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "K2s": return { raise: 0, call: 75, fold: 25, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 25, call: 50, fold: 25, allin: 0 };
          case "Q4s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "75s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "64s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KTo": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "QTo": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI CO 2.5bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "99": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "88": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "77": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "66": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "55": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A5s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "A4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 25, call: 75, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "QTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "Q9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q4s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "Q2s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J6s": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "J5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "97s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "86s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "75s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "73s": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "64s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "62s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "53s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 50, fold: 50, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "AJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "ATo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A5o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "A4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "A2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "KTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "K2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T8o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T7o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "97o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "96o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "86o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "75o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "64o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "53o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },
      "vs RFI BTN 2bb": (hand) => {
        switch (hand) {
          // Pares
          case "AA": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KK": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "QQ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "JJ": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "TT": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "99": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "88": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "77": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "66": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "55": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "44": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "33": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "22": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás suited
          case "AKs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AJs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "ATs": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "A4s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "A3s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Rei suited
          case "KQs": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "KJs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "KTs": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "K9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K8s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K7s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dama suited
          case "QJs": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "Q9s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q7s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q5s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Valete suited
          case "JTs": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "J9s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "J6s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Dez suited
          case "T9s": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "T8s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T7s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "T6s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "T5s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T4s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T3s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T2s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Nove suited
          case "98s": return { raise: 50, call: 50, fold: 0, allin: 0 };
          case "97s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "96s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "95s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "94s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "93s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "92s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Oito suited
          case "87s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "86s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "85s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "84s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "83s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "82s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Sete suited
          case "76s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "75s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "74s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "73s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "72s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Seis suited
          case "65s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "64s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "63s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "62s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Cinco suited
          case "54s": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "53s": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "52s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Quatro suited
          case "43s": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "42s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Três suited
          case "32s": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Ás offsuit
          case "AKo": return { raise: 100, call: 0, fold: 0, allin: 0 };
          case "AQo": return { raise: 75, call: 25, fold: 0, allin: 0 };
          case "AJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "ATo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A8o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A7o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A6o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A5o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A4o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "A3o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "A2o": return { raise: 0, call: 100, fold: 0, allin: 0 };

          // Mãos com Rei offsuit
          case "KQo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "KJo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "KTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K8o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K7o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K6o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K5o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "K4o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K3o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "K2o": return { raise: 0, call: 25, fold: 75, allin: 0 };

          // Mãos com Dama offsuit
          case "QJo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "QTo": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "Q8o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q7o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q6o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "Q5o": return { raise: 0, call: 75, fold: 25, allin: 0 };
          case "Q4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "Q2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Valete offsuit
          case "JTo": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J9o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J8o": return { raise: 25, call: 75, fold: 0, allin: 0 };
          case "J7o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "J6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "J2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Dez offsuit
          case "T9o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T8o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T7o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "T6o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T5o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T4o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T3o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "T2o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Nove offsuit
          case "98o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "97o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "96o": return { raise: 0, call: 25, fold: 75, allin: 0 };
          case "95o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "94o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "93o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "92o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Oito offsuit
          case "87o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "86o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "85o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "84o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "83o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "82o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Sete offsuit
          case "76o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "75o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "74o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "73o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "72o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Seis offsuit
          case "65o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "64o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "63o": return { raise: 0, call: 0, fold: 100, allin: 0 };
          case "62o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Cinco offsuit
          case "54o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "53o": return { raise: 0, call: 100, fold: 0, allin: 0 };
          case "52o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Quatro offsuit
          case "43o": return { raise: 0, call: 50, fold: 50, allin: 0 };
          case "42o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Mãos com Três offsuit
          case "32o": return { raise: 0, call: 0, fold: 100, allin: 0 };

          // Valor padrão para mãos não especificadas (não deve ocorrer se todas as mãos estiverem definidas)
          default: return { raise: 0, call: 0, fold: 0, allin: 0 };
        }
      },

    }
  }
);

// Exportar a estratégia
export const getStrategy = () => pokerStrategy;

export const allStrategies = [pokerStrategy]; 