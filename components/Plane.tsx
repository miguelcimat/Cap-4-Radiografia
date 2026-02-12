
import React, { useMemo } from 'react';
import { DataPoint, Weights } from '../types';

interface PlaneProps {
  points: DataPoint[];
  weights: Weights;
  activePointId: string | null;
  manualX: { x1: number, x2: number };
}

const Plane: React.FC<PlaneProps> = ({ points, weights, activePointId, manualX }) => {
  const size = 400; 
  const padding = 40;
  const range = [-0.5, 1.5];

  const scale = (val: number) => {
    return padding + ((val - range[0]) / (range[1] - range[0])) * (size - 2 * padding);
  };

  const gridCells = useMemo(() => {
    const cells = [];
    const res = 20; 
    const step = (range[1] - range[0]) / res;
    for (let i = 0; i < res; i++) {
      for (let j = 0; j < res; j++) {
        const x1 = range[0] + i * step;
        const x2 = range[0] + j * step;
        const z = weights.w1 * x1 + weights.w2 * x2 + weights.b;
        const predicted = z >= 0 ? 1 : 0;
        cells.push({ x1, x2, predicted });
      }
    }
    return cells;
  }, [weights]);

  const lineCoords = useMemo(() => {
    const { w1, w2, b } = weights;
    const xStart = range[0];
    const xEnd = range[1];
    
    if (Math.abs(w2) < 0.0001) {
      const x = -b / w1;
      return { x1: scale(x), y1: scale(range[0]), x2: scale(x), y2: scale(range[1]), isVisible: x >= range[0] && x <= range[1] };
    }

    const yStart = (-w1 * xStart - b) / w2;
    const yEnd = (-w1 * xEnd - b) / w2;

    return {
      x1: scale(xStart),
      y1: scale(yStart),
      x2: scale(xEnd),
      y2: scale(yEnd),
      isVisible: true
    };
  }, [weights]);

  return (
    <div className="w-full max-w-[450px]">
      <svg 
        viewBox={`0 0 ${size} ${size}`} 
        className="w-full h-full rounded-xl shadow-inner bg-slate-50 overflow-hidden border border-slate-100"
      >
        {/* Fondo de Clasificación */}
        {gridCells.map((c, i) => (
          <rect 
            key={i}
            x={scale(c.x1)}
            y={scale(c.x2) - (size / 20)}
            width={size / 20}
            height={size / 20}
            fill={c.predicted === 1 ? '#eef2ff' : '#fff1f2'}
            className="transition-colors duration-300"
            transform={`scale(1, -1) translate(0, -${size})`}
          />
        ))}

        {/* Frontera de Decisión (Recta) */}
        {lineCoords.isVisible && (
          <line 
            x1={lineCoords.x1} 
            y1={size - lineCoords.y1}
            x2={lineCoords.x2} 
            y2={size - lineCoords.y2}
            stroke="#4338ca" 
            strokeWidth="3"
            strokeDasharray="8,4"
            className="drop-shadow-sm"
          />
        )}

        {/* Ejes */}
        <line x1={padding} y1={size - padding} x2={size - padding} y2={size - padding} stroke="#94a3b8" strokeWidth="1.5" />
        <line x1={padding} y1={padding} x2={padding} y2={size - padding} stroke="#94a3b8" strokeWidth="1.5" />

        {/* Etiquetas de ejes */}
        <text x={size - padding} y={size - padding + 15} textAnchor="end" fontSize="10" className="fill-slate-400 font-bold">x₁</text>
        <text x={padding - 10} y={padding} textAnchor="end" fontSize="10" className="fill-slate-400 font-bold">x₂</text>

        {/* Puntos del Dataset */}
        {points.map((p) => {
          const isActive = p.id === activePointId;
          return (
            <g key={p.id}>
              {isActive && (
                <circle cx={scale(p.x1)} cy={size - scale(p.x2)} r="14" className="fill-indigo-500/20 animate-ping" />
              )}
              <circle 
                cx={scale(p.x1)} cy={size - scale(p.x2)} 
                r={isActive ? "8" : "6"} 
                fill={p.y === 1 ? '#4f46e5' : '#ef4444'} 
                className={`transition-all duration-200 ${isActive ? 'stroke-white stroke-2' : 'opacity-90'}`}
              />
            </g>
          );
        })}

        {/* Punto de Prueba (Manual) */}
        <g>
          <circle 
            cx={scale(manualX.x1)} 
            cy={size - scale(manualX.x2)} 
            r="10" 
            className="fill-none stroke-indigo-600 stroke-2 stroke-dash-2 animate-spin-slow" 
            style={{ strokeDasharray: '4,2' }}
          />
          <circle 
            cx={scale(manualX.x1)} 
            cy={size - scale(manualX.x2)} 
            r="4" 
            className="fill-indigo-600 shadow-lg"
          />
          <text 
            x={scale(manualX.x1)} 
            y={size - scale(manualX.x2) - 15} 
            textAnchor="middle" 
            fontSize="8" 
            className="fill-indigo-800 font-black uppercase tracking-widest bg-white"
          >
            Prueba
          </text>
        </g>
      </svg>
    </div>
  );
};

export default Plane;
