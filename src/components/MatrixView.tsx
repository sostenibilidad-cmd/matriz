import React, { useState } from 'react';
import { 
  Info, 
  ChevronRight, 
  Shield, 
  Scale, 
  DollarSign, 
  Users,
  Save,
  RefreshCw,
  X
} from 'lucide-react';

const risks = [
  { id: 'R1', name: 'Lavado de Activos vía Cripto', p: 4, i: 5, color: 'bg-brand-pink' },
  { id: 'R2', name: 'Financiación del Terrorismo', p: 2, i: 5, color: 'bg-brand-pink' },
  { id: 'R3', name: 'Corrupción en Licitaciones', p: 4, i: 3, color: 'bg-brand-orange' },
  { id: 'R4', name: 'Fraude Interno en Tesorería', p: 3, i: 4, color: 'bg-brand-orange' },
  { id: 'R5', name: 'Suplantación de Identidad', p: 5, i: 2, color: 'bg-brand-blue' },
  { id: 'R6', name: 'Incumplimiento Normativo', p: 1, i: 3, color: 'bg-brand-green' },
];

export default function MatrixView() {
  const [selectedRisk, setSelectedRisk] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeSystem, setActiveSystem] = useState('SAGRILAFT');

  const handleRiskClick = (risk: any) => {
    setSelectedRisk(risk);
    setIsDrawerOpen(true);
  };

  const systems = ['SAGRILAFT', 'SARLAFT', 'PTEE'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 relative overflow-hidden">
      <div className="flex justify-between items-end">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-2xl font-bold text-brand-dark">Matriz de Riesgos Multidimensional</h2>
            <span className="px-3 py-1 bg-brand-blue/10 text-brand-blue text-[10px] font-bold uppercase tracking-widest rounded-full border border-brand-blue/20">
              Sistema Activo: {activeSystem}
            </span>
          </div>
          <p className="text-gray-500">Evaluación bajo metodología ISO 31000 y estándares nacionales.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <RefreshCw size={16} />
            Recalcular Residual
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
            <Save size={16} />
            Guardar Cambios
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        {systems.map((sys) => (
          <button
            key={sys}
            onClick={() => setActiveSystem(sys)}
            className={`px-8 py-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
              activeSystem === sys ? 'text-brand-blue' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            {sys}
            {activeSystem === sys && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-blue rounded-t-full"></div>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Heatmap Section */}
        <div className="lg:col-span-8 bg-white p-10 rounded-2xl border border-gray-100 shadow-sm relative">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-lg font-bold text-brand-dark">Mapa de Calor 5x5</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <span className="w-3 h-3 rounded-full bg-brand-green"></span> Bajo
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <span className="w-3 h-3 rounded-full bg-brand-blue"></span> Medio
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <span className="w-3 h-3 rounded-full bg-brand-orange"></span> Alto
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                <span className="w-3 h-3 rounded-full bg-brand-pink"></span> Crítico
              </div>
            </div>
          </div>

          <div className="relative pl-12 pb-12">
            {/* Y Axis Label */}
            <div className="absolute left-0 top-0 bottom-12 w-12 flex items-center justify-center">
              <span className="transform -rotate-90 text-xs font-bold text-gray-400 uppercase tracking-widest whitespace-nowrap">Probabilidad</span>
            </div>
            
            {/* Grid */}
            <div className="grid grid-cols-5 grid-rows-5 gap-2 h-[500px] relative">
              {[5, 4, 3, 2, 1].map((p) => (
                <React.Fragment key={p}>
                  {[1, 2, 3, 4, 5].map((i) => {
                    const score = p * i;
                    let bgColor = '';
                    if (score <= 4) bgColor = 'bg-brand-green/10';
                    else if (score <= 9) bgColor = 'bg-brand-blue/10';
                    else if (score <= 16) bgColor = 'bg-brand-orange/10';
                    else bgColor = 'bg-brand-pink/10';

                    return (
                      <div 
                        key={`${p}-${i}`} 
                        className={`rounded-xl ${bgColor} border border-white/50 flex items-center justify-center relative group transition-all`}
                      >
                        {/* Risks in this cell */}
                        <div className="flex flex-wrap gap-1 p-1 justify-center">
                          {risks.filter(r => r.p === p && r.i === i).map(risk => (
                            <button
                              key={risk.id}
                              onClick={() => handleRiskClick(risk)}
                              className={`w-8 h-8 rounded-full ${risk.color} text-white text-[10px] font-bold shadow-lg hover:scale-110 transition-transform flex items-center justify-center border-2 border-white`}
                              title={risk.name}
                            >
                              {risk.id}
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>

            {/* X Axis Label */}
            <div className="absolute bottom-0 left-12 right-0 h-12 flex items-center justify-center">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Impacto</span>
            </div>

            {/* Axis Numbers */}
            <div className="absolute left-8 top-0 bottom-12 flex flex-col justify-between py-4 text-[10px] font-bold text-gray-400">
              <span>5</span><span>4</span><span>3</span><span>2</span><span>1</span>
            </div>
            <div className="absolute bottom-8 left-12 right-0 flex justify-between px-4 text-[10px] font-bold text-gray-400">
              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
              <Info size={20} className="text-brand-blue" />
              Resumen de Matriz
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                <span className="text-sm text-gray-600">Total Riesgos</span>
                <span className="text-lg font-bold text-brand-dark">24</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-brand-pink/5 rounded-xl border border-brand-pink/10">
                <span className="text-sm text-brand-pink font-medium">Nivel Crítico</span>
                <span className="text-lg font-bold text-brand-pink">4</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-brand-orange/5 rounded-xl border border-brand-orange/10">
                <span className="text-sm text-brand-orange font-medium">Nivel Alto</span>
                <span className="text-lg font-bold text-brand-orange">8</span>
              </div>
            </div>
          </div>

          <div className="bg-brand-dark text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Shield size={20} className="text-brand-green" />
              Estado de Mitigación
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-6">
              El 75% de los riesgos críticos cuentan con controles financieros activos. Se recomienda revisar los riesgos de nivel "Alto" sin controles asociados.
            </p>
            <button className="w-full py-3 bg-brand-blue text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-blue/90 transition-colors">
              Ver Plan de Acción
            </button>
          </div>
        </div>
      </div>

      {/* Drawer / Side Panel */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end animate-in slide-in-from-right duration-300">
          <div className="absolute inset-0 bg-brand-dark/20 backdrop-blur-sm" onClick={() => setIsDrawerOpen(false)}></div>
          <div className="relative w-[450px] bg-white h-full shadow-2xl flex flex-col">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-brand-dark">Evaluación Multidimensional</h3>
                <p className="text-xs text-gray-500 mt-1">Riesgo: <span className="font-bold text-brand-blue">{selectedRisk?.id} - {selectedRisk?.name}</span></p>
              </div>
              <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-10">
              <section>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <DollarSign size={16} className="text-brand-green" />
                  Impacto Financiero
                </h4>
                <input type="range" min="1" max="5" defaultValue="4" className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-brand-green" />
                <div className="flex justify-between text-[10px] font-bold text-gray-400 mt-2">
                  <span>Mínimo</span><span>Moderado</span><span>Catastrófico</span>
                </div>
              </section>

              <section>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Scale size={16} className="text-brand-pink" />
                  Impacto Legal / Regulatorio
                </h4>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-pink/20">
                  <Status value="1">Sin impacto legal significativo</Status>
                  <Status value="2">Sanción menor administrativa</Status>
                  <Status value="3">Investigación de entes de control</Status>
                  <Status value="4">Sanción económica severa</Status>
                  <Status value="5">Cancelación de licencia / Cierre</Status>
                </select>
              </section>

              <section>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Users size={16} className="text-brand-orange" />
                  Impacto Reputacional
                </h4>
                <div className="grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map(v => (
                    <button key={v} className={`py-3 rounded-xl text-sm font-bold border transition-all ${v === 4 ? 'bg-brand-orange text-white border-brand-orange' : 'bg-white text-gray-400 border-gray-200 hover:border-brand-orange'}`}>
                      {v}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Impacto Operativo</h4>
                <textarea 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 min-h-[100px]"
                  placeholder="Describa cómo afectaría la continuidad del negocio..."
                ></textarea>
              </section>
            </div>

            <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
              <button className="flex-1 py-3 bg-brand-blue text-white rounded-xl text-sm font-bold hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
                Guardar Evaluación
              </button>
              <button onClick={() => setIsDrawerOpen(false)} className="px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-xl text-sm font-bold hover:bg-gray-100 transition-colors">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Status({ children, value }: { children: React.ReactNode, value: string }) {
  return <option value={value}>{children}</option>;
}
