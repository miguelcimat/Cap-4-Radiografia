
import React from 'react';
import { Weights, TrainingStep } from '../types';

interface NeuronVisualProps {
  weights: Weights;
  lastStep: TrainingStep | null;
  manualX: { x1: number, x2: number };
}

const NeuronVisual: React.FC<NeuronVisualProps> = ({ weights, lastStep, manualX }) => {
  const size = 300;
  
  const nodes = {
    x1: { x: 50, y: 70 },
    x2: { x: 50, y: 170 },
    bias: { x: 50, y: 250 },
    sum: { x: 170, y: 150 },
    out: { x: 260, y: 150 }
  };

  const getStrokeWidth = (w: number) => Math.min(Math.max(Math.abs(w) * 5, 1), 10);
  const getStrokeColor = (w: number) => w >= 0 ? '#4f46e5' : '#ef4444';

  // Predicción en tiempo real basada en manualX
  const currentZ = manualX.x1 * weights.w1 + manualX.x2 * weights.w2 + weights.b;
  const currentYHat = currentZ >= 0 ? 1 : 0;

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full">
      <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 italic text-center">Esquema Dinámico de la Neurona</h3>
      <div className="flex-grow flex items-center justify-center">
        <svg viewBox={`0 0 ${size} ${size}`} className="w-full h-auto max-h-[350px]">
          {/* Conexiones */}
          <line x1={nodes.x1.x} y1={nodes.x1.y} x2={nodes.sum.x} y2={nodes.sum.y} stroke={getStrokeColor(weights.w1)} strokeWidth={getStrokeWidth(weights.w1)} className="transition-all duration-300 opacity-60" />
          <line x1={nodes.x2.x} y1={nodes.x2.y} x2={nodes.sum.x} y2={nodes.sum.y} stroke={getStrokeColor(weights.w2)} strokeWidth={getStrokeWidth(weights.w2)} className="transition-all duration-300 opacity-60" />
          <line x1={nodes.bias.x} y1={nodes.bias.y} x2={nodes.sum.x} y2={nodes.sum.y} stroke={getStrokeColor(weights.b)} strokeWidth={getStrokeWidth(weights.b)} className="transition-all duration-300 opacity-60" />
          <line x1={nodes.sum.x} y1={nodes.sum.y} x2={nodes.out.x} y2={nodes.out.y} stroke="#cbd5e1" strokeWidth="4" />

          {/* Nodos de Entrada con Valores Dinámicos */}
          <g>
            <circle cx={nodes.x1.x} cy={nodes.x1.y} r="16" fill="white" stroke="#94a3b8" strokeWidth="2" />
            <text x={nodes.x1.x} y={nodes.x1.y + 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#4f46e5">{manualX.x1.toFixed(1)}</text>
            <text x={nodes.x1.x - 25} y={nodes.x1.y + 4} textAnchor="end" fontSize="8" fontWeight="black" fill="#94a3b8">x₁</text>
          </g>
          
          <g>
            <circle cx={nodes.x2.x} cy={nodes.x2.y} r="16" fill="white" stroke="#94a3b8" strokeWidth="2" />
            <text x={nodes.x2.x} y={nodes.x2.y + 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#4f46e5">{manualX.x2.toFixed(1)}</text>
            <text x={nodes.x2.x - 25} y={nodes.x2.y + 4} textAnchor="end" fontSize="8" fontWeight="black" fill="#94a3b8">x₂</text>
          </g>
          
          <g>
            <circle cx={nodes.bias.x} cy={nodes.bias.y} r="12" fill="#fff7ed" stroke="#fb923c" strokeWidth="1" />
            <text x={nodes.bias.x} y={nodes.bias.y + 3} textAnchor="middle" fontSize="7" fontWeight="bold" fill="#ea580c">1.0</text>
            <text x={nodes.bias.x - 25} y={nodes.bias.y + 3} textAnchor="end" fontSize="8" fontWeight="black" fill="#94a3b8">bias</text>
          </g>

          {/* Nodo de Suma */}
          <circle cx={nodes.sum.x} cy={nodes.sum.y} r="28" fill="#4f46e5" className="shadow-lg" />
          <text x={nodes.sum.x} y={nodes.sum.y + 5} textAnchor="middle" fontSize="18" fontWeight="black" fill="white">Σ</text>

          {/* Nodo de Salida (y Hat) */}
          <circle 
            cx={nodes.out.x} cy={nodes.out.y} r="20" 
            fill={currentYHat === 1 ? '#4f46e5' : '#ef4444'} 
            stroke="#cbd5e1" strokeWidth="2" 
            className="transition-colors duration-200"
          />
          <text x={nodes.out.x} y={nodes.out.y + 5} textAnchor="middle" fontSize="14" fontWeight="black" fill="white">
            {currentYHat}
          </text>
          <text x={nodes.out.x + 25} y={nodes.out.y + 5} textAnchor="start" fontSize="10" fontWeight="black" fill="#94a3b8">ŷ</text>

          {/* Etiquetas de pesos dinámicas en las aristas */}
          <text x={(nodes.x1.x + nodes.sum.x)/2 - 15} y={(nodes.x1.y + nodes.sum.y)/2 - 15} fontSize="9" fontWeight="black" fill={getStrokeColor(weights.w1)}>
            w₁: {weights.w1.toFixed(2)}
          </text>
          <text x={(nodes.x2.x + nodes.sum.x)/2 - 15} y={(nodes.x2.y + nodes.sum.y)/2 + 25} fontSize="9" fontWeight="black" fill={getStrokeColor(weights.w2)}>
            w₂: {weights.w2.toFixed(2)}
          </text>
          <text x={(nodes.bias.x + nodes.sum.x)/2 - 15} y={(nodes.bias.y + nodes.sum.y)/2 + 25} fontSize="9" fontWeight="black" fill={getStrokeColor(weights.b)}>
            b: {weights.b.toFixed(2)}
          </text>
        </svg>
      </div>
    </div>
  );
};

export default NeuronVisual;
