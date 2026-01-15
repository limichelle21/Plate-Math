
import React, { useState, useMemo } from 'react';
import { Plate, Unit } from './types';
import { calculatePlates } from './services/calculator';
import PlateManager from './components/PlateManager';
import VisualBarbell from './components/VisualBarbell';
import { DEFAULT_PLATES, BAR_WEIGHTS } from './constants';

const App: React.FC = () => {
  const [plates, setPlates] = useState<Plate[]>(DEFAULT_PLATES);
  const [barWeightLbs, setBarWeightLbs] = useState<number>(BAR_WEIGHTS.standard);
  const [targetInput, setTargetInput] = useState<string>('135');
  const [inputType, setInputType] = useState<'absolute' | 'percentage'>('absolute');
  const [maxWeight, setMaxWeight] = useState<string>('315');
  const [percentage, setPercentage] = useState<string>('80');

  const finalTargetWeight = useMemo(() => {
    if (inputType === 'absolute') {
      return parseFloat(targetInput) || 0;
    } else {
      const max = parseFloat(maxWeight) || 0;
      const pct = parseFloat(percentage) || 0;
      return (max * pct) / 100;
    }
  }, [inputType, targetInput, maxWeight, percentage]);

  const result = useMemo(() => {
    return calculatePlates(finalTargetWeight, barWeightLbs, plates);
  }, [finalTargetWeight, barWeightLbs, plates]);

  const isMixed = useMemo(() => {
    const units = new Set(result.platesPerSide.map(p => p.originalUnit));
    return units.size > 1;
  }, [result.platesPerSide]);

  const togglePlate = (id: string) => {
    setPlates(prev => prev.map(p => p.id === id ? { ...p, available: !p.available } : p));
  };

  const addPlate = (weight: number, unit: Unit) => {
    const id = `${unit}-${weight}-${Date.now()}`;
    setPlates(prev => [...prev, { id, weight, unit, available: true }]);
  };

  const deletePlate = (id: string) => {
    setPlates(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center bg-slate-50 text-slate-900">
      <header className="max-w-4xl w-full text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-slate-900 mb-2 uppercase">
          Plate<span className="text-indigo-600">Master</span>
        </h1>
        <p className="text-slate-500 font-medium">Precision Barbell Loading Calculator</p>
      </header>

      <main className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Configuration */}
        <div className="flex flex-col gap-6">
          <section className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
              Target Weight
            </h2>

            <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
              <button 
                onClick={() => setInputType('absolute')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${inputType === 'absolute' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Absolute
              </button>
              <button 
                onClick={() => setInputType('percentage')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${inputType === 'percentage' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Percentage
              </button>
            </div>

            {inputType === 'absolute' ? (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Desired Total (lbs)</label>
                <div className="relative">
                  <input
                    type="number"
                    value={targetInput}
                    onChange={(e) => setTargetInput(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-20 py-3 text-2xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                  <span className="absolute right-10 top-1/2 -translate-y-1/2 font-bold text-slate-300 pointer-events-none">LBS</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Max Weight</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={maxWeight}
                      onChange={(e) => setMaxWeight(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-16 py-3 text-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <span className="absolute right-10 top-1/2 -translate-y-1/2 font-bold text-slate-300 text-sm pointer-events-none">LBS</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Percent (%)</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={percentage}
                      onChange={(e) => setPercentage(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl pl-4 pr-12 py-3 text-xl font-bold text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    />
                    <span className="absolute right-10 top-1/2 -translate-y-1/2 font-bold text-slate-300 pointer-events-none">%</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Barbell Weight</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: '45 lbs (Std)', val: BAR_WEIGHTS.standard },
                  { label: '35 lbs (Wom)', val: BAR_WEIGHTS.women },
                  { label: '20 kg', val: BAR_WEIGHTS.kg20 },
                  { label: '15 kg', val: BAR_WEIGHTS.kg15 },
                ].map((bar) => (
                  <button
                    key={bar.label}
                    onClick={() => setBarWeightLbs(bar.val)}
                    className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                      Math.abs(barWeightLbs - bar.val) < 0.1 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {bar.label}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <PlateManager 
            plates={plates} 
            onToggle={togglePlate} 
            onAdd={addPlate} 
            onDelete={deletePlate} 
          />
        </div>

        {/* Right Column: Result */}
        <div className="flex flex-col gap-6">
          <section className="bg-indigo-600 p-8 rounded-2xl shadow-xl shadow-indigo-200 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="text-sm font-bold opacity-80 uppercase tracking-widest mb-1">Loaded Weight</div>
              <div className="text-7xl font-black tabular-nums">
                {result.totalWeightLbs.toFixed(1)}
              </div>
              <div className="text-xl font-semibold opacity-90">LBS</div>
              
              {!result.targetReached && (
                <div className="mt-4 px-4 py-2 bg-black/10 rounded-full text-xs font-bold flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-amber-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span>Difference: {result.remainderLbs > 0 ? '+' : ''}{result.remainderLbs.toFixed(1)} lbs</span>
                </div>
              )}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-full overflow-hidden">
             <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <span className="w-2 h-6 bg-indigo-600 rounded-full"></span>
                    Loading Plan
                  </h2>
                  {isMixed && (
                    <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-black rounded uppercase tracking-tighter">
                      Mixed Units
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Plates per side:</div>
                  {result.platesPerSide.length > 0 ? (
                    <div className="flex flex-wrap gap-3">
                      {result.platesPerSide.map((plate, i) => (
                        <div key={i} className="flex flex-col items-center group">
                          <div className={`
                            relative w-16 h-16 rounded-xl flex flex-col items-center justify-center shadow-sm border-2 transition-transform group-hover:-translate-y-1
                            ${plate.originalUnit === 'kg' ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-50 border-slate-200'}
                          `}>
                            <span className={`text-lg font-black ${plate.originalUnit === 'kg' ? 'text-indigo-700' : 'text-slate-700'}`}>
                              {plate.weight}
                            </span>
                            <span className={`text-[8px] font-black uppercase opacity-60`}>
                              {plate.originalUnit}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-8 text-center text-slate-400 italic">No plates to load (Empty Bar)</div>
                  )}
                </div>
             </div>
             
             <div className="mt-auto bg-slate-50 border-t border-slate-100">
                <VisualBarbell plates={result.platesPerSide} />
             </div>
          </section>
        </div>
      </main>

      <footer className="mt-16 text-slate-400 text-xs font-medium pb-8 uppercase tracking-[0.2em]">
        Built for peak performance &bull; v1.1.0 (Mixed Units Enabled)
      </footer>
    </div>
  );
};

export default App;
