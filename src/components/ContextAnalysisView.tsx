import React, { useState } from 'react';
import { 
  Plus, 
  Zap, 
  ArrowRight, 
  PlusCircle, 
  Loader2, 
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Globe,
  Users,
  Cpu,
  Leaf,
  Scale
} from 'lucide-react';

const swotData = [
  { id: 'f1', title: 'Fortalezas', items: ['Sólida reputación de marca', 'Procesos automatizados'], color: 'bg-brand-green/10 text-brand-green border-brand-green/20' },
  { id: 'o1', title: 'Oportunidades', items: ['Expansión a nuevos mercados', 'Adopción de IA'], color: 'bg-brand-blue/10 text-brand-blue border-brand-blue/20' },
  { id: 'd1', title: 'Debilidades', items: ['Alta rotación de personal', 'Sistemas legados'], color: 'bg-brand-orange/10 text-brand-orange border-brand-orange/20' },
  { id: 'a1', title: 'Amenazas', items: ['Nuevas tipologías de fraude digital', 'Cambios regulatorios'], color: 'bg-brand-pink/10 text-brand-pink border-brand-pink/20' },
];

const pestelData = [
  { id: 'p1', title: 'Político', icon: Globe, items: ['Inestabilidad regional'] },
  { id: 'e1', title: 'Económico', icon: TrendingUp, items: ['Inflación proyectada'] },
  { id: 's1', title: 'Social', icon: Users, items: ['Cambio en hábitos de consumo'] },
  { id: 't1', title: 'Tecnológico', icon: Cpu, items: ['Auge de Ciberataques'] },
  { id: 'ec1', title: 'Ecológico', icon: Leaf, items: ['Nuevas normas ambientales'] },
  { id: 'l1', title: 'Legal', icon: Scale, items: ['Ley de protección de datos'] },
];

const suggestedRisks = [
  { 
    id: 1, 
    sourceA: 'Debilidad: Alta rotación', 
    sourceB: 'Amenaza: Fraude digital', 
    risk: 'Riesgo de fraude interno por falta de capacitación adecuada y pérdida de conocimiento crítico.',
    impact: 'Alto',
    prob: 'Media'
  },
  { 
    id: 2, 
    sourceA: 'Tecnológico: Auge Ciberataques', 
    sourceB: 'Debilidad: Sistemas legados', 
    risk: 'Vulnerabilidad de infraestructura crítica ante ataques de Ransomware por falta de parches de seguridad.',
    impact: 'Crítico',
    prob: 'Alta'
  },
  { 
    id: 3, 
    sourceA: 'Legal: Ley de protección datos', 
    sourceB: 'Oportunidad: Adopción de IA', 
    risk: 'Incumplimiento normativo (GDPR/Ley 1581) por procesamiento de datos sensibles en modelos de IA no auditados.',
    impact: 'Medio',
    prob: 'Baja'
  }
];

export default function ContextAnalysisView() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowResults(true);
    }, 2000);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Análisis de Contexto Asistido por IA</h2>
          <p className="text-gray-500">Define tu entorno estratégico para identificar riesgos emergentes mediante correlación inteligente.</p>
        </div>
      </div>

      {/* SWOT Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-brand-blue rounded-full"></div>
          <h3 className="text-lg font-bold text-brand-dark uppercase tracking-wider">Matriz FODA (SWOT)</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {swotData.map((col) => (
            <div key={col.id} className={`p-6 rounded-3xl border ${col.color} flex flex-col h-full`}>
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-bold uppercase tracking-widest text-xs">{col.title}</h4>
                <button className="p-1.5 hover:bg-white/50 rounded-lg transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              <div className="space-y-3 flex-1">
                {col.items.map((item, idx) => (
                  <div key={idx} className="p-3 bg-white/60 rounded-xl text-xs font-medium text-gray-700 border border-white shadow-sm">
                    {item}
                  </div>
                ))}
                <button className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-[10px] font-bold text-gray-400 uppercase tracking-widest hover:border-brand-blue/30 hover:text-brand-blue transition-all">
                  + Añadir Item
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PESTEL Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-1 h-6 bg-brand-green rounded-full"></div>
          <h3 className="text-lg font-bold text-brand-dark uppercase tracking-wider">Análisis PESTEL</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {pestelData.map((col) => (
            <div key={col.id} className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col h-full">
              <div className="flex items-center gap-2 mb-4">
                <col.icon size={16} className="text-brand-blue" />
                <h4 className="font-bold text-[10px] uppercase tracking-widest text-gray-400">{col.title}</h4>
              </div>
              <div className="space-y-2 flex-1">
                {col.items.map((item, idx) => (
                  <div key={idx} className="p-2 bg-gray-50 rounded-lg text-[10px] font-medium text-gray-600 border border-gray-100">
                    {item}
                  </div>
                ))}
              </div>
              <button className="mt-4 text-[10px] font-bold text-brand-blue flex items-center gap-1 hover:underline">
                <PlusCircle size={12} /> Añadir
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Action Button */}
      <div className="flex justify-center py-8">
        <button 
          onClick={handleGenerate}
          disabled={isGenerating}
          className="group relative px-12 py-5 bg-brand-dark text-white rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-brand-blue/20 transition-all active:scale-95 disabled:opacity-70"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-brand-green opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl"></div>
          <div className="flex items-center gap-4">
            {isGenerating ? (
              <Loader2 className="animate-spin text-brand-blue" size={24} />
            ) : (
              <Zap className="text-brand-blue group-hover:animate-pulse" size={24} />
            )}
            <span>{isGenerating ? 'IA Analizando Correlaciones...' : 'Generar Cruce Estratégico con IA'}</span>
          </div>
        </button>
      </div>

      {/* Results Section */}
      {showResults && (
        <section className="space-y-8 animate-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
            <div className="bg-brand-blue p-6 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Zap size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Riesgos Sugeridos por Correlación</h3>
                  <p className="text-xs text-white/70">La IA ha identificado patrones de riesgo cruzando tu FODA y PESTEL.</p>
                </div>
              </div>
              <div className="px-4 py-1.5 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest border border-white/20">
                3 Correlaciones Encontradas
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                    <th className="px-8 py-4">Fuentes de Correlación</th>
                    <th className="px-8 py-4">Riesgo Sugerido por IA</th>
                    <th className="px-8 py-4">Impacto / Prob</th>
                    <th className="px-8 py-4 text-right">Acción</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {suggestedRisks.map((risk) => (
                    <tr key={risk.id} className="hover:bg-brand-blue/5 transition-colors group">
                      <td className="px-8 py-6">
                        <div className="flex flex-col gap-2">
                          <span className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange text-[10px] font-bold rounded-lg border border-brand-orange/20 w-fit">
                            {risk.sourceA}
                          </span>
                          <span className="px-2.5 py-1 bg-brand-pink/10 text-brand-pink text-[10px] font-bold rounded-lg border border-brand-pink/20 w-fit">
                            {risk.sourceB}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex gap-3">
                          <div className="mt-1 shrink-0">
                            <AlertCircle size={16} className="text-brand-blue" />
                          </div>
                          <p className="text-sm font-medium text-brand-dark leading-relaxed max-w-md">
                            {risk.risk}
                          </p>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex gap-2">
                          <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                            risk.impact === 'Crítico' ? 'bg-brand-pink text-white' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {risk.impact}
                          </span>
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-500 rounded-full text-[9px] font-bold uppercase">
                            {risk.prob}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button className="px-4 py-2 bg-brand-blue text-white rounded-xl text-xs font-bold hover:bg-brand-blue/90 transition-all flex items-center gap-2 ml-auto shadow-lg shadow-brand-blue/10">
                          Agregar a Matriz <ArrowRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-100 flex items-center gap-3">
              <CheckCircle2 size={18} className="text-brand-green" />
              <p className="text-xs text-gray-500 font-medium italic">
                Sugerencia: Puedes editar los riesgos antes de agregarlos a la matriz principal.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
