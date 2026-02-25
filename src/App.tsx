import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

// Views
import Dashboard from './views/Dashboard';
import SIPOC from './views/SIPOC';
import Gantt from './views/Gantt';
import AMFE from './views/AMFE';
import Kaizen from './views/Kaizen';
import QFD from './views/QFD';
import Stats from './views/Stats';
import VSM from './views/VSM';

interface SidebarItemProps {
  to: string;
  icon: string;
  label: string;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors",
        isActive 
          ? "bg-primary text-white shadow-lg shadow-primary/20" 
          : "text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
      )}
    >
      <span className="material-symbols-outlined text-[20px]">{icon}</span>
      <span className={cn("text-sm", isActive ? "font-semibold" : "font-medium")}>{label}</span>
    </Link>
  );
};

const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const dmaicPhases = [
    { to: '/sipoc', icon: 'target', label: 'Definir' },
    { to: '/vsm', icon: 'straighten', label: 'Medir' },
    { to: '/stats-analyze', icon: 'analytics', label: 'Analizar' },
    { to: '/kaizen', icon: 'content_cut', label: 'Mejorar' },
    { to: '/stats-control', icon: 'verified_user', label: 'Controlar' },
  ];

  const resultsItems = [
    { to: '/value', icon: 'emoji_events', label: 'Reconocimiento de Valor' },
  ];

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
        {/* Sidebar Desktop */}
        <aside className="hidden md:flex w-72 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex-col shrink-0">
          <div className="p-6 flex flex-col gap-8 h-full">
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary overflow-hidden">
                <img 
                  alt="Perfil" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtoCpW4TUQrgCo9R-JePkY_LN556Mdp6IvfK4bmCH-QrTIfRmBFoVUf68nTS6t1lpK4orwCF0wS1lPUPBd0JO7LA-ZO-LL6Cd3OdsvFPZVx7uc8m71sKI190zNG3mHh7fDznqW-cAKu8z9TphglFLN_JSyQ13pyjmRq-bWwrk753H2JVPHFu_9Hq8LY8hV5fX9DrHybDCc4yHFwTcKcGeQPk04wEvhn5v1BjXhw4tqWkjx3DhOiG07zghJlUAoBuNXGqljJNeP_bOZ"
                />
              </div>
              <div className="flex flex-col">
                <h1 className="text-slate-900 dark:text-white text-base font-bold leading-none">GlobaLean</h1>
                <p className="text-primary text-xs font-semibold mt-1 uppercase tracking-wider">Estado Black Belt</p>
              </div>
            </div>

            <nav className="flex flex-col gap-1 grow">
              <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.1em] mb-2 px-3">Fases DMAIC</p>
              {dmaicPhases.map((item) => (
                <SidebarItem key={item.to} {...item} />
              ))}

              <div className="mt-6">
                <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.1em] mb-2 px-3">Resultados</p>
                {resultsItems.map((item) => (
                  <SidebarItem key={item.to} {...item} />
                ))}
              </div>
            </nav>

            <button className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[18px]">add_circle</span>
              Nuevo Proyecto
            </button>
          </div>
        </aside>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
            />
          )}
        </AnimatePresence>

        {/* Sidebar Mobile */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-72 bg-slate-50 dark:bg-slate-900 z-50 md:hidden flex flex-col shadow-2xl"
            >
              <div className="p-6 flex flex-col gap-8 h-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary overflow-hidden">
                      <img alt="Perfil" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtoCpW4TUQrgCo9R-JePkY_LN556Mdp6IvfK4bmCH-QrTIfRmBFoVUf68nTS6t1lpK4orwCF0wS1lPUPBd0JO7LA-ZO-LL6Cd3OdsvFPZVx7uc8m71sKI190zNG3mHh7fDznqW-cAKu8z9TphglFLN_JSyQ13pyjmRq-bWwrk753H2JVPHFu_9Hq8LY8hV5fX9DrHybDCc4yHFwTcKcGeQPk04wEvhn5v1BjXhw4tqWkjx3DhOiG07zghJlUAoBuNXGqljJNeP_bOZ"/>
                    </div>
                    <span className="font-bold text-lg dark:text-white">GlobaLean</span>
                  </div>
                  <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-500">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                <nav className="flex flex-col gap-1 grow">
                  <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.1em] mb-2 px-3">Fases DMAIC</p>
                  {dmaicPhases.map((item) => (
                    <SidebarItem key={item.to} {...item} />
                  ))}
                  <div className="mt-6">
                    <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.1em] mb-2 px-3">Resultados</p>
                    {resultsItems.map((item) => (
                      <SidebarItem key={item.to} {...item} />
                    ))}
                  </div>
                </nav>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-y-auto">
          {/* Header */}
          <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 bg-white dark:bg-background-dark/50 backdrop-blur-md sticky top-0 z-10">
            <div className="flex items-center gap-4 md:gap-8">
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 md:hidden text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              >
                <span className="material-symbols-outlined">menu</span>
              </button>
              <h2 className="text-base md:text-lg font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">dashboard</span>
                <span className="hidden sm:inline">Tablero Ejecutivo</span>
              </h2>
              <nav className="hidden md:flex items-center gap-6">
                <Link to="/" className="text-sm font-semibold text-primary border-b-2 border-primary py-5">Vista General</Link>
                <Link to="/projects" className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors py-5">Proyectos Globales</Link>
                <Link to="/planning" className="text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors py-5">Planificación de Recursos</Link>
              </nav>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
              <div className="relative hidden sm:block">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
                <input 
                  type="text" 
                  placeholder="Buscar información..." 
                  className="bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm w-48 lg:w-64 focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
              <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg relative">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
              </button>
              <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                <span className="material-symbols-outlined">settings</span>
              </button>
            </div>
          </header>

          {/* Viewport */}
          <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sipoc" element={<SIPOC />} />
              <Route path="/gantt" element={<Gantt />} />
              <Route path="/amfe" element={<AMFE />} />
              <Route path="/kaizen" element={<Kaizen />} />
              <Route path="/qfd" element={<QFD />} />
              <Route path="/stats" element={<Stats />} />
              <Route path="/stats-analyze" element={<Stats />} />
              <Route path="/stats-control" element={<Stats />} />
              <Route path="/vsm" element={<VSM />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
};

export default App;
