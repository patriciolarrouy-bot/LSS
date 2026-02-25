import React, { useState } from 'react';
import { cn } from '../lib/utils';

const QFD = () => {
  const whats = [
    { id: 'w1', text: 'Fácil de usar', weight: 5 },
    { id: 'w2', text: 'Durabilidad', weight: 4 },
    { id: 'w3', text: 'Precio competitivo', weight: 3 },
    { id: 'w4', text: 'Estética moderna', weight: 2 },
  ];

  const hows = [
    { id: 'h1', text: 'Peso del material' },
    { id: 'h2', text: 'Resistencia a tracción' },
    { id: 'h3', text: 'Costo de producción' },
    { id: 'h4', text: 'Ergonomía' },
  ];

  // Correlation matrix: 0=none, 1=weak, 3=medium, 9=strong
  const [correlations, setCorrelations] = useState<Record<string, number>>({
    'w1-h4': 9,
    'w2-h2': 9,
    'w3-h1': 3,
    'w3-h3': 9,
    'w4-h1': 1,
  });

  const getSymbol = (value: number) => {
    if (value === 9) return '◎'; // Strong
    if (value === 3) return '○'; // Medium
    if (value === 1) return '△'; // Weak
    return '';
  };

  const getSymbolColor = (value: number) => {
    if (value === 9) return 'text-red-500 font-black text-xl';
    if (value === 3) return 'text-blue-500 font-bold text-lg';
    if (value === 1) return 'text-slate-400 font-medium';
    return '';
  };

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Matriz QFD</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Despliegue de la Función de Calidad (House of Quality)</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">settings</span>
            Configurar Roof
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">calculate</span>
            Calcular Pesos
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden p-8">
        <div className="relative inline-block border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          {/* Matrix Header */}
          <div className="flex">
            <div className="w-64 h-32 bg-slate-50 dark:bg-slate-950/50 border-b border-r border-slate-200 dark:border-slate-800 flex items-center justify-center p-4">
              <div className="relative w-full h-full">
                <div className="absolute top-0 right-0 text-[10px] font-bold text-slate-400 uppercase">Cómo (Técnico)</div>
                <div className="absolute bottom-0 left-0 text-[10px] font-bold text-slate-400 uppercase">Qué (Cliente)</div>
                <div className="absolute inset-0 border-t border-slate-200 dark:border-slate-800 origin-top-left rotate-[25deg] w-[120%]" />
              </div>
            </div>
            {hows.map(how => (
              <div key={how.id} className="w-24 h-32 border-b border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex items-center justify-center p-2">
                <div className="-rotate-90 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 text-center whitespace-nowrap">
                  {how.text}
                </div>
              </div>
            ))}
          </div>

          {/* Matrix Body */}
          {whats.map(what => (
            <div key={what.id} className="flex">
              <div className="w-64 h-16 border-b border-r border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 bg-slate-50/30 dark:bg-slate-950/10">
                <span className="text-sm font-bold">{what.text}</span>
                <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-[10px] font-bold text-slate-500">W: {what.weight}</span>
              </div>
              {hows.map(how => {
                const key = `${what.id}-${how.id}`;
                const val = correlations[key] || 0;
                return (
                  <div 
                    key={how.id} 
                    className="w-24 h-16 border-b border-r border-slate-200 dark:border-slate-800 flex items-center justify-center hover:bg-primary/5 transition-colors cursor-pointer group relative"
                  >
                    <span className={cn(getSymbolColor(val))}>
                      {getSymbol(val)}
                    </span>
                    <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity z-10">
                      <div className="flex gap-1 bg-white dark:bg-slate-900 shadow-xl border border-slate-200 dark:border-slate-700 p-1 rounded-lg">
                        {[0, 1, 3, 9].map(v => (
                          <button 
                            key={v}
                            onClick={() => setCorrelations({ ...correlations, [key]: v })}
                            className="w-6 h-6 flex items-center justify-center text-[10px] font-bold hover:bg-primary hover:text-white rounded transition-colors"
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}

          {/* Importance Calculation */}
          <div className="flex">
            <div className="w-64 h-16 border-r border-slate-200 dark:border-slate-800 flex items-center px-4 bg-slate-100 dark:bg-slate-950/50">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Importancia Técnica</span>
            </div>
            {hows.map(how => {
              const total = whats.reduce((acc, what) => acc + (correlations[`${what.id}-${how.id}`] || 0) * what.weight, 0);
              return (
                <div key={how.id} className="w-24 h-16 border-r border-slate-200 dark:border-slate-800 flex items-center justify-center bg-slate-100 dark:bg-slate-950/50">
                  <span className="text-sm font-black text-primary">{total}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-6 bg-slate-50 dark:bg-slate-950/30 rounded-xl border border-slate-100 dark:border-slate-800">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">info</span>
              Leyenda de Correlación
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <span className="text-red-500 text-xl font-black">◎</span>
                <span className="text-sm font-medium">Fuerte (9)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-blue-500 text-lg font-bold">○</span>
                <span className="text-sm font-medium">Media (3)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-medium">△</span>
                <span className="text-sm font-medium">Débil (1)</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 h-4 border border-slate-300 dark:border-slate-700 rounded" />
                <span className="text-sm font-medium">Ninguna (0)</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 bg-primary/5 rounded-xl border border-primary/10">
            <h4 className="text-[10px] font-bold uppercase tracking-wider text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">target</span>
              Análisis Estratégico
            </h4>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Basado en las correlaciones, el factor técnico <span className="font-bold text-primary">"Resistencia a tracción"</span> es el más crítico para satisfacer la durabilidad exigida por el cliente. Se recomienda priorizar recursos en esta especificación.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QFD;
