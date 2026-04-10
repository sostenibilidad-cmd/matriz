import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Zap, 
  Plus, 
  BookOpen, 
  ArrowRight,
  Loader2,
  CheckCircle,
  AlertTriangle,
  FileText
} from 'lucide-react';

const riskTemplates = [
  { id: 'T-01', name: 'Lavado de Activos vía Criptoactivos', category: 'LA/FT', description: 'Uso de plataformas de intercambio no reguladas para ocultar origen de fondos.', system: 'SAGRILAFT' },
  { id: 'T-02', name: 'Corrupción en Contratación Pública', category: 'PTEE', description: 'Pagos indebidos a funcionarios para asegurar licitaciones.', system: 'PTEE' },
  { id: 'T-03', name: 'Financiación del Terrorismo vía ONG', category: 'LA/FT', description: 'Desvío de donaciones para actividades ilícitas.', system: 'SARLAFT' },
  { id: 'T-04', name: 'Fraude en Reportes Financieros', category: 'Operativo', description: 'Alteración de estados financieros para ocultar pérdidas.', system: 'SAGRILAFT' },
  { id: 'T-05', name: 'Soborno Transnacional', category: 'PTEE', description: 'Ofrecimiento de dádivas a agentes extranjeros.', system: 'PTEE' },
  { id: 'T-06', name: 'Suplantación de Identidad Digital', category: 'Fraude', description: 'Uso de identidades falsas para apertura de productos financieros.', system: 'SARLAFT' },
];

export default function RiskBankView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedRisk, setGeneratedRisk] = useState<any>(null);

  const handleGenerateIA = () => {
    setIsGenerating(true);
    setGeneratedRisk(null);
    
    // Simulate IA generation
    setTimeout(() => {
      setGeneratedRisk({
        name: 'Estructuración de Operaciones (Pitufeo) en Sector Inmobiliario',
        category: 'LA/FT',
        system: 'SAGRILAFT',
        description: 'Fraccionamiento de pagos de contado para la compra de bienes raíces evitando el reporte de transacciones en efectivo.',
        probability: 'Alta',
        impact: 'Crítico',
        controls: ['Tope de efectivo en promesas de compraventa', 'Debida diligencia ampliada a compradores']
      });
      setIsGenerating(false);
    }, 2000);
  };

  const filteredRisks = riskTemplates.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.system.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Banco de Riesgos IA</h2>
          <p className="text-gray-500">Biblioteca de riesgos normativos y generador inteligente de escenarios.</p>
        </div>
        <button 
          onClick={handleGenerateIA}
          disabled={isGenerating}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-blue to-brand-blue/80 text-white rounded-xl text-sm font-bold hover:shadow-lg transition-all shadow-brand-blue/20 disabled:opacity-50"
        >
          {isGenerating ? <Loader2 className="animate-spin" size={18} /> : <Zap size={18} />}
          {isGenerating ? 'Generando con IA...' : 'Sugerir Riesgo con IA'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Risk List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Buscar en el banco de riesgos (ej. SARLAFT, Corrupción...)" 
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRisks.map((risk) => (
                <div key={risk.id} className="p-5 rounded-2xl border border-gray-100 hover:border-brand-blue/30 hover:shadow-md transition-all group cursor-pointer bg-white">
                  <div className="flex justify-between items-start mb-3">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 text-[9px] font-bold uppercase tracking-wider rounded">
                      {risk.system}
                    </span>
                    <button className="text-gray-300 group-hover:text-brand-blue transition-colors">
                      <Plus size={18} />
                    </button>
                  </div>
                  <h4 className="font-bold text-brand-dark mb-2 group-hover:text-brand-blue transition-colors">{risk.name}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{risk.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* IA Result / Info */}
        <div className="space-y-6">
          {generatedRisk ? (
            <div className="bg-white rounded-2xl border-2 border-brand-blue/20 shadow-xl overflow-hidden animate-in zoom-in duration-300">
              <div className="bg-brand-blue p-4 flex items-center gap-3 text-white">
                <Zap size={20} />
                <h3 className="font-bold text-sm uppercase tracking-wider">Sugerencia de IA</h3>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-brand-dark mb-2">{generatedRisk.name}</h4>
                  <div className="flex gap-2 mb-4">
                    <span className="px-2 py-0.5 bg-brand-pink/10 text-brand-pink text-[9px] font-bold uppercase rounded">Impacto: {generatedRisk.impact}</span>
                    <span className="px-2 py-0.5 bg-brand-orange/10 text-brand-orange text-[9px] font-bold uppercase rounded">Prob: {generatedRisk.probability}</span>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{generatedRisk.description}</p>
                </div>
                
                <div className="pt-4 border-t border-gray-100">
                  <h5 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Controles Recomendados</h5>
                  <ul className="space-y-2">
                    {generatedRisk.controls.map((c: string, i: number) => (
                      <li key={i} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle size={14} className="text-brand-green" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="w-full py-3 bg-brand-dark text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-dark/90 transition-colors flex items-center justify-center gap-2">
                  Añadir a mi Matriz <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-brand-blue/5 border border-brand-blue/10 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen size={32} />
              </div>
              <h3 className="font-bold text-brand-dark mb-2">¿Sin ideas?</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Usa nuestro motor de IA para generar riesgos específicos basados en las últimas tipologías de la UIAF y estándares internacionales.
              </p>
            </div>
          )}

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Tipologías Recientes</h3>
            <div className="space-y-4">
              {[
                { title: 'Uso de Cuentas Puente', icon: AlertTriangle, color: 'text-brand-orange' },
                { title: 'Exportaciones Ficticias', icon: FileText, color: 'text-brand-pink' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors">
                  <item.icon size={18} className={item.color} />
                  <span className="text-xs font-medium text-gray-600">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
