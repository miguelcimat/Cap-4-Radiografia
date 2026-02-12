
import React from 'react';
import { LogicGateType, Weights } from '../types';

interface ControlsProps {
  gate: LogicGateType;
  setGate: (g: LogicGateType) => void;
  lr: number;
  setLr: (val: number) => void;
  speed: number;
  setSpeed: (val: number) => void;
  isRunning: boolean;
  setIsRunning: (val: boolean) => void;
  onStep: () => void;
  onReset: () => void;
  weights: Weights;
  setWeights: (w: Weights) => void;
  manualX: { x1: number, x2: number };
  setManualX: (x: { x1: number, x2: number }) => void;
}

const Controls: React.FC<ControlsProps> = ({
  gate, setGate, lr, setLr, speed, setSpeed, isRunning, setIsRunning, onStep, onReset,
  weights, setWeights, manualX, setManualX
}) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-4">
      {/* Selector de Compuerta */}
      <div>
        <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 block italic">Lógica Objetivo</label>
        <div className="grid grid-cols-3 gap-1">
          {(['AND', 'OR', 'XOR'] as LogicGateType[]).map(g => (
            <button
              key={g}
              onClick={() => setGate(g)}
              className={`py-1.5 rounded-lg text-xs font-black transition-all ${
                gate === g 
                ? 'bg-indigo-600 text-white shadow-md' 
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* SECCIÓN DE DATOS (x1, x2) */}
      <div className="space-y-4 bg-indigo-50/50 p-3 rounded-xl border border-indigo-100">
        <label className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block border-b border-indigo-100 pb-1 mb-2">Entradas (Datos)</label>
        
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-indigo-700 flex justify-between uppercase">
            x₁ <span>{manualX.x1.toFixed(2)}</span>
          </label>
          <input 
            type="range" min="-0.2" max="1.2" step="0.01" value={manualX.x1}
            onChange={(e) => setManualX({ ...manualX, x1: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] font-bold text-indigo-700 flex justify-between uppercase">
            x₂ <span>{manualX.x2.toFixed(2)}</span>
          </label>
          <input 
            type="range" min="-0.2" max="1.2" step="0.01" value={manualX.x2}
            onChange={(e) => setManualX({ ...manualX, x2: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-indigo-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
      </div>

      {/* SECCIÓN DE PARÁMETROS (w1, w2, b) */}
      <div className="space-y-4 bg-amber-50/50 p-3 rounded-xl border border-amber-100">
        <label className="text-[9px] font-black text-amber-600 uppercase tracking-widest block border-b border-amber-100 pb-1 mb-2">Parámetros (Pesos)</label>
        
        <div className="space-y-1">
          <label className="text-[9px] font-bold text-amber-700 flex justify-between uppercase">
            Peso w₁ <span>{weights.w1.toFixed(2)}</span>
          </label>
          <input 
            type="range" min="-3.0" max="3.0" step="0.01" value={weights.w1}
            onChange={(e) => setWeights({ ...weights, w1: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] font-bold text-amber-700 flex justify-between uppercase">
            Peso w₂ <span>{weights.w2.toFixed(2)}</span>
          </label>
          <input 
            type="range" min="-3.0" max="3.0" step="0.01" value={weights.w2}
            onChange={(e) => setWeights({ ...weights, w2: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
          />
        </div>

        <div className="space-y-1">
          <label className="text-[9px] font-bold text-amber-700 flex justify-between uppercase">
            Sesgo (Bias) b <span>{weights.b.toFixed(2)}</span>
          </label>
          <input 
            type="range" min="-2.0" max="2.0" step="0.01" value={weights.b}
            onChange={(e) => setWeights({ ...weights, b: parseFloat(e.target.value) })}
            className="w-full h-1.5 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
          />
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <div className="space-y-1">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex justify-between">
            Learning Rate α <span>{lr.toFixed(2)}</span>
          </label>
          <input 
            type="range" min="0.01" max="1.0" step="0.05" value={lr}
            onChange={(e) => setLr(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex justify-between">
            Velocidad <span>{speed}ms</span>
          </label>
          <input 
            type="range" min="50" max="1000" step="50" value={speed}
            onChange={(e) => setSpeed(parseInt(e.target.value))}
            className="w-full h-1 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
        </div>
      </div>

      <div className="pt-2 space-y-1.5">
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`w-full py-2.5 rounded-xl font-black text-xs flex items-center justify-center gap-2 transition-all ${
            isRunning 
            ? 'bg-rose-50 text-rose-600 hover:bg-rose-100 shadow-inner' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md'
          }`}
        >
          <i className={`fas fa-${isRunning ? 'pause' : 'play'}`}></i>
          {isRunning ? 'PARAR ÉPOCAS' : 'ENTRENAR'}
        </button>

        <button
          onClick={onStep}
          disabled={isRunning}
          className="w-full py-2 rounded-xl bg-slate-50 text-slate-600 text-[10px] font-bold hover:bg-slate-100 disabled:opacity-30 border border-slate-200"
        >
          PASO INDIVIDUAL
        </button>
        <button
          onClick={onReset}
          className="w-full py-2 rounded-xl text-slate-400 text-[9px] font-black hover:text-rose-500 transition-colors uppercase tracking-widest"
        >
          Reset Pesos
        </button>
      </div>
    </div>
  );
};

export default Controls;
