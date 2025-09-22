import React, { useState } from 'react';
import { BarChart3, Home, Mail, PieChart, Menu, X, Rows2 } from 'lucide-react';
import Header from './components/Header';
import HandGrid from './components/HandGrid';
import VirtualTable from './components/VirtualTable';
import Footer from './components/Footer';
import { pokerStrategy } from './data/strategies';
import { HandStrategy } from './types';
import { convertCardsToHandNotation } from './utils/cardUtils';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState('UTG');
  const [handPercentages, setHandPercentages] = useState<{ raise: number; call: number; fold: number; allin: number } | null>(null);
  const [selectedHand, setSelectedHand] = useState<string | null>(null);
  const [selectedAction, setSelectedAction] = useState('RFI 2bb');
  const [playerCards, setPlayerCards] = useState<string[]>([]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleHandSelect = (hand: string, percentages: { raise: number; call: number; fold: number; allin: number }) => {
    setSelectedHand(hand);
    setHandPercentages(percentages);
  };

  const handlePositionSelect = (position: string) => {
    setSelectedPosition(position);
    
    // Define ações padrão específicas para cada posição
    const defaultActions = {
      'UTG': 'RFI 2bb',
      'HJ': 'RFI 2bb',
      'CO': 'RFI 2.3bb',
      'BTN': 'RFI 2.5bb',
      'SB': 'RFI 3bb',
      'BB': 'vs RFI UTG 2bb'
    };
    
    // Usa a ação padrão para a posição selecionada
    setSelectedAction(defaultActions[position] || 'RFI 2bb');
  };

  const getActionButtons = () => {
    // Define position-specific action sets
    const positionActions = {
      'UTG': {
        row2: [
          'RFI 2bb',
          'vs 3B HJ 6.5bb',
          'vs 3B CO 6.5bb',
          'vs 3B BTN 7.5bb',
          'vs 3B SB 10bb',
          'vs 3B BB 12bb',
        ],
        row1: [
          '',
          '',
          '',
          '',
          '',
          '',
        ]
      },
      'HJ': {
        row2: [
          'vs RFI UTG 2bb',
          'RFI 2bb',
          'vs 3B CO 6.5bb',
          'vs 3B BTN 7.5bb',
          'vs 3B SB 11bb',
          'vs 3B BB 12.3bb'
        ],
        row1: [
          'vs RFI UTG 2.5bb', 
          '',      
          '',      
          '',      
          '',      
          '',      
        ]
      },
      'CO': {
        row2: [
          'vs RFI UTG 2bb',
          'vs RFI HJ 2bb',
          'RFI 2.3bb',
          'vs 3B BTN 7.5bb',
          'vs 3B SB 11.5bb',
          'vs 3B BB 13.5bb',
        ],
        row1: [
          'vs RFI UTG 2.5bb',
          'vs RFI HJ 2.5bb',
          '',
          '',
          'vs 3B SB 10bb',
          'vs 3B BB 11bb',
        ]
      },
      'BTN': {
        row2: [
          'vs RFI UTG 2bb',
          'vs RFI HJ 2bb',
          'vs RFI CO 2.3bb',
          'RFI 2.5bb',
          'vs 3B SB 12bb',
          'vs 3B BB 13bb',    
        ],
        row1: [
          '',
          '',
          '',
          '',
          'vs 3B SB 10bb',
          'vs 3B BB 11bb',
        ]
      },
      'SB': {
        row2: [
          'vs RFI UTG 2bb',
          'vs RFI HJ 2bb',
          'vs RFI CO 2.3bb',
          'vs RFI BTN 2.5bb',
          'RFI 3bb',
          'vs 3B BB 10bb'
        ],
        row1: [
          '',
          '',
          '',
          '',
          '',
          'vs 3B BB 9bb',
        ]
      },
      'BB': {
        row2: [
          'vs RFI UTG 2bb',
          'vs RFI HJ 2bb',
          'vs RFI CO 2.3bb',
          'vs RFI BTN 2.5bb',
          'vs RFI SB 3bb'
        ],
        row1: [
          'vs RFI UTG 2.5bb',
          'vs RFI HJ 2.5bb',
          'vs RFI CO 2.5bb',
          'vs RFI BTN 2bb',
          '',
        ]
      }
    };
    
    return positionActions[selectedPosition] || { row1: [], row2: [] };
  };

  const navItems = [
    { name: 'Início', icon: <Home size={20} /> },
    { name: 'Solver', icon: <BarChart3 size={20} /> },
    { name: 'Estatísticas', icon: <PieChart size={20} /> },
    { name: 'Contato', icon: <Mail size={20} /> },
  ];

  const handleCardSelect = (cards: string[]) => {
    setPlayerCards(cards);
    
    // If we have 2 cards, find the corresponding hand and select it
    if (cards.length === 2) {
      const handNotation = convertCardsToHandNotation(cards);
      if (handNotation) {
        // Find the hand in the strategy data
        const positionStrategy = pokerStrategy.positions[selectedPosition] || {};
        const positionData = (positionStrategy[selectedAction] as HandStrategy[]) || [];
        const strategyHand = positionData.find((h: { hand: string }) => h.hand === handNotation);
        
        if (strategyHand) {
          handleHandSelect(handNotation, strategyHand.percentages);
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <Header 
        navItems={navItems} 
        mobileMenuOpen={mobileMenuOpen} 
        toggleMobileMenu={toggleMobileMenu} 
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex gap-6 flex-col md:flex-row">
          {/* Grid de Mãos */}
          <div className="w-full md:w-3/4">
            {/* Botões de ação */}
            <div className="mb-4 space-y-2">
              {/* Primeira linha de botões */}
              <div className="flex flex-wrap gap-2">
                {getActionButtons().row1.map((action, index) => (
                  <div
                    key={index}
                    className="w-[140px]" // Largura fixa para todos os slots
                  >
                    {action.trim() !== '' && ( // Só renderiza o botão se não for um espaço vazio
                      <button
                        className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                          selectedAction === action
                            ? 'bg-purple-700 text-white'
                            : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                        }`}
                        onClick={() => setSelectedAction(action)}
                      >
                        {action}
                      </button>
                    )}
                  </div>
                ))}
              </div>
              
              {/* Segunda linha de botões */}
              <div className="flex flex-wrap gap-2">
                {getActionButtons().row2.map((action, index) => (
                  <div
                    key={index}
                    className="w-[140px]" // Mesma largura fixa
                  >
                    {action.trim() !== '' && (
                      <button
                        className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                          selectedAction === action
                            ? 'bg-purple-700 text-white'
                            : 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                        }`}
                        onClick={() => setSelectedAction(action)}
                      >
                        {action}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            <HandGrid 
              selectedPosition={selectedPosition}
              onHandSelect={handleHandSelect}
              selectedHand={selectedHand}
              selectedAction={selectedAction}
              playerHand={playerCards}
              convertCardsToHandNotation={convertCardsToHandNotation}
            />
          </div>

          {/* Mesa Virtual e Informações */}
          <div className="w-full md:w-1/4">
            <VirtualTable 
              onPositionSelect={handlePositionSelect} 
              selectedPosition={selectedPosition}
              selectedHand={selectedHand}
              onCardSelect={handleCardSelect}
            />
            
            {/* Detalhes da Mão Selecionada */}
            {selectedHand && handPercentages && (
              <div className="mt-4 bg-gray-800 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Mão: {selectedHand}</h3>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-red-900 p-2 rounded">
                    <div className="text-sm">All-in</div>
                    <div className="text-xl font-bold">{handPercentages.allin}%</div>
                  </div>
                  <div className="bg-red-500 p-2 rounded">
                    <div className="text-sm">Raise</div>
                    <div className="text-xl font-bold">{handPercentages.raise}%</div>
                  </div>
                  <div className="bg-green-500 p-2 rounded">
                    <div className="text-sm">Call</div>
                    <div className="text-xl font-bold">{handPercentages.call}%</div>
                  </div>
                  <div className="bg-blue-600 p-2 rounded">
                    <div className="text-sm">Fold</div>
                    <div className="text-xl font-bold">{handPercentages.fold}%</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;