import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const Gantt = () => {
  const [currentMonth, setCurrentMonth] = useState('Octubre 2024');

  const tasks = [
    { id: 1, name: 'Definición de Alcance', start: 1, duration: 4, progress: 100, color: 'bg-blue-500' },
    { id: 2, name: 'Recolección de Datos', start: 3, duration: 6, progress: 80, color: 'bg-indigo-500' },
    { id: 3, name: 'Análisis de Causa Raíz', start: 8, duration: 5, progress: 40, color: 'bg-primary' },
    { id: 4, name: 'Diseño de Soluciones', start: 12, duration: 8, progress: 0, color: 'bg-purple-500' },
    { id: 5, name: 'Implementación Piloto', start: 18, duration: 10, progress: 0, color: 'bg-pink-500' },
    { id: 6, name: 'Control y Estandarización', start: 25, duration: 5, progress: 0, color: 'bg-slate-500' },
  ];

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Gantt de Proyecto</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Cronograma detallado de actividades y hitos del proyecto DMAIC</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg p-1">
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
            <span className="px-4 text-xs font-bold">{currentMonth}</span>
            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Nueva Tarea
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-200 dark:border-slate-800">
          {/* Task Names Column */}
          <div className="w-72 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 p-4 bg-slate-50 dark:bg-slate-950/50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actividad</span>
              <span className="material-symbols-outlined text-slate-400 text-[18px]">filter_list</span>
            </div>
          </div>
          
          {/* Timeline Header */}
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex min-w-[1200px]">
              {days.map(day => (
                <div key={day} className="w-10 h-14 flex flex-col items-center justify-center border-r border-slate-100 dark:border-slate-800/50 text-[10px] font-bold text-slate-400">
                  <span>{day}</span>
                  <span className="text-[8px] opacity-50">OCT</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          {tasks.map(task => (
            <div key={task.id} className="flex border-b border-slate-100 dark:border-slate-800 last:border-0 group">
              <div className="w-72 flex-shrink-0 border-r border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between group-hover:bg-slate-50 dark:group-hover:bg-slate-800/30 transition-colors">
                <span className="text-sm font-bold">{task.name}</span>
                <button className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-slate-600 transition-all">
                  <span className="material-symbols-outlined text-[18px]">more_horiz</span>
                </button>
              </div>
              
              <div className="flex-1 overflow-x-auto scrollbar-hide relative">
                <div className="flex min-w-[1200px] h-14 items-center relative">
                  {/* Grid Lines */}
                  {days.map(day => (
                    <div key={day} className="w-10 h-full border-r border-slate-50 dark:border-slate-800/30" />
                  ))}
                  
                  {/* Task Bar */}
                  <motion.div 
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: task.duration * 40, opacity: 1 }}
                    className={cn(
                      "absolute h-8 rounded-lg shadow-sm flex items-center px-3 overflow-hidden",
                      task.color
                    )}
                    style={{ left: (task.start - 1) * 40 + 4 }}
                  >
                    <div className="absolute inset-0 bg-black/10" style={{ width: `${task.progress}%` }} />
                    <span className="relative text-[10px] font-bold text-white truncate">{task.progress}%</span>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-6 mt-8 p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Definir</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-indigo-500" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Medir</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Analizar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-500" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Mejorar</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-pink-500" />
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Controlar</span>
        </div>
      </div>
    </div>
  );
};

export default Gantt;
