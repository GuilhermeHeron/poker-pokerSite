import React from 'react';

interface HandStatsProps {
  selectedHand: string | null;
  percentages: { raise: number; call: number; fold: number; allin: number } | null;
}

const HandStats: React.FC<HandStatsProps> = ({ selectedHand, percentages }) => {
  if (!selectedHand || !percentages) {
    return (
      <div className="mt-4">
        <div className="text-sm text-gray-400 mb-2">Selecione uma mão para ver as estatísticas</div>
      </div>
    );
  }

  // Calculate combos (just for demonstration)
  const totalCombos = 1326; // Total possible hand combinations
  const raiseCombos = Math.round((percentages.raise / 100) * totalCombos);
  const callCombos = Math.round((percentages.call / 100) * totalCombos);
  const foldCombos = Math.round((percentages.fold / 100) * totalCombos);
  const allinCombos = Math.round((percentages.allin / 100) * totalCombos);

  return (
    <div className="mt-4">
      <div className="text-sm text-gray-400 mb-2">Estatísticas para {selectedHand}</div>
      <div className="flex flex-col">
        <div className="flex">
          <div className="bg-red-800 flex-1">
            <div className="p-2">
              <div className="text-sm">Raise 6.5</div>
              <div className="text-xl font-bold">{percentages.raise}%</div>
              <div className="text-xs text-right">{raiseCombos} combos</div>
            </div>
          </div>
          <div className="bg-green-600 flex-1">
            <div className="p-2">
              <div className="text-sm">Call</div>
              <div className="text-xl font-bold">{percentages.call}%</div>
              <div className="text-xs text-right">{callCombos} combos</div>
            </div>
          </div>
        </div>
        <div className="flex">
          <div className="bg-purple-700 flex-1">
            <div className="p-2">
              <div className="text-sm">Allin 100</div>
              <div className="text-xl font-bold">{percentages.allin}%</div>
              <div className="text-xs text-right">{allinCombos} combos</div>
            </div>
          </div>
          <div className="bg-blue-600 flex-1">
            <div className="p-2">
              <div className="text-sm">Fold</div>
              <div className="text-xl font-bold">{percentages.fold}%</div>
              <div className="text-xs text-right">{foldCombos} combos</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HandStats; 