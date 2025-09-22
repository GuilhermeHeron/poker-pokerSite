import React, { useState } from 'react';
import { convertCardsToHandNotation } from '../utils/cardUtils';

// Componente de ícone de cartas com tamanho maior
const CardsIcon = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="4" width="14" height="18" rx="2" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5"/>
    <rect x="8" y="2" width="14" height="18" rx="2" fill="white" fillOpacity="0.4" stroke="white" strokeWidth="1.5"/>
    <path d="M6 8L8 10L10 8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M12 6L14 8L16 6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);

interface VirtualTableProps {
  onPositionSelect: (position: string) => void;
  selectedPosition: string;
  selectedHand: string | null;
  onCardSelect?: (cards: string[]) => void;
}

const VirtualTable: React.FC<VirtualTableProps> = ({ 
  onPositionSelect, 
  selectedPosition,
  selectedHand,
  onCardSelect
}) => {
  const [selectedRank1, setSelectedRank1] = useState<string | null>(null);
  const [selectedRank2, setSelectedRank2] = useState<string | null>(null);
  const [suitType, setSuitType] = useState<'s' | 'o'>('o');
  const [showCardSelector, setShowCardSelector] = useState(false);
  
  const players = [
    { position: 'BTN' },
    { position: 'SB' },
    { position: 'BB' },
    { position: 'UTG' },
    { position: 'HJ' },
    { position: 'CO' },
  ];

  const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
  
  const handleRank1Select = (rank: string) => {
    setSelectedRank1(rank);
    
    // Se já tiver selecionado a segunda carta, verifique se é um par
    if (selectedRank2 === rank) {
      setSuitType('o'); // Para pares, o tipo de naipe não importa
    }
  };
  
  const handleRank2Select = (rank: string) => {
    setSelectedRank2(rank);
    
    // Se já tiver selecionado a primeira carta, verifique se é um par
    if (selectedRank1 === rank) {
      setSuitType('o'); // Para pares, o tipo de naipe não importa
    }
  };
  
  const handleSuitTypeSelect = (type: 's' | 'o') => {
    // Só permite mudar o tipo se não for um par
    if (selectedRank1 !== selectedRank2) {
      setSuitType(type);
    }
  };
  
  const confirmSelection = () => {
    if (selectedRank1 && selectedRank2) {
      // Criar notação de mão
      let handNotation: string;
      
      if (selectedRank1 === selectedRank2) {
        // Par
        handNotation = `${selectedRank1}${selectedRank1}`;
      } else {
        // Determinar qual rank vem primeiro (o maior)
        const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
        const rank1Index = ranks.indexOf(selectedRank1);
        const rank2Index = ranks.indexOf(selectedRank2);
        
        if (rank1Index < rank2Index) {
          handNotation = `${selectedRank1}${selectedRank2}${suitType}`;
        } else {
          handNotation = `${selectedRank2}${selectedRank1}${suitType}`;
        }
      }
      
      // Notificar o componente pai
      if (onCardSelect) {
        // Criar cartas virtuais para manter compatibilidade
        // Importante: Precisamos garantir que convertCardsToHandNotation() retorne a mesma notação
        let virtualCards: string[];
        
        if (suitType === 's' || selectedRank1 === selectedRank2) {
          // Para suited ou pares, ambas as cartas têm o mesmo naipe
          virtualCards = [
            `${selectedRank1}♠`, 
            `${selectedRank2}♠`
          ];
        } else {
          // Para offsuit, naipes diferentes
          virtualCards = [
            `${selectedRank1}♠`, 
            `${selectedRank2}♥`
          ];
        }
        
        onCardSelect(virtualCards);
        
        // Para debug
        console.log('Mão selecionada:', handNotation);
        console.log('Cartas virtuais:', virtualCards);
        console.log('Convertido de volta:', convertCardsToHandNotation(virtualCards));
      }
      
      // Fechar o seletor
      setShowCardSelector(false);
    }
  };
  
  const resetSelection = () => {
    setSelectedRank1(null);
    setSelectedRank2(null);
    setSuitType('o');
    
    if (onCardSelect) {
      onCardSelect([]);
    }
    
    // Fechar o modal imediatamente
    setShowCardSelector(false);
  };

  const toggleCardSelector = () => {
    setShowCardSelector(!showCardSelector);
  };

  // Formatar a mão selecionada para exibição
  const getDisplayHand = () => {
    if (!selectedRank1 || !selectedRank2) return null;
    
    if (selectedRank1 === selectedRank2) {
      return `${selectedRank1}${selectedRank1}`;
    }
    
    // Determinar qual rank vem primeiro (o maior)
    const ranks = ['A', 'K', 'Q', 'J', 'T', '9', '8', '7', '6', '5', '4', '3', '2'];
    const rank1Index = ranks.indexOf(selectedRank1);
    const rank2Index = ranks.indexOf(selectedRank2);
    
    if (rank1Index < rank2Index) {
      return `${selectedRank1}${selectedRank2}${suitType}`;
    } else {
      return `${selectedRank2}${selectedRank1}${suitType}`;
    }
  };

  return (
    <div className="relative">
      {/* Poker table */}
      <div className="relative w-full h-64 bg-green-900 rounded-full border-8 border-gray-700 flex items-center justify-center mb-6">
        <div className="absolute w-3/4 h-3/4 bg-green-800 rounded-full flex items-center justify-center">
          <div className="text-center">
            {/* Selected hand display */}
            {getDisplayHand() && (
              <div className="flex justify-center mt-2">
                <div className="px-4 py-2 bg-white rounded-md text-black font-bold text-xl">
                  {getDisplayHand()}
                </div>
              </div>
            )}
            
            {/* Card selection button with icon instead of text */}
            <button 
              onClick={toggleCardSelector}
              className="mt-3 p-2 rounded-full hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center mx-auto"
              title={!getDisplayHand() ? "Selecionar Mão" : "Trocar Mão"}
            >
              <CardsIcon />
            </button>
          </div>
        </div>
        
        {/* Player positions */}
        {players.map((player, index) => {
          const angle = (index * 60) * (Math.PI / 180);
          const radius = 110;
          const left = 50 + 45 * Math.cos(angle);
          const top = 50 + 45 * Math.sin(angle);
          
          return (
            <div 
              key={index}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{ 
                left: `${left}%`, 
                top: `${top}%` 
              }}
            >
              <button 
                className={`w-20 h-30 ${player.position === selectedPosition ? 'bg-gray-700 ring-2 ring-blue-400' : 'bg-gray-800'} rounded-full p-2 text-center hover:bg-gray-700 transition-colors duration-200 flex items-center justify-center`}
                onClick={() => onPositionSelect(player.position)}
              >
                <div className="font-bold text-base">{player.position}</div>
              </button>
            </div>
          );
        })}
      </div>
      
      {/* Simplified card selector modal */}
      {showCardSelector && (
        <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-80 rounded-lg z-10 flex items-center justify-center">
          <div className="bg-gray-800 p-4 rounded-lg w-full max-w-md">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold">Selecione sua mão</h3>
              <button 
                onClick={toggleCardSelector}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-1">Primeira carta:</div>
              <div className="flex flex-wrap gap-1">
                {ranks.map(rank => (
                  <button
                    key={`rank1-${rank}`}
                    className={`w-8 h-10 rounded-md flex items-center justify-center font-bold ${
                      selectedRank1 === rank 
                        ? 'bg-blue-700 ring-2 ring-white' 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    onClick={() => handleRank1Select(rank)}
                  >
                    {rank}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-4">
              <div className="text-sm text-gray-400 mb-1">Segunda carta:</div>
              <div className="flex flex-wrap gap-1">
                {ranks.map(rank => (
                  <button
                    key={`rank2-${rank}`}
                    className={`w-8 h-10 rounded-md flex items-center justify-center font-bold ${
                      selectedRank2 === rank 
                        ? 'bg-blue-700 ring-2 ring-white' 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    onClick={() => handleRank2Select(rank)}
                  >
                    {rank}
                  </button>
                ))}
              </div>
            </div>
            
            {selectedRank1 && selectedRank2 && selectedRank1 !== selectedRank2 && (
              <div className="mb-4">
                <div className="text-sm text-gray-400 mb-1">Tipo:</div>
                <div className="flex gap-2">
                  <button
                    className={`px-4 py-2 rounded-md font-bold ${
                      suitType === 's' 
                        ? 'bg-blue-700 ring-2 ring-white' 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    onClick={() => handleSuitTypeSelect('s')}
                  >
                    Suited (s)
                  </button>
                  <button
                    className={`px-4 py-2 rounded-md font-bold ${
                      suitType === 'o' 
                        ? 'bg-blue-700 ring-2 ring-white' 
                        : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                    onClick={() => handleSuitTypeSelect('o')}
                  >
                    Offsuit (o)
                  </button>
                </div>
              </div>
            )}
            
            {selectedRank1 && selectedRank2 && selectedRank1 === selectedRank2 && (
              <div className="mb-4">
                <div className="text-sm text-gray-400">Par selecionado: {selectedRank1}{selectedRank1}</div>
              </div>
            )}
            
            <div className="mt-4 flex justify-end space-x-2">
              <button 
                onClick={resetSelection}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded-md text-sm font-medium"
              >
                Limpar
              </button>
              <button 
                onClick={confirmSelection}
                className={`px-3 py-1 rounded-md text-sm font-medium ${
                  selectedRank1 && selectedRank2 
                    ? 'bg-blue-600 hover:bg-blue-700' 
                    : 'bg-gray-600 cursor-not-allowed'
                }`}
                disabled={!selectedRank1 || !selectedRank2}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
      
      <div className="text-center text-sm text-gray-400">
        Clique em uma posição para selecionar
      </div>
    </div>
  );
};

export default VirtualTable;