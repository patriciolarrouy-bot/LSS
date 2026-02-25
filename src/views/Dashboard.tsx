import React from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const StatCard = ({ title, value, unit, trend, trendValue, icon, color }: any) => (
  <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <span className="text-slate-500 dark:text-slate-400 text-sm font-semibold">{title}</span>
      <span className={cn("p-2 rounded-lg material-symbols-outlined text-[20px]", color)}>{icon}</span>
    </div>
    <div className="flex items-end gap-2">
      <span className="text-3xl font-bold">
        {value} {unit && <span className="text-sm font-medium text-slate-400">{unit}</span>}
      </span>
      <span className={cn(
        "text-sm font-bold flex items-center mb-1",
        trend === 'up' ? "text-emerald-500" : "text-rose-500"
      )}>
        <span className="material-symbols-outlined text-[16px]">
          {trend === 'up' ? 'trending_up' : 'trending_down'}
        </span> 
        {trendValue}
      </span>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Vista General de Proyectos</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Simplicidad en la Complejidad — Rendimiento Lean Six Sigma en Tiempo Real</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard 
          title="Proyectos Activos" 
          value="24" 
          trend="up" 
          trendValue="2%" 
          icon="folder_open" 
          color="bg-primary/10 text-primary"
        />
        <StatCard 
          title="Tiempo de Entrega Prom." 
          value="12.5" 
          unit="Días"
          trend="down" 
          trendValue="1.5%" 
          icon="timer" 
          color="bg-orange-500/10 text-orange-500"
        />
        <StatCard 
          title="OEE Global" 
          value="82%" 
          trend="down" 
          trendValue="0.8%" 
          icon="precision_manufacturing" 
          color="bg-indigo-500/10 text-indigo-500"
        />
        <StatCard 
          title="Ahorros de Costo (YTD)" 
          value="$1.2M" 
          trend="up" 
          trendValue="15%" 
          icon="payments" 
          color="bg-emerald-500/10 text-emerald-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* VSM Preview */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-lg">Vista Previa de VSM (Mapa de Flujo de Valor)</h3>
              <p className="text-sm text-slate-500">Flujo de trabajo actual - Línea de Producción A</p>
            </div>
            <button className="text-primary text-sm font-bold hover:underline">Ver Mapa Completo</button>
          </div>
          <div className="p-6 h-64 relative bg-slate-50 dark:bg-slate-950 flex items-center justify-center">
            <div className="flex items-center gap-4 w-full justify-around overflow-x-auto scrollbar-hide">
              <div className="shrink-0 flex flex-col items-center gap-2">
                <div className="w-24 h-16 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-2 flex flex-col justify-center items-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Inventario</span>
                  <span className="text-sm font-bold">Mat. Prima</span>
                </div>
                <div className="w-px h-8 bg-slate-300 dark:bg-slate-700"></div>
              </div>
              <span className="material-symbols-outlined text-slate-300">arrow_forward</span>
              <div className="shrink-0 flex flex-col items-center gap-2">
                <div className="w-32 h-20 bg-primary/10 border-2 border-primary rounded p-2 flex flex-col justify-center items-center relative">
                  <span className="text-[10px] text-primary font-bold uppercase">Procesamiento</span>
                  <span className="text-sm font-bold">Ensamblaje</span>
                  <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">VA</div>
                </div>
                <div className="flex gap-4">
                  <div className="text-[10px] text-center font-semibold">C/T: 45s</div>
                  <div className="text-[10px] text-center font-semibold text-rose-500">WIP: 12</div>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300">arrow_forward</span>
              <div className="shrink-0 flex flex-col items-center gap-2 opacity-60">
                <div className="w-32 h-20 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-2 flex flex-col justify-center items-center relative">
                  <span className="text-[10px] text-slate-400 font-bold uppercase">Pruebas</span>
                  <span className="text-sm font-bold">Control de Calidad</span>
                  <div className="absolute -bottom-2 -right-2 bg-slate-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">NVA</div>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300">arrow_forward</span>
              <div className="shrink-0 flex flex-col items-center gap-2 opacity-30">
                <div className="w-24 h-16 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded p-2 flex flex-col justify-center items-center">
                  <span className="text-sm font-bold">Envío</span>
                </div>
              </div>
            </div>
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#137fec 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          </div>
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 text-center">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Tiempo de Ciclo</p>
              <p className="text-sm font-bold">14.2 min</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Valor Agregado</p>
              <p className="text-sm font-bold text-emerald-500">62%</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Cuellos de Botella</p>
              <p className="text-sm font-bold text-orange-500">2 Identificados</p>
            </div>
          </div>
        </div>

        {/* DMAIC Progress */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="font-bold text-lg">Progreso DMAIC</h3>
          </div>
          <div className="p-6 flex flex-col gap-6 overflow-y-auto max-h-80 scrollbar-hide">
            <div className="flex items-start gap-3">
              <div className="size-8 bg-emerald-500/10 text-emerald-500 flex items-center justify-center rounded-full shrink-0">
                <span className="material-symbols-outlined text-[18px]">check_circle</span>
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-bold">Fase Definir Completada</p>
                <p className="text-xs text-slate-500">Optimización del Centro Logístico #4</p>
                <p className="text-[10px] text-slate-400 mt-1">Hace 2 horas</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="size-8 bg-primary/10 text-primary flex items-center justify-center rounded-full shrink-0">
                <span className="material-symbols-outlined text-[18px]">sync</span>
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-bold">Medir en Progreso</p>
                <p className="text-xs text-slate-500">Recolección de Datos Línea C</p>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2">
                  <div className="bg-primary h-full w-[65%] rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="size-8 bg-orange-500/10 text-orange-500 flex items-center justify-center rounded-full shrink-0">
                <span className="material-symbols-outlined text-[18px]">warning</span>
              </div>
              <div className="flex flex-col">
                <p className="text-sm font-bold">Mejorar Bloqueado</p>
                <p className="text-xs text-slate-500">Escasez de recursos en planta Varsovia</p>
                <p className="text-[10px] text-slate-400 mt-1">Ayer</p>
              </div>
            </div>
          </div>
          <div className="p-4 mt-auto border-t border-slate-200 dark:border-slate-800 text-center">
            <button className="text-primary text-xs font-bold hover:bg-primary/5 w-full py-2 rounded-lg transition-colors">Ver todas las actividades</button>
          </div>
        </div>
      </div>

      {/* Quarterly Value Goal */}
      <div className="mt-8 bg-slate-900 dark:bg-primary/10 rounded-xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold mb-2">Objetivo de Valor Trimestral</h2>
          <p className="text-slate-300 mb-6 max-w-md">Estamos actualmente al 78% de nuestra meta de mejora continua para el T3. La reducción del tiempo de entrega sigue siendo el enfoque principal.</p>
          <div className="flex items-center gap-8">
            <div className="flex flex-col">
              <span className="text-3xl font-black">$4.8M</span>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Ahorros Proyectados</span>
            </div>
            <div className="w-px h-12 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-black">18.5%</span>
              <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Ganancia en Eficiencia</span>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none">
          <div className="h-full w-full bg-gradient-to-l from-primary to-transparent"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="material-symbols-outlined text-[200px] text-white">trending_up</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
