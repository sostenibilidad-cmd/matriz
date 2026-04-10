import React from 'react';
import { 
  LayoutDashboard, 
  Grid3X3, 
  Target, 
  AlertCircle, 
  FileText, 
  Users, 
  ShieldCheck,
  Settings,
  ClipboardCheck
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', name: 'Dashboard Gerencial', icon: LayoutDashboard },
  { id: 'context', name: 'Análisis de Contexto', icon: FileText },
  { id: 'culture', name: 'Cultura y Madurez', icon: ShieldCheck },
  { id: 'self-assessment', name: 'Self-Assessment', icon: ClipboardCheck },
  { id: 'matrix', name: 'Matriz de Riesgos', icon: Grid3X3 },
  { id: 'risk-bank', name: 'Banco de Riesgos IA', icon: ShieldCheck },
  { id: 'segmentation', name: 'Monitor de Segmentación', icon: Target },
  { id: 'alerts', name: 'Centro de Alertas', icon: AlertCircle },
  { id: 'clients', name: 'Gestión de Clientes', icon: Users },
];

const secondaryItems = [
  { id: 'reports', name: 'Reportes y ROS', icon: FileText },
  { id: 'compliance', name: 'Cumplimiento Normativo', icon: ShieldCheck },
];

export default function Sidebar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (id: string) => void }) {
  return (
    <aside className="w-72 bg-brand-dark text-white flex flex-col h-screen sticky top-0">
      <div className="p-8 flex items-center gap-4">
        <div className="flex flex-wrap w-10 h-10 relative">
           <div className="absolute top-0 left-0 w-4 h-4 rounded-full bg-brand-green"></div>
           <div className="absolute top-0 right-0 w-4 h-4 rounded-full bg-brand-blue"></div>
           <div className="absolute bottom-0 left-0 w-4 h-4 rounded-full bg-brand-pink"></div>
           <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-brand-orange"></div>
        </div>
        <div>
          <h1 className="font-bold text-xl tracking-tight leading-none">RISKTECH</h1>
          <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] mt-1 font-medium">360 COLOMBIA</p>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-8 overflow-y-auto">
        <div>
          <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Menú Principal</p>
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                      isActive 
                        ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20' 
                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon size={20} className={isActive ? 'text-white' : 'text-gray-400 group-hover:text-white transition-colors'} />
                    <span className="font-medium text-sm">{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Operaciones</p>
          <ul className="space-y-1">
            {secondaryItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:bg-white/5 hover:text-white transition-all group">
                    <Icon size={20} className="text-gray-400 group-hover:text-white transition-colors" />
                    <span className="font-medium text-sm">{item.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="p-6 border-t border-white/5 space-y-4">
        <button className="w-full flex items-center gap-3 px-4 py-2 text-gray-400 hover:text-white transition-colors text-sm font-medium">
          <Settings size={18} />
          <span>Configuración</span>
        </button>
        <div className="bg-white/5 rounded-2xl p-4">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mb-2">Soporte Premium</p>
          <p className="text-xs text-gray-400 leading-relaxed mb-3">¿Necesitas ayuda con tu matriz de riesgos?</p>
          <button className="w-full py-2 bg-brand-green text-white rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-brand-green/90 transition-colors">
            Contactar Experto
          </button>
        </div>
      </div>
    </aside>
  );
}
