import React, { useState } from 'react';
import { cn } from '../lib/utils';

const AMFE = () => {
  const [rows, setRows] = useState([
    { id: 1, step: 'Recepción MP', failure: 'Contaminación', effect: 'Lote rechazado', sev: 8, occ: 3, det: 2, npr: 48 },
    { id: 2, step: 'Mezclado', failure: 'Tiempo insuficiente', effect: 'Inhomogeneidad', sev: 7, occ: 5, det: 4, npr: 140 },
    { id: 3, step: 'Envasado', failure: 'Falla sellado', effect: 'Fuga producto', sev: 9, occ: 2, det: 5, npr: 90 },
    { id: 4, step: 'Etiquetado', failure: 'Etiqueta torcida', effect: 'Estética pobre', sev: 3, occ: 6, det: 1, npr: 18 },
  ]);

  const getSeverityColor = (npr: number) => {
    if (npr >= 100) return 'text-red-500 bg-red-50 dark:bg-red-500/10';
    if (npr >= 50) return 'text-amber-500 bg-amber-50 dark:bg-amber-500/10';
    return 'text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10';
  };

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Matriz AMFE</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Análisis de Modo y Efecto de Fallas para identificar riesgos críticos</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Exportar
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Nuevo Riesgo
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Riesgos Críticos</div>
          <div className="text-3xl font-black text-red-500">2</div>
          <div className="text-xs text-slate-500 mt-1">NPR mayor a 100</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">NPR Promedio</div>
          <div className="text-3xl font-black text-amber-500">74</div>
          <div className="text-xs text-slate-500 mt-1">Meta: Menor a 50</div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Acciones Pendientes</div>
          <div className="text-3xl font-black text-primary">5</div>
          <div className="text-xs text-slate-500 mt-1">Mitigación en curso</div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/50">
          <div className="flex items-center gap-4">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[18px]">search</span>
              <input 
                type="text" 
                placeholder="Filtrar por paso o falla..." 
                className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm w-64"
              />
            </div>
            <button className="p-2 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
            <span className="material-symbols-outlined text-[16px]">info</span>
            <span>NPR = Severidad × Ocurrencia × Detección</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-slate-950/50 text-slate-500 text-[10px] uppercase tracking-wider font-bold">
              <tr>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Paso del Proceso</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Modo de Falla</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Efecto Potencial</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 text-center">S</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 text-center">O</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 text-center">D</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 text-center">NPR</th>
                <th className="px-6 py-4 border-b border-slate-200 dark:border-slate-800">Acción Recomendada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                  <td className="px-6 py-4 font-bold">{row.step}</td>
                  <td className="px-6 py-4 text-sm">{row.failure}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{row.effect}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-bold">{row.sev}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-bold">{row.occ}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="w-8 h-8 inline-flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-bold">{row.det}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn("w-10 h-10 inline-flex items-center justify-center rounded-xl text-sm font-black shadow-sm", getSeverityColor(row.npr))}>
                      {row.npr}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="text-xs font-bold text-primary hover:underline">Asignar Acción</button>
                      {row.npr >= 100 && <span className="material-symbols-outlined text-red-500 text-[18px]">warning</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AMFE;
