
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { LogicGateType, DataPoint, Weights, TrainingStep } from './types';
import Plane from './components/Plane';
import Controls from './components/Controls';
import NeuronDetails from './components/NeuronDetails';
import HistoryChart from './components/HistoryChart';
import TrainingLog from './components/TrainingLog';
import NeuronVisual from './components/NeuronVisual';
import GradientDetails from './components/GradientDetails';

const generateJitteredPoints = (gate: LogicGateType): DataPoint[] => {
  const getLabels = (g: LogicGateType) => {
    switch (g) {
      case 'AND': return [0, 0, 0, 1];
      case 'OR': return [0, 1, 1, 1];
      case 'XOR': return [0, 1, 1, 0];
    }
  };
  const labels = getLabels(gate);
  const centers = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const points: DataPoint[] = [];
  
  centers.forEach((center, i) => {
    for (let j = 0; j < 8; j++) {
      points.push({
        x1: center[0] + (Math.random() - 0.5) * 0.30,
        x2: center[1] + (Math.random() - 0.5) * 0.30,
        y: labels[i],
        id: `${gate}-${i}-${j}`
      });
    }
  });
  return points;
};

const App: React.FC = () => {
  const [gate, setGate] = useState<LogicGateType>('AND');
  const [points, setPoints] = useState<DataPoint[]>([]);
  const [weights, setWeights] = useState<Weights>({ 
    w1: (Math.random() - 0.5) * 1.5, 
    w2: (Math.random() - 0.5) * 1.5, 
    b: (Math.random() - 0.5) * 0.5 
  });
  
  const [manualX, setManualX] = useState({ x1: 0.5, x2: 0.5 });
  const [lr, setLr] = useState(0.1);
  const [speed, setSpeed] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(-1);
  const [history, setHistory] = useState<TrainingStep[]>([]);
  const [lastStepDetails, setLastStepDetails] = useState<TrainingStep | null>(null);

  // Refs para control de parada automática
  const lastEpochAccuracy = useRef<number>(0);
  const stableEpochsCount = useRef<number>(0);
  const trainingTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setPoints(generateJitteredPoints(gate));
    resetTraining();
  }, [gate]);

  const resetTraining = () => {
    setIsRunning(false);
    setEpoch(0);
    setCurrentIdx(-1);
    lastEpochAccuracy.current = 0;
    stableEpochsCount.current = 0;
    const initialWeights = { 
      w1: (Math.random() - 0.5) * 1.2, 
      w2: (Math.random() - 0.5) * 1.2, 
      b: (Math.random() - 0.5) * 0.6 
    };
    setWeights(initialWeights);
    setHistory([]);
    setLastStepDetails(null);
  };

  const calculateAccuracy = (currentWeights: Weights, currentPoints: DataPoint[]) => {
    if (currentPoints.length === 0) return 0;
    let correct = 0;
    currentPoints.forEach(p => {
      const z = currentWeights.w1 * p.x1 + currentWeights.w2 * p.x2 + currentWeights.b;
      const yHat = z >= 0 ? 1 : 0;
      if (yHat === p.y) correct++;
    });
    return correct / currentPoints.length;
  };

  const stepTraining = useCallback(() => {
    setPoints(prevPoints => {
      setCurrentIdx(prevIdx => {
        let nextIdx = prevIdx + 1;
        let nextEpoch = epoch;
        let epochEnded = false;

        if (nextIdx >= prevPoints.length) {
          nextIdx = 0;
          nextEpoch++;
          setEpoch(nextEpoch);
          epochEnded = true;
        }

        const point = prevPoints[nextIdx];
        setManualX({ x1: point.x1, x2: point.x2 });

        const z = weights.w1 * point.x1 + weights.w2 * point.x2 + weights.b;
        const yHat = z >= 0 ? 1 : 0;
        const error = point.y - yHat;

        const newW1 = weights.w1 + lr * error * point.x1;
        const newW2 = weights.w2 + lr * error * point.x2;
        const newB = weights.b + lr * error;

        const newWeights = { w1: newW1, w2: newW2, b: newB };
        setWeights(newWeights);

        const accuracy = calculateAccuracy(newWeights, prevPoints);
        
        // --- LÓGICA DE PARADA AUTOMÁTICA ---
        if (accuracy === 1) {
          setIsRunning(false);
        }

        if (epochEnded) {
          if (Math.abs(accuracy - lastEpochAccuracy.current) < 0.001) {
            stableEpochsCount.current += 1;
          } else {
            stableEpochsCount.current = 0;
          }
          lastEpochAccuracy.current = accuracy;

          if (stableEpochsCount.current >= 20) {
            setIsRunning(false);
          }
        }

        const step: TrainingStep = {
          epoch: nextEpoch,
          pointId: point.id,
          x1: point.x1,
          x2: point.x2,
          targetY: point.y,
          z,
          yHat,
          error,
          weights: newWeights,
          accuracy
        };

        setLastStepDetails(step);
        if (epochEnded || nextIdx === prevPoints.length - 1 || !isRunning) {
          setHistory(h => [step, ...h].slice(0, 50));
        }

        return nextIdx;
      });
      return prevPoints;
    });
  }, [weights, lr, epoch, isRunning]);

  useEffect(() => {
    if (isRunning) {
      trainingTimer.current = setInterval(stepTraining, speed);
    } else if (trainingTimer.current) {
      clearInterval(trainingTimer.current);
    }
    return () => {
      if (trainingTimer.current) clearInterval(trainingTimer.current);
    };
  }, [isRunning, stepTraining, speed]);

  const acc = calculateAccuracy(weights, points);

  return (
    <div className="min-h-screen bg-slate-100 p-2 lg:p-4 font-sans text-slate-900 overflow-x-hidden">
      <div className="max-w-[1800px] mx-auto flex flex-col gap-3">
        
        <header className="bg-white px-5 py-2 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="bg-indigo-600 text-white p-1.5 rounded-lg text-xs"><i className="fas fa-microchip"></i></span>
            <div>
              <h1 className="text-sm font-black text-slate-800 tracking-tight leading-none uppercase">Capítulo 4: Una radiografía de una neurona artificial</h1>
              <p className="text-slate-400 text-[8px] font-bold uppercase mt-1">Implementación del Perceptrón Simple</p>
            </div>
          </div>
          <div className="flex gap-4 items-center">
            <div className="text-right border-r pr-4 border-slate-100">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mr-2">Época</span>
              <span className="text-base font-black text-indigo-600">{epoch}</span>
            </div>
            <div className="text-right">
              <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest mr-2">Precisión</span>
              <span className={`text-base font-black ${acc === 1 ? 'text-emerald-500' : 'text-slate-700'}`}>
                {(acc * 100).toFixed(0)}%
              </span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-3 space-y-4">
            <Controls 
              gate={gate} setGate={setGate}
              lr={lr} setLr={setLr}
              speed={speed} setSpeed={setSpeed}
              isRunning={isRunning} setIsRunning={setIsRunning}
              onStep={stepTraining} onReset={resetTraining}
              weights={weights} setWeights={setWeights}
              manualX={manualX} setManualX={setManualX}
            />
          </div>

          <div className="lg:col-span-9 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <NeuronVisual weights={weights} lastStep={lastStepDetails} manualX={manualX} />
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden h-full flex flex-col">
                <div className="px-4 py-1.5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="font-bold text-slate-500 uppercase tracking-widest text-[9px]">Espacio de Decisión</h2>
                  <div className="flex gap-2 text-[8px] font-bold">
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span> Clase 0</span>
                    <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span> Clase 1</span>
                  </div>
                </div>
                <div className="p-4 flex-grow flex items-center justify-center bg-white min-h-[350px]">
                  <Plane 
                    points={points} 
                    weights={weights} 
                    activePointId={currentIdx >= 0 ? points[currentIdx]?.id : null}
                    manualX={manualX}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <HistoryChart history={history} />
              <NeuronDetails 
                weights={weights} 
                lastStep={lastStepDetails} 
                activePoint={currentIdx >= 0 ? points[currentIdx] : null}
                manualX={manualX}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TrainingLog history={history} />
              <GradientDetails lastStep={lastStepDetails} lr={lr} />
            </div>

            <footer className="pt-2 pb-4 text-center">
              <p className="text-[10px] text-slate-400 font-medium italic">
                Libro: "De una recta al deep learning: ¿Cómo aprenden las redes neuronales?"
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
