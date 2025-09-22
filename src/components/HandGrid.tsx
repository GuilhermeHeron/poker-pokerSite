import React, { useState, useEffect } from 'react';
import { HandPercentages, Strategy, HandStrategy } from '../types';
import { pokerStrategy } from '../data/strategies';
import { convertCardsToHandNotation } from '../utils/cardUtils';

interface HandGridProps {
  selectedPosition: string;
  onHandSelect: (hand: string, percentages: HandPercentages) => void;
  selectedHand: string | null;
  selectedAction: string;
  playerHand?: string[];
}


const HandGrid: React.FC<HandGridProps> = ({ 
  selectedPosition, 
  onHandSelect,
  selectedHand,
  selectedAction,
  playerHand
}) => {
  const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
  
  // State to store hand combinations with percentages
  const [handCombinations, setHandCombinations] = useState<{
    hand: string;
    percentages: HandPercentages;
  }[]>([]);
  
  // Load percentages from strategy data
  useEffect(() => {
    const loadStrategyData = () => {
      // Obter dados da estratégia para a posição e ação selecionadas
      const positionStrategy = pokerStrategy.positions[selectedPosition] || {};
      const positionData = (positionStrategy[selectedAction] as HandStrategy[]) || [];
      const combinations: { hand: string; percentages: HandPercentages }[] = [];
      
      // Generate all possible hand combinations
      ranks.forEach((rank1, i) => {
        ranks.forEach((rank2, j) => {
          let hand = '';
          
          if (i === j) {
            // Pocket pairs
            hand = `${rank1}${rank1}`;
          } else if (i < j) {
            // Suited hands
            hand = `${rank1}${rank2}s`;
          } else {
            // Offsuit hands
            hand = `${rank2}${rank1}o`;
          }
          
          // Find this hand in the strategy data
          const strategyHand = positionData.find((h: { hand: string; percentages: HandPercentages }) => h.hand === hand);
          
          // Use strategy data if available, otherwise use default values
          const percentages = strategyHand ? strategyHand.percentages : {
            raise: 0,
            call: 0,
            fold: 100,
            allin: 0
          };
          
          combinations.push({ hand, percentages });
        });
      });
      
      return combinations;
    };
    
    setHandCombinations(loadStrategyData());
  }, [selectedPosition, selectedAction, ranks]);
  
  // Get background color based on percentages
  const getBackgroundStyle = (percentages: HandPercentages, isPlayerHand: boolean) => {
    // Verificar se é uma mão default (fold 100%)
    const isDefault = percentages.fold === 0 && percentages.raise === 0 && 
                      percentages.call === 0 && percentages.allin === 0;
    
    const baseStyle = {
      background: isDefault 
        ? 'rgba(75, 85, 99, 0.8)' 
        : `linear-gradient(to right, 
            rgba(147, 51, 234, 0.8) 0%, 
            rgba(147, 51, 234, 0.8) ${percentages.allin}%, 
            rgba(220, 38, 38, 0.8) ${percentages.allin}%, 
            rgba(220, 38, 38, 0.8) ${percentages.allin + percentages.raise}%, 
            rgba(22, 163, 74, 0.8) ${percentages.allin + percentages.raise}%, 
            rgba(22, 163, 74, 0.8) ${percentages.allin + percentages.raise + percentages.call}%, 
            rgba(37, 99, 235, 0.8) ${percentages.allin + percentages.raise + percentages.call}%, 
            rgba(37, 99, 235, 0.8) 100%)`,
      transition: 'all 0.3s ease-in-out',
    };
    
    // Add white shadow for player's hand
    if (isPlayerHand) {
      return {
        ...baseStyle,
        boxShadow: '0 0 0 3px rgba(255, 255, 255, 0.7), inset 0 0 10px rgba(255, 255, 255, 0.5)',
        transform: 'scale(1.05)',
        zIndex: 10,
      };
    }
    
    return baseStyle;
  };
  
  return (
    <div className="overflow-x-auto">
      <div className="grid grid-cols-13 gap-1 min-w-[650px]">
        {/* Header row */}
        <div className="bg-gray-700 flex items-center justify-center h-8 font-bold text-base"></div>
        {ranks.map((rank, index) => (
          <div key={index} className="bg-gray-700 flex items-center justify-center h-8 font-bold text-base">
            {rank}
          </div>
        ))}
        
        {/* Grid cells */}
        {ranks.map((rank1, i) => (
          <React.Fragment key={i}>
            {/* Row header */}
            <div className="bg-gray-700 flex items-center justify-center h-8 font-bold text-base">
              {rank1}
            </div>
            
            {/* Hand cells */}
            {ranks.map((rank2, j) => {
              const handIndex = i * ranks.length + j;
              const { hand, percentages } = handCombinations[handIndex] || { 
                hand: '', 
                percentages: { raise: 0, call: 0, fold: 0, allin: 0 } 
              };
              
              // Check if this is the player's selected hand
              const isPlayerHand = playerHand && playerHand.length === 2 && 
                convertCardsToHandNotation(playerHand) === hand;
              
              return (
                <div 
                  key={j}
                  style={getBackgroundStyle(percentages, isPlayerHand)}
                  className="flex items-center justify-center h-11 cursor-pointer"
                  onClick={() => onHandSelect(hand, percentages)}
                  title={`${hand}: All-in ${percentages.allin}% | Raise ${percentages.raise}% | Call ${percentages.call}% | Fold ${percentages.fold}%`}
                >
                  <span className="font-bold text-sm text-white">{hand}</span>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default HandGrid;