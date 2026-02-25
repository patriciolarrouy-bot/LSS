import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  ZAxis
} from 'recharts';
import { cn } from '../lib/utils';

const histogramData = [
  { bin: '10-12', count: 2 },
  { bin: '12-14', count: 5 },
  { bin: '14-16', count: 12 },
  { bin: '16-18', count: 18 },
  { bin: '18-20', count: 14 },
  { bin: '20-22', count: 6 },
  { bin: '22-24', count: 3 },
];

const scatterData = Array.from({ length: 50 }, () => ({
  x: Math.random() * 100,
  y: Math.random() * 100,
  z: Math.random() * 100,
}));

const Stats = () => {
  const [activeTest, setActiveTest] = useState('normality');

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Análisis Estadístico</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Validación de datos e inferencia estadística avanzada</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">download</span>
            Exportar Datos
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">play_arrow</span>
            Ejecutar Test
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Controls */}
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.1em] mb-4 px-2">Pruebas de Hipótesis</h3>
            <div className="space-y-1">
              {[
                { id: 'normality', label: 'Test de Normalidad', icon: 'bar_chart' },
                { id: 't-test', label: 'T-Test (2 muestras)', icon: 'query_stats' },
                { id: 'anova', label: 'ANOVA', icon: 'leaderboard' },
                { id: 'regression', label: 'Regresión Lineal', icon: 'show_chart' },
              ].map(test => (
                <button 
                  key={test.id}
                  onClick={() => setActiveTest(test.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all",
                    activeTest === test.id 
                      ? "bg-primary text-white font-bold shadow-lg shadow-primary/20" 
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  <span className="material-symbols-outlined text-[20px]">{test.icon}</span>
                  {test.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">auto_awesome</span>
              <h3 className="font-bold">Asistente IA</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              He detectado que tus datos tienen una distribución no normal (p-value: 0.032). Te sugiero aplicar una transformación de Box-Cox antes de proceder con el ANOVA.
            </p>
            <button className="w-full py-2.5 bg-primary text-white rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-primary-hover transition-colors">
              Aplicar Transformación
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Histogram */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-lg mb-6">Distribución de Frecuencia</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={histogramData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="bin" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                    <Tooltip cursor={{ fill: 'transparent' }} />
                    <Bar dataKey="count" fill="#137fec" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Scatter Plot */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <h3 className="font-bold text-lg mb-6">Correlación de Variables</h3>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" dataKey="x" name="stature" unit="cm" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                    <YAxis type="number" dataKey="y" name="weight" unit="kg" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                    <ZAxis type="number" dataKey="z" range={[60, 400]} name="score" unit="pts" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name="A school" data={scatterData} fill="#137fec" fillOpacity={0.6} />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-lg">Resumen de Estadísticos</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-slate-200 dark:divide-slate-800">
              {[
                { label: 'Media', value: '17.42' },
                { label: 'Desv. Estándar', value: '2.15' },
                { label: 'P-Value (Norm)', value: '0.032' },
                { label: 'Kurtosis', value: '1.24' },
              ].map(stat => (
                <div key={stat.label} className="p-6">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</div>
                  <div className="text-2xl font-black">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
