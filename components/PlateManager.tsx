
import React, { useState } from 'react';
import { Plate, Unit } from '../types';

interface PlateManagerProps {
  plates: Plate[];
  onToggle: (id: string) => void;
  onAdd: (weight: number, unit: Unit) => void;
  onDelete: (id: string) => void;
}

const PlateManager: React.FC<PlateManagerProps> = ({ plates, onToggle, onAdd, onDelete }) => {
  const [newWeight, setNewWeight] = useState<string>('');
  const [newUnit, setNewUnit] = useState<Unit>('lbs');

  const handleAdd = () => {
    const weight = parseFloat(newWeight);
    if (!isNaN(weight) && weight > 0) {
      onAdd(weight, newUnit);
      setNewWeight('');
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
        Available Plates
      </h2>
      
      <div className="flex flex-wrap gap-2 mb-6">
        {plates.map((plate) => (
          <div 
            key={plate.id}
            className={`group relative flex items-center gap-2 px-3 py-2 rounded-lg border transition-all cursor-pointer ${
              plate.available 
                ? 'bg-indigo-50 border-indigo-200 text-indigo-700 shadow-sm' 
                : 'bg-slate-50 border-slate-100 text-slate-400 opacity-60'
            }`}
            onClick={() => onToggle(plate.id)}
          >
            <span className="font-semibold">{plate.weight}</span>
            <span className="text-[10px] uppercase opacity-70 font-bold">{plate.unit}</span>
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(plate.id);
              }}
              className="ml-1 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="number"
          value={newWeight}
          onChange={(e) => setNewWeight(e.target.value)}
          placeholder="Weight"
          className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
        <select
          value={newUnit}
          onChange={(e) => setNewUnit(e.target.value as Unit)}
          className="bg-white border border-slate-200 rounded-lg px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        >
          <option value="lbs">LBS</option>
          <option value="kg">KG</option>
        </select>
        <button
          onClick={handleAdd}
          className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg text-sm font-bold text-white transition-colors shrink-0 shadow-sm"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default PlateManager;
