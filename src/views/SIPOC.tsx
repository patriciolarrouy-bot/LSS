import React, { useState } from 'react';
import { motion, Reorder } from 'motion/react';
import { cn } from '../lib/utils';

interface SipocItem {
  id: string;
  text: string;
}

interface SipocColumn {
  id: 'suppliers' | 'inputs' | 'process' | 'outputs' | 'customers';
  title: string;
  subtitle: string;
  items: SipocItem[];
  color: string;
  icon: string;
}

const SIPOC = () => {
  const [columns, setColumns] = useState<SipocColumn[]>([
    { 
      id: 'suppliers', 
      title: 'Suppliers', 
      subtitle: 'Proveedores', 
      color: 'bg-blue-500',
      icon: 'local_shipping',
      items: [{ id: 's1', text: 'Proveedor de MP' }, { id: 's2', text: 'Logística Externa' }] 
    },
    { 
      id: 'inputs', 
      title: 'Inputs', 
      subtitle: 'Entradas', 
      color: 'bg-indigo-500',
      icon: 'input',
      items: [{ id: 'i1', text: 'Materia Prima' }, { id: 'i2', text: 'Orden de Compra' }] 
    },
    { 
      id: 'process', 
      title: 'Process', 
      subtitle: 'Proceso', 
      color: 'bg-primary',
      icon: 'settings',
      items: [{ id: 'p1', text: 'Recepción' }, { id: 'p2', text: 'Transformación' }, { id: 'p3', text: 'Empaque' }] 
    },
    { 
      id: 'outputs', 
      title: 'Outputs', 
      subtitle: 'Salidas', 
      color: 'bg-emerald-500',
      icon: 'output',
      items: [{ id: 'o1', text: 'Producto Terminado' }, { id: 'o2', text: 'Remito' }] 
    },
    { 
      id: 'customers', 
      title: 'Customers', 
      subtitle: 'Clientes', 
      color: 'bg-purple-500',
      icon: 'group',
      items: [{ id: 'c1', text: 'Cliente Final' }, { id: 'c2', text: 'Distribuidor' }] 
    },
  ]);

  const addItem = (columnId: string) => {
    setColumns(columns.map(col => {
      if (col.id === columnId) {
        return {
          ...col,
          items: [...col.items, { id: Math.random().toString(36).substr(2, 9), text: 'Nuevo item' }]
        };
      }
      return col;
    }));
  };

  const removeItem = (columnId: string, itemId: string) => {
    setColumns(columns.map(col => {
      if (col.id === columnId) {
        return {
          ...col,
          items: col.items.filter(item => item.id !== itemId)
        };
      }
      return col;
    }));
  };

  const updateItem = (columnId: string, itemId: string, newText: string) => {
    setColumns(columns.map(col => {
      if (col.id === columnId) {
        return {
          ...col,
          items: col.items.map(item => item.id === itemId ? { ...item, text: newText } : item)
        };
      }
      return col;
    }));
  };

  return (
    <div className="w-full">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Diagrama SIPOC</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Definición del alcance y límites del proceso</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {columns.map((column) => (
          <div key={column.id} className="flex flex-col gap-4">
            <div className={cn(
              "p-4 rounded-xl text-white flex items-center justify-between shadow-lg shadow-black/5",
              column.color
            )}>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px]">{column.icon}</span>
                <span className="font-bold uppercase tracking-wider text-xs">{column.title}</span>
              </div>
              <button 
                onClick={() => addItem(column.id)}
                className="size-6 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
              </button>
            </div>

            <Reorder.Group 
              axis="y" 
              values={column.items} 
              onReorder={(newItems) => {
                setColumns(columns.map(col => col.id === column.id ? { ...col, items: newItems } : col));
              }}
              className="flex flex-col gap-2 min-h-[200px]"
            >
              {column.items.map((item) => (
                <Reorder.Item
                  key={item.id}
                  value={item}
                  className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2 group"
                >
                  <span className="material-symbols-outlined text-slate-300 cursor-grab active:cursor-grabbing text-[18px]">drag_indicator</span>
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => updateItem(column.id, item.id, e.target.value)}
                    className="flex-1 bg-transparent border-none p-0 text-sm focus:ring-0 font-medium"
                  />
                  <button 
                    onClick={() => removeItem(column.id, item.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-500 transition-all"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        ))}
      </div>

      <div className="mt-12 p-6 bg-slate-100 dark:bg-slate-900/50 rounded-xl border border-slate-200 dark:border-slate-800">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">info</span>
          Análisis de Fronteras
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Punto de Inicio</p>
            <p className="text-sm">Recepción de la orden de producción y validación de materia prima en almacén.</p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Punto de Finalización</p>
            <p className="text-sm">Entrega del producto verificado a la línea de ensamblaje final.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SIPOC;
