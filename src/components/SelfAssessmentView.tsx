import React, { useState } from 'react';
import { 
  Inbox, 
  Send, 
  CheckCircle2, 
  Clock, 
  User, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  AlertCircle, 
  Search,
  Filter,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const assessments = [
  { 
    id: 'SA-001', 
    area: 'Área de Pagos', 
    leader: 'Carlos Rodríguez', 
    status: 'Completado', 
    date: '2026-04-10',
    text: 'En el último trimestre hemos visto un incremento en las transacciones con criptoactivos por parte de nuevos usuarios. Además, estamos trabajando con varios proveedores internacionales para expandir nuestra pasarela de pagos en Europa y Asia.',
    keywords: ['criptoactivos', 'proveedores internacionales'],
    suggestion: 'Riesgo de lavado por activos virtuales (GAFI)'
  },
  { 
    id: 'SA-002', 
    area: 'Área de Onboarding', 
    leader: 'Ana Martínez', 
    status: 'Completado', 
    date: '2026-04-09',
    text: 'El proceso de vinculación de clientes corporativos está tardando más debido a la verificación de beneficiarios finales en paraísos fiscales. Hemos detectado intentos de suplantación de identidad en el flujo digital.',
    keywords: ['beneficiarios finales', 'paraísos fiscales', 'suplantación de identidad'],
    suggestion: 'Riesgo de elusión fiscal y fraude por identidad sintética'
  },
  { 
    id: 'SA-003', 
    area: 'Tesorería', 
    leader: 'Roberto Gómez', 
    status: 'Pendiente', 
    date: '2026-04-08',
    text: '',
    keywords: [],
    suggestion: ''
  },
  { 
    id: 'SA-004', 
    area: 'Recursos Humanos', 
    leader: 'Laura Peña', 
    status: 'En Revisión', 
    date: '2026-04-07',
    text: 'Estamos actualizando los manuales de ética y conducta. Se han reportado conflictos de interés en el área de compras.',
    keywords: ['conflictos de interés'],
    suggestion: 'Riesgo de corrupción interna y soborno'
  }
];

export default function SelfAssessmentView() {
  const [expandedId, setExpandedId] = useState<string | null>('SA-001');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const highlightText = (text: string, keywords: string[]) => {
    if (!keywords.length) return text;
    let parts = [text];
    keywords.forEach(keyword => {
      const newParts: (string | React.ReactNode)[] = [];
      parts.forEach(part => {
        if (typeof part === 'string') {
          const splitPart = part.split(new RegExp(`(${keyword})`, 'gi'));
          splitPart.forEach(s => {
            if (s.toLowerCase() === keyword.toLowerCase()) {
              newParts.push(
                <span key={Math.random()} className="bg-brand-blue/20 text-brand-blue font-bold px-1 rounded border-b-2 border-brand-blue/40">
                  {s}
                </span>
              );
            } else {
              newParts.push(s);
            }
          });
        } else {
          newParts.push(part);
        }
      });
      parts = newParts as any;
    });
    return parts;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Self-Assessment Descentralizado</h2>
          <p className="text-gray-500">Bandeja de entrada de autoevaluaciones y reportes de líderes de área.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-brand-blue text-white rounded-xl text-sm font-bold hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20">
          <Send size={18} />
          Enviar Nueva Encuesta
        </button>
      </div>

      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl">
            <Send size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Encuestas Enviadas</p>
            <p className="text-2xl font-bold text-brand-dark">12</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-brand-green/10 text-brand-green rounded-xl">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Respuestas Recibidas</p>
            <p className="text-2xl font-bold text-brand-dark">8</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl">
            <Zap size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Tasa de Respuesta</p>
            <p className="text-2xl font-bold text-brand-dark">66%</p>
          </div>
        </div>
      </div>

      {/* Inbox Section */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Buscar por área o líder..." 
                className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20 w-64"
              />
            </div>
            <button className="flex items-center gap-2 px-3 py-2 text-gray-500 hover:text-brand-dark transition-colors text-sm font-medium">
              <Filter size={16} />
              Filtros
            </button>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
            <Inbox size={16} />
            Bandeja de Entrada
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {assessments.map((item) => (
            <div key={item.id} className="transition-all">
              <div 
                onClick={() => item.status === 'Completado' || item.status === 'En Revisión' ? toggleExpand(item.id) : null}
                className={`p-6 flex items-center justify-between cursor-pointer hover:bg-gray-50/80 transition-colors ${expandedId === item.id ? 'bg-brand-blue/5' : ''}`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${
                    item.status === 'Completado' ? 'bg-brand-green/10 text-brand-green' :
                    item.status === 'En Revisión' ? 'bg-brand-orange/10 text-brand-orange' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {item.area.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-dark">{item.area}</h3>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                      <User size={12} />
                      <span>{item.leader}</span>
                      <span className="mx-1">•</span>
                      <Clock size={12} />
                      <span>{item.date}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    item.status === 'Completado' ? 'bg-brand-green/10 text-brand-green' :
                    item.status === 'En Revisión' ? 'bg-brand-orange/10 text-brand-orange' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {item.status}
                  </span>
                  {item.status !== 'Pendiente' && (
                    expandedId === item.id ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />
                  )}
                </div>
              </div>

              {expandedId === item.id && (
                <div className="p-8 bg-white border-t border-gray-50 animate-in slide-in-from-top-2 duration-300">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-brand-blue uppercase tracking-widest mb-2">
                        <Sparkles size={14} />
                        Procesamiento NLP Activo
                      </div>
                      <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 relative">
                        <p className="text-gray-700 leading-relaxed italic text-lg">
                          "{highlightText(item.text, item.keywords)}"
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="bg-brand-blue/5 border-2 border-brand-blue/20 p-6 rounded-3xl space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-brand-blue text-white rounded-xl shadow-lg shadow-brand-blue/20">
                            <Zap size={20} />
                          </div>
                          <h4 className="font-bold text-brand-blue text-sm">Sugerencia de IA</h4>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">
                          <strong className="text-brand-dark">Palabras clave detectadas.</strong> Tipologías de la industria sugeridas para agregar al inventario:
                        </p>
                        <div className="p-4 bg-white rounded-2xl border border-brand-blue/10 flex items-center justify-between group cursor-pointer hover:border-brand-blue transition-colors">
                          <span className="text-xs font-bold text-brand-dark">{item.suggestion}</span>
                          <ArrowRight size={14} className="text-brand-blue group-hover:translate-x-1 transition-transform" />
                        </div>
                        <button className="w-full py-3 bg-brand-dark text-white rounded-xl text-[10px] font-bold uppercase tracking-wider hover:bg-brand-dark/90 transition-colors">
                          Vincular a Matriz
                        </button>
                      </div>

                      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Acciones de Seguimiento</h4>
                        <div className="space-y-2">
                          <button className="w-full py-2 px-4 text-left text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-between">
                            Solicitar aclaración <ArrowRight size={12} />
                          </button>
                          <button className="w-full py-2 px-4 text-left text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-between">
                            Archivar reporte <ArrowRight size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="p-4 bg-white/10 rounded-2xl">
            <AlertCircle size={32} className="text-brand-orange" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">¿Faltan respuestas críticas?</h3>
            <p className="text-sm text-gray-400">Puedes enviar recordatorios automáticos a los líderes que aún no han completado su autoevaluación.</p>
          </div>
        </div>
        <button className="px-8 py-4 bg-brand-blue text-white rounded-2xl font-bold text-sm hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20 relative z-10 whitespace-nowrap">
          Enviar Recordatorios
        </button>
      </div>
    </div>
  );
}
