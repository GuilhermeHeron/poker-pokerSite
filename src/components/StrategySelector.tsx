import React from 'react';
import { Strategy } from '../types';
import { allStrategies } from '../data/strategies';

interface StrategySelectorProps {
  selectedStrategy: Strategy;
  onStrategyChange: (strategy: Strategy) => void;
}

const StrategySelector: React.FC<StrategySelectorProps> = ({ 
  selectedStrategy, 
  onStrategyChange 
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm text-gray-400 mb-1">Estratégia</label>
      <select 
        className="w-full bg-gray-800 text-white border border-gray-700 rounded p-2"
        value={selectedStrategy.name}
        onChange={(e) => {
          const selected = allStrategies.find(s => s.name === e.target.value);
          if (selected) onStrategyChange(selected);
        }}
      >
        {allStrategies.map((strategy) => (
          <option key={strategy.name} value={strategy.name}>
            {strategy.name}
          </option>
        ))}
      </select>
      {selectedStrategy.description && (
        <p className="text-xs text-gray-400 mt-1">{selectedStrategy.description}</p>
      )}
    </div>
  );
};

export default StrategySelector; 