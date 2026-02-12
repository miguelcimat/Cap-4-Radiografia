
import React from 'react';
import { DataPoint, TrainingStep, Weights } from '../types';

interface NeuronDetailsProps {
  weights: Weights;
  lastStep: TrainingStep | null;
  activePoint: DataPoint | null;
  manualX: { x1: number, x2: number };
}

const NeuronDetails: React.FC<NeuronDetailsProps> = ({ weights, lastStep, activePoint, manualX }) => {
  // Cálculo en tiempo real para el punto de prueba
  const currentZ = manualX.x1 * weights.w1 + manualX.x2 * weights.w2 + weights.b;
  const currentYHat = currentZ >= 0 ? 1 : 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="px-3 py-1.5 border-b border-slate-100 bg-slate-50/50">
        <h3 className="font-bold text-slate-500 uppercase tracking-tighter text-[9px]">
          Radiografía Matemática (Punto de Prueba)
        </h3>
      </div>
      
      <div className="p-3 flex flex-col md:flex-row gap-3">
        <div className="flex-grow bg-slate-900 text-slate-100 p-2.5 rounded-xl font-mono text-[10px] flex flex-col justify-center">
            <span className="text-indigo-400 block mb-1 font-bold">z = ({weights.w1.toFixed(2)} * {manualX.x1.toFixed(2)}) + ({weights.w2.toFixed(2)} * {manualX.x2.toFixed(2)}) + ({weights.b.toFixed(2)})</span>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="bg-slate-800 p-1 rounded border border-slate-700 text-center">
                <div className="text-[7px] text-slate-500">w₁x₁</div>
                <div className="text-indigo-300 font-bold">{(weights.w1 * manualX.x1).toFixed(2)}</div>
              </div>
              <div className="bg-slate-800 p-1 rounded border border-slate-700 text-center">
                <div className="text-[7px] text-slate-500">w₂x₂</div>
                <div className="text-indigo-300 font-bold">{(weights.w2 * manualX.x2).toFixed(2)}</div>
              </div>
              <div className="bg-slate-800 p-1 rounded border border-slate-700 text-center">
                <div className="text-[7px] text-slate-500">bias</div>
                <div className="text-amber-300 font-bold">{weights.b.toFixed(2)}</div>
              </div>
            </div>
        </div>

        <div className="flex gap-2 items-center">
          <div className="bg-indigo-50 px-3 py-2 rounded-lg border border-indigo-100 text-center min-w-[50px]">
            <div className="text-[7px] text-indigo-400 font-bold uppercase tracking-widest">Σ (z)</div>
            <div className="text-sm font-black text-indigo-700">{currentZ.toFixed(2)}</div>
          </div>
          <div className={`px-3 py-2 rounded-lg border text-center min-w-[50px] ${currentYHat === 1 ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
            <div className="text-[7px] text-slate-400 font-bold uppercase tracking-widest">Salida ŷ</div>
            <div className={`text-sm font-black ${currentYHat === 1 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {currentYHat}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NeuronDetails;
