import React from 'react';

const ActionSection: React.FC = () => {
  const actions = [
    { 
      name: 'All-in', 
      percentage: 12.5, 
      combinations: 21, 
      color: 'bg-red-600',
      hoverColor: 'hover:bg-red-500',
      textColor: 'text-white'
    },
    { 
      name: 'Raise', 
      percentage: 27.8, 
      combinations: 47, 
      color: 'bg-red-700',
      hoverColor: 'hover:bg-red-600',
      textColor: 'text-white'
    },
    { 
      name: 'Call', 
      percentage: 35.2, 
      combinations: 59, 
      color: 'bg-green-600',
      hoverColor: 'hover:bg-green-500',
      textColor: 'text-white'
    },
    { 
      name: 'Fold', 
      percentage: 24.5, 
      combinations: 42, 
      color: 'bg-blue-600',
      hoverColor: 'hover:bg-blue-500',
      textColor: 'text-white'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gray-700 p-3 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-300">Posição: BTN vs BB</span>
          <span className="text-sm text-gray-300">Stack: 100BB</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-300">Pot: $50</span>
          <span className="text-sm text-gray-300">EV: +$12.35</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {actions.map((action, index) => (
          <button
            key={index}
            className={`w-full py-4 px-3 rounded-lg ${action.color} ${action.hoverColor} ${action.textColor} transition-colors duration-200 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-opacity-50 focus:ring-blue-400`}
          >
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold">{action.name}</span>
              <span className="text-lg font-bold">{action.percentage.toFixed(1)}%</span>
            </div>
            <div className="text-sm opacity-80 text-right">
              {action.combinations} combinações
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-6 space-y-3">
        <div className="bg-gray-700 p-3 rounded-lg">
          <h3 className="font-bold mb-2">Estatísticas da Mão</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Equidade: <span className="text-green-400">67.3%</span></div>
            <div>EV: <span className="text-green-400">+$8.45</span></div>
            <div>MDF: <span className="text-blue-400">42.8%</span></div>
            <div>Frequência: <span className="text-blue-400">12.5%</span></div>
          </div>
        </div>
        
        <div className="bg-gray-700 p-3 rounded-lg">
          <h3 className="font-bold mb-2">Histórico de Ações</h3>
          <div className="space-y-1 text-sm">
            <div className="flex justify-between">
              <span>BTN: Raise 3BB</span>
              <span className="text-gray-400">-$3.00</span>
            </div>
            <div className="flex justify-between">
              <span>BB: Call</span>
              <span className="text-gray-400">-$2.00</span>
            </div>
            <div className="flex justify-between">
              <span>Flop: Check/Check</span>
              <span className="text-gray-400">$0.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActionSection;