
import React from 'react';
import { TrainingStep } from '../types';

interface TrainingLogProps {
  history: TrainingStep[];
}

const TrainingLog: React.FC<TrainingLogProps> = ({ history }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col w-full">
      <div className="px-4 py-2 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
        <h3 className="font-bold text-slate-500 uppercase tracking-widest text-[9px]">
          Historial Completo de Épocas
        </h3>
        <span className="text-[9px] text-slate-400 font-mono italic">Mostrando últimas 50 entradas</span>
      </div>
      <div className="overflow-y-auto max-h-[150px] font-mono text-[10px]">
        {history.length > 0 ? (
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white border-b border-slate-100 text-slate-400 uppercase text-[9px]">
              <tr>
                <th className="px-4 py-2">Época</th>
                <th className="px-4 py-2">Peso W1</th>
                <th className="px-4 py-2">Peso W2</th>
                <th className="px-4 py-2">Bias (Sesgo)</th>
                <th className="px-4 py-2">Accuracy Final</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {history.map((h, i) => (
                <tr key={i} className={i === 0 ? "bg-indigo-50/30 text-indigo-700" : "text-slate-500 hover:bg-slate-50"}>
                  <td className="px-4 py-1.5 font-bold">{h.epoch}</td>
                  <td className="px-4 py-1.5">{h.weights.w1.toFixed(4)}</td>
                  <td className="px-4 py-1.5">{h.weights.w2.toFixed(4)}</td>
                  <td className="px-4 py-1.5">{h.weights.b.toFixed(4)}</td>
                  <td className="px-4 py-1.5 font-black text-xs">{(h.accuracy * 100).toFixed(1)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="p-8 text-center text-slate-300 italic text-[10px]">Esperando fin de la primera época para generar registros...</div>
        )}
      </div>
    </div>
  );
};

export default TrainingLog;
