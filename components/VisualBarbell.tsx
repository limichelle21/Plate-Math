
import React from 'react';
import { Unit, KG_TO_LBS } from '../types';

interface VisualBarbellProps {
  plates: { weight: number; originalUnit: Unit }[];
}

const VisualBarbell: React.FC<VisualBarbellProps> = ({ plates }) => {
  const getPlateStyles = (weight: number, unit: Unit) => {
    const baseWidth = 14;
    let height = 80;
    let color = 'bg-slate-400';

    const weightInLbs = unit === 'kg' ? weight * KG_TO_LBS : weight;

    // Use a mixed color strategy: 
    // Metric standard (Red/Blue/Yellow/Green) vs Imperial standard
    if (unit === 'kg') {
      if (weight >= 25) { height = 145; color = 'bg-red-600'; }
      else if (weight >= 20) { height = 140; color = 'bg-blue-600'; }
      else if (weight >= 15) { height = 130; color = 'bg-yellow-500'; }
      else if (weight >= 10) { height = 110; color = 'bg-green-600'; }
      else if (weight >= 5) { height = 90; color = 'bg-white !text-slate-900 border-slate-300'; }
      else if (weight >= 2) { height = 70; color = 'bg-blue-400'; }
      else { height = 50; color = 'bg-slate-800'; }
    } else {
      if (weight >= 45) { height = 140; color = 'bg-indigo-600'; }
      else if (weight >= 35) { height = 125; color = 'bg-slate-700'; }
      else if (weight >= 25) { height = 110; color = 'bg-emerald-600'; }
      else if (weight >= 10) { height = 90; color = 'bg-slate-400 !text-slate-900'; }
      else if (weight >= 5) { height = 70; color = 'bg-slate-500'; }
      else { height = 50; color = 'bg-slate-300 !text-slate-900'; }
    }

    return { height, color, width: baseWidth };
  };

  return (
    <div className="w-full flex justify-center items-center py-12 px-4 overflow-x-auto">
      <div className="flex items-center min-w-max scale-90 md:scale-100">
        {/* Left End */}
        <div className="w-8 h-4 bg-slate-300 rounded-l-full"></div>
        
        {/* Left Sleeve */}
        <div className="flex items-center justify-end h-8 w-52 bg-slate-400 relative rounded-sm">
          <div className="flex flex-row-reverse items-center gap-1 px-2 z-10">
            {plates.map((plate, i) => {
              const styles = getPlateStyles(plate.weight, plate.originalUnit);
              return (
                <div 
                  key={`left-${i}`}
                  className={`${styles.color} rounded-md border border-black/10 flex items-center justify-center text-[10px] font-bold text-white shadow-md transition-all hover:scale-110`}
                  style={{ width: `${styles.width}px`, height: `${styles.height}px` }}
                >
                  <span className="rotate-90 select-none">{plate.weight}</span>
                </div>
              );
            })}
          </div>
          <div className="w-4 h-12 bg-slate-500 rounded-sm absolute left-0 shadow-sm z-20"></div>
        </div>

        {/* The Bar */}
        <div className="w-40 h-6 bg-slate-300 flex items-center justify-center text-[9px] text-slate-500 font-black uppercase tracking-[0.3em] shadow-inner select-none relative">
          <div className="absolute inset-0 bg-gradient-to-b from-black/5 to-transparent pointer-events-none"></div>
          PLATE MASTER
        </div>

        {/* Right Sleeve */}
        <div className="flex items-center justify-start h-8 w-52 bg-slate-400 relative rounded-sm">
          <div className="flex items-center gap-1 px-2 z-10">
            {plates.map((plate, i) => {
              const styles = getPlateStyles(plate.weight, plate.originalUnit);
              return (
                <div 
                  key={`right-${i}`}
                  className={`${styles.color} rounded-md border border-black/10 flex items-center justify-center text-[10px] font-bold text-white shadow-md transition-all hover:scale-110`}
                  style={{ width: `${styles.width}px`, height: `${styles.height}px` }}
                >
                  <span className="rotate-90 select-none">{plate.weight}</span>
                </div>
              );
            })}
          </div>
          <div className="w-4 h-12 bg-slate-500 rounded-sm absolute right-0 shadow-sm z-20"></div>
        </div>

        {/* Right End */}
        <div className="w-8 h-4 bg-slate-300 rounded-r-full"></div>
      </div>
    </div>
  );
};

export default VisualBarbell;
