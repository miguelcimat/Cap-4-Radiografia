
import React from 'react';
import { TrainingStep } from '../types';

interface GradientDetailsProps {
  lastStep: TrainingStep | null;
  lr: number;
}

const GradientDetails: React.FC<GradientDetailsProps> = ({ lastStep, lr }) => {
  if (!lastStep) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full items-center justify-center p-8 text-slate-300 italic text-[10px]">
        Inicia el entrenamiento para ver el cálculo del gradiente...
      </div>
    );
  }

  // En el perceptrón simple, la "derivada" del error respecto al peso w_i 
  // se puede ver como -(target - prediction) * x_i
  const dw1 = -(lastStep.error * lastStep.x1);
  const dw2 = -(lastStep.error * lastStep.x2);
  const db = -(lastStep.error);

  const prevW1 = lastStep.weights.w1 - (lr * lastStep.error * lastStep.x1);
  const prevW2 = lastStep.weights.w2 - (lr * lastStep.error * lastStep.x2);
  const prevB = lastStep.weights.b - (lr * lastStep.error);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <h3 className="font-bold text-slate-500 uppercase tracking-widest text-[9px]">
          Cálculo del Gradiente (Update Rule)
        </h3>
        <span className="text-[9px] font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">α = {lr.toFixed(2)}</span>
      </div>
      
      <div className="p-4 space-y-4 overflow-y-auto max-h-[250px]">
        {/* Error y Derivadas */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900 rounded-xl p-3 font-mono text-[10px] text-slate-300">
             <div className="text-indigo-400 font-bold mb-2 border-b border-slate-700 pb-1 uppercase text-[8px]">Gradientes (Derivadas)</div>
             <p className="mb-1">Error (y - ŷ) = <span className={lastStep.error !== 0 ? "text-rose-400" : "text-emerald-400"}>{lastStep.error}</span></p>
             <p>∂E/∂w₁ = <span className="text-amber-400">{dw1.toFixed(3)}</span></p>
             <p>∂E/∂w₂ = <span className="text-amber-400">{dw2.toFixed(3)}</span></p>
             <p>∂E/∂b = <span className="text-amber-400">{db.toFixed(3)}</span></p>
          </div>

          <div className="flex flex-col justify-center gap-2">
             <div className="text-[8px] font-black text-slate-400 uppercase tracking-tighter italic">Fórmula Aplicada:</div>
             <div className="bg-slate-50 border border-slate-200 p-2 rounded text-[10px] font-mono text-slate-600">
                m<sub>new</sub> = m - α · ∂E/∂m
             </div>
          </div>
        </div>

        {/* Tabla de Actualización */}
        <div className="space-y-2">
          <div className="text-[8px] font-black text-slate-400 uppercase mb-1">Aplicación del Descenso:</div>
          
          <div className="grid grid-cols-1 gap-1 font-mono text-[9px]">
            {/* W1 */}
            <div className="flex items-center gap-2 bg-amber-50/30 p-1.5 rounded border border-amber-100/50">
              <span className="font-bold text-amber-700 w-4">w₁:</span>
              <span className="text-slate-400">{prevW1.toFixed(3)}</span>
              <span className="text-indigo-500">- ({lr} * {dw1.toFixed(3)})</span>
              <i className="fas fa-arrow-right text-slate-300 text-[8px]"></i>
              <span className="font-bold text-slate-900">{lastStep.weights.w1.toFixed(3)}</span>
            </div>
            {/* W2 */}
            <div className="flex items-center gap-2 bg-amber-50/30 p-1.5 rounded border border-amber-100/50">
              <span className="font-bold text-amber-700 w-4">w₂:</span>
              <span className="text-slate-400">{prevW2.toFixed(3)}</span>
              <span className="text-indigo-500">- ({lr} * {dw2.toFixed(3)})</span>
              <i className="fas fa-arrow-right text-slate-300 text-[8px]"></i>
              <span className="font-bold text-slate-900">{lastStep.weights.w2.toFixed(3)}</span>
            </div>
            {/* Bias */}
            <div className="flex items-center gap-2 bg-amber-50/30 p-1.5 rounded border border-amber-100/50">
              <span className="font-bold text-amber-700 w-4">b:</span>
              <span className="text-slate-400">{prevB.toFixed(3)}</span>
              <span className="text-indigo-500">- ({lr} * {db.toFixed(3)})</span>
              <i className="fas fa-arrow-right text-slate-300 text-[8px]"></i>
              <span className="font-bold text-slate-900">{lastStep.weights.b.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradientDetails;
