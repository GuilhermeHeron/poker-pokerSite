import React from 'react';

interface ActionButtonsProps {
  selectedPosition: string;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({ selectedPosition }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <button className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">
        Fold
      </button>
      <button className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded">
        Call
      </button>
      <button className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded">
        Raise
      </button>
      <button className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded">
        All-in
      </button>
    </div>
  );
};

export default ActionButtons;