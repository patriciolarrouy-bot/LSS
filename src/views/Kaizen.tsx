import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface Task {
  id: string;
  title: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  comments: number;
  attachments: number;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

const Kaizen = () => {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'todo',
      title: 'Por Hacer',
      tasks: [
        { id: '1', title: 'Estandarizar cambio de formato', category: 'SMED', priority: 'high', assignee: 'PL', comments: 3, attachments: 1 },
        { id: '2', title: 'Limpieza técnica motor 4', category: 'TPM', priority: 'medium', assignee: 'JS', comments: 0, attachments: 2 },
      ]
    },
    {
      id: 'in-progress',
      title: 'En Ejecución',
      tasks: [
        { id: '3', title: 'Implementar Poka-Yoke sensor', category: 'Calidad', priority: 'high', assignee: 'AM', comments: 5, attachments: 0 },
      ]
    },
    {
      id: 'verifying',
      title: 'Verificando',
      tasks: [
        { id: '4', title: '5S en Almacén de Repuestos', category: '5S', priority: 'low', assignee: 'PL', comments: 12, attachments: 4 },
      ]
    },
    {
      id: 'done',
      title: 'Finalizado',
      tasks: [
        { id: '5', title: 'Reducción de mermas línea 2', category: 'Scrap', priority: 'medium', assignee: 'RC', comments: 2, attachments: 1 },
      ]
    }
  ]);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-amber-500';
      case 'low': return 'bg-emerald-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Tablero Kaizen</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Gestión visual de mejoras continuas y eventos Kaizen</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="size-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold">
                U{i}
              </div>
            ))}
            <button className="size-8 rounded-full border-2 border-white dark:border-slate-900 bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-[16px]">add</span>
            </button>
          </div>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">add_circle</span>
            Nueva Mejora
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {columns.map((column) => (
          <div key={column.id} className="flex flex-col bg-slate-100 dark:bg-slate-950/50 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden min-h-[500px]">
            <div className="p-4 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm">{column.title}</h3>
                <span className="px-2 py-0.5 bg-slate-100 dark:bg-slate-800 rounded-full text-[10px] font-bold text-slate-500">
                  {column.tasks.length}
                </span>
              </div>
              <button className="p-1 text-slate-400 hover:text-slate-600">
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
              </button>
            </div>

            <div className="flex-1 p-3 space-y-3 overflow-y-auto scrollbar-hide">
              {column.tasks.map((task) => (
                <motion.div 
                  layoutId={task.id}
                  key={task.id}
                  className="bg-white dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] font-bold rounded-md uppercase tracking-wider">
                      {task.category}
                    </span>
                    <div className={cn("w-2 h-2 rounded-full", getPriorityColor(task.priority))} />
                  </div>
                  <h4 className="text-sm font-bold mb-4 group-hover:text-primary transition-colors">
                    {task.title}
                  </h4>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-slate-400">
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">chat_bubble</span>
                        <span className="text-[10px] font-bold">{task.comments}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">attach_file</span>
                        <span className="text-[10px] font-bold">{task.attachments}</span>
                      </div>
                    </div>
                    <div className="size-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-500 border border-slate-200 dark:border-slate-700">
                      {task.assignee}
                    </div>
                  </div>
                </motion.div>
              ))}
              <button className="w-full py-3 flex items-center justify-center gap-2 text-xs font-bold text-slate-400 hover:text-primary transition-colors border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg mt-2">
                <span className="material-symbols-outlined text-[18px]">add</span>
                Añadir Tarea
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kaizen;
