
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrainingStep } from '../types';

interface HistoryChartProps {
  history: TrainingStep[];
}

const HistoryChart: React.FC<HistoryChartProps> = ({ history }) => {
  const chartData = [...history].reverse();

  return (
    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 flex flex-col h-full">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">Evolución de Precisión</h3>
      </div>
      
      <div className="flex-grow h-24 min-h-[100px] w-full">
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="epoch" hide />
              <YAxis domain={[0, 1]} ticks={[0, 0.5, 1]} fontSize={8} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '6px', border: 'none', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: '8px' }}
                labelFormatter={(epoch) => `Época ${epoch}`}
              />
              <Line 
                type="monotone" dataKey="accuracy" stroke="#4f46e5" strokeWidth={2} dot={false} animationDuration={300}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex items-center justify-center text-slate-300 text-[9px] italic text-center">
            Procesando datos...
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryChart;
