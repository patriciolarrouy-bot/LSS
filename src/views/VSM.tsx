import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const VSM = () => {
  const [nodes, setNodes] = useState([
    { id: '1', type: 'supplier', label: 'Proveedor Acero', x: 50, y: 50 },
    { id: '2', type: 'process', label: 'Corte', x: 200, y: 150, ct: '45s', co: '10m', uptime: '95%', va: true },
    { id: '3', type: 'inventory', label: 'WIP', x: 350, y: 150, qty: '150 un' },
    { id: '4', type: 'process', label: 'Soldadura', x: 500, y: 150, ct: '120s', co: '30m', uptime: '88%', va: true },
    { id: '5', type: 'inventory', label: 'WIP', x: 650, y: 150, qty: '45 un' },
    { id: '6', type: 'process', label: 'Inspección', x: 800, y: 150, ct: '30s', co: '0m', uptime: '100%', va: false },
    { id: '7', type: 'customer', label: 'Cliente Final', x: 950, y: 50 },
  ]);

  return (
    <div className="w-full">
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Value Stream Map (VSM)</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Mapeo del flujo de valor y detección de desperdicios</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            Análisis IA
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined text-[18px]">save</span>
            Guardar Mapa
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Canvas Area */}
        <div className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col min-h-[500px]">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-4 bg-slate-50 dark:bg-slate-950/50">
            <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500"><span className="material-symbols-outlined text-[20px]">pan_tool</span></button>
              <button className="p-1.5 bg-primary/10 text-primary rounded"><span className="material-symbols-outlined text-[20px]">near_me</span></button>
              <div className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-1"></div>
              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500"><span className="material-symbols-outlined text-[20px]">factory</span></button>
              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500"><span className="material-symbols-outlined text-[20px]">inventory_2</span></button>
              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-500"><span className="material-symbols-outlined text-[20px]">trending_flat</span></button>
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs font-bold text-slate-400">Zoom: 100%</span>
              <button className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"><span className="material-symbols-outlined text-[18px]">zoom_in</span></button>
              <button className="p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white"><span className="material-symbols-outlined text-[18px]">zoom_out</span></button>
            </div>
          </div>

          <div className="flex-1 relative bg-slate-50 dark:bg-slate-950 overflow-auto p-12">
            <div className="min-w-[1000px] h-full relative">
              {/* Grid Background */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
              
              {/* Nodes */}
              {nodes.map((node) => (
                <motion.div
                  key={node.id}
                  drag
                  dragMomentum={false}
                  style={{ left: node.x, top: node.y }}
                  className={cn(
                    "absolute cursor-move select-none",
                    node.type === 'process' ? "w-40" : "w-24"
                  )}
                >
                  {node.type === 'supplier' && (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-12 bg-slate-800 text-white flex items-center justify-center rounded-t-lg">
                        <span className="material-symbols-outlined">factory</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-center">{node.label}</span>
                    </div>
                  )}

                  {node.type === 'customer' && (
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-12 bg-slate-800 text-white flex items-center justify-center rounded-t-lg">
                        <span className="material-symbols-outlined">store</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-center">{node.label}</span>
                    </div>
                  )}

                  {node.type === 'inventory' && (
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-10 h-10 border-2 border-slate-400 flex items-center justify-center rotate-45 bg-white dark:bg-slate-900">
                        <span className="material-symbols-outlined -rotate-45 text-slate-400 text-[18px]">inventory_2</span>
                      </div>
                      <span className="text-[10px] font-bold mt-2">{node.qty}</span>
                    </div>
                  )}

                  {node.type === 'process' && (
                    <div className="bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-700 rounded shadow-lg overflow-hidden">
                      <div className="bg-slate-900 dark:bg-slate-700 text-white p-1.5 text-center text-[10px] font-bold uppercase tracking-wider">
                        {node.label}
                      </div>
                      <div className="p-2 grid grid-cols-2 gap-x-2 gap-y-1">
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">C/T</span>
                          <span className="text-[10px] font-bold">{node.ct}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">C/O</span>
                          <span className="text-[10px] font-bold">{node.co}</span>
                        </div>
                        <div className="flex flex-col col-span-2 mt-1 pt-1 border-t border-slate-100 dark:border-slate-700">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">Uptime</span>
                          <span className="text-[10px] font-bold">{node.uptime}</span>
                        </div>
                      </div>
                      {node.va ? (
                        <div className="bg-emerald-500 text-white text-[8px] font-bold py-0.5 text-center uppercase">Valor Agregado</div>
                      ) : (
                        <div className="bg-rose-500 text-white text-[8px] font-bold py-0.5 text-center uppercase">No Agregado</div>
                      )}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline Footer */}
          <div className="h-24 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col">
            <div className="flex-1 flex">
              <div className="w-48 border-r border-slate-200 dark:border-slate-800 flex items-center justify-center text-[10px] font-bold uppercase text-slate-400">Lead Time</div>
              <div className="flex-1 relative">
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-slate-300 dark:bg-slate-700"></div>
                <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary"></div>
                <div className="absolute left-[50%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary"></div>
                <div className="absolute left-[80%] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary"></div>
              </div>
            </div>
            <div className="h-8 bg-slate-50 dark:bg-slate-950/50 border-t border-slate-200 dark:border-slate-800 flex items-center px-8 justify-between">
              <div className="flex gap-8">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">PLT:</span>
                  <span className="text-xs font-bold">12.4 Días</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">VAT:</span>
                  <span className="text-xs font-bold text-emerald-500">185 Segundos</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Eficiencia:</span>
                <span className="text-xs font-bold text-primary">1.48%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Properties Sidebar */}
        <div className="flex flex-col gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">edit_note</span>
              Propiedades
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Nombre del Proceso</label>
                <input type="text" defaultValue="Ensamblaje" className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">C/T (Seg)</label>
                  <input type="number" defaultValue="45" className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">C/O (Min)</label>
                  <input type="number" defaultValue="10" className="w-full bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 rounded-lg text-sm" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4">
                <input type="checkbox" defaultChecked className="rounded text-primary focus:ring-primary" />
                <span className="text-sm font-medium">Valor Agregado (VA)</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
              <span className="material-symbols-outlined text-primary">auto_awesome</span>
              <h3 className="font-bold">Análisis de Cuellos de Botella</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">La IA ha detectado que el proceso de <span className="text-white font-bold">Soldadura</span> tiene un WIP excesivo (150 un) comparado con su capacidad.</p>
            <button className="w-full bg-primary text-white py-2 rounded-lg text-xs font-bold hover:bg-primary-hover transition-colors">Ver Recomendaciones</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VSM;
