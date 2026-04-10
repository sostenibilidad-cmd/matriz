import React from 'react';
import { 
  AlertTriangle, 
  Zap, 
  Search, 
  FileText, 
  ShieldAlert, 
  CheckCircle,
  Clock,
  ArrowRight,
  MessageSquare,
  User,
  MoreVertical
} from 'lucide-react';

const timeline = [
  { date: '10 Abr, 2026 - 08:30 AM', action: 'Alerta Generada por IA', user: 'Sistema ML', description: 'Detección de comportamiento atípico en transacciones internacionales.' },
  { date: '10 Abr, 2026 - 09:15 AM', action: 'Asignación de Caso', user: 'Oswaldo Moreno', description: 'Caso asignado para investigación preliminar.' },
  { date: '10 Abr, 2026 - 10:00 AM', action: 'Análisis de IA (LLM)', user: 'Gemini 3.1', description: 'Generación de resumen ejecutivo sobre el perfil del cliente y señales de alerta.' },
];

export default function AlertsView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-brand-pink/10 text-brand-pink rounded-2xl">
            <AlertTriangle size={24} />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-brand-dark">Detalle de Alerta Crítica</h2>
              <span className="px-3 py-1 bg-brand-pink/10 text-brand-pink text-[10px] font-bold uppercase tracking-widest rounded-full border border-brand-pink/20">
                Prioridad Alta
              </span>
            </div>
            <p className="text-gray-500">ID: AL-9021 • Riesgo Intra-Segmento: Posible Estructuración</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* IA Analysis Box */}
          <div className="bg-gradient-to-br from-brand-blue/5 to-white p-8 rounded-3xl border border-brand-blue/20 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Zap className="text-brand-blue/20" size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-brand-blue text-white rounded-xl shadow-lg shadow-brand-blue/30">
                  <Zap size={20} />
                </div>
                <h3 className="text-lg font-bold text-brand-blue">Análisis Generado por IA (LLM)</h3>
              </div>
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
                <p className="font-medium mb-4">
                  El cliente <strong className="text-brand-dark">Inversiones Globales S.A.S</strong> ha sido identificado como una anomalía crítica dentro de su clúster (PyMEs Sector Retail).
                </p>
                <p className="mb-4">
                  Se detectó un patrón de <strong className="text-brand-pink">"Pitufeo" o Estructuración</strong>: 14 transacciones consecutivas de $9,800,000 COP realizadas en menos de 48 horas a través de diferentes canales digitales, evitando el umbral de reporte automático de $10,000,000 COP.
                </p>
                <p>
                  Adicionalmente, el beneficiario final de estas operaciones se encuentra en una jurisdicción de alto riesgo según el último reporte de GAFI. El comportamiento no coincide con el histórico transaccional de la empresa ni con el promedio de su segmento.
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 rounded-2xl hover:border-brand-blue hover:shadow-lg transition-all group">
              <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl group-hover:bg-brand-blue group-hover:text-white transition-colors">
                <Search size={20} />
              </div>
              <span className="text-xs font-bold text-gray-600 group-hover:text-brand-blue">Investigar</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 rounded-2xl hover:border-brand-orange hover:shadow-lg transition-all group">
              <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl group-hover:bg-brand-orange group-hover:text-white transition-colors">
                <FileText size={20} />
              </div>
              <span className="text-xs font-bold text-gray-600 group-hover:text-brand-orange">Soportes</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 rounded-2xl hover:border-brand-pink hover:shadow-lg transition-all group">
              <div className="p-3 bg-brand-pink/10 text-brand-pink rounded-xl group-hover:bg-brand-pink group-hover:text-white transition-colors">
                <ShieldAlert size={20} />
              </div>
              <span className="text-xs font-bold text-gray-600 group-hover:text-brand-pink">Escalar ROS</span>
            </button>
            <button className="flex flex-col items-center justify-center gap-3 p-6 bg-white border border-gray-100 rounded-2xl hover:border-brand-green hover:shadow-lg transition-all group">
              <div className="p-3 bg-brand-green/10 text-brand-green rounded-xl group-hover:bg-brand-green group-hover:text-white transition-colors">
                <CheckCircle size={20} />
              </div>
              <span className="text-xs font-bold text-gray-600 group-hover:text-brand-green">Falso Positivo</span>
            </button>
          </div>

          {/* Timeline */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-brand-dark mb-8 flex items-center gap-2">
              <Clock size={20} className="text-gray-400" />
              Trazabilidad del Caso
            </h3>
            <div className="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-px before:bg-gray-100">
              {timeline.map((item, idx) => (
                <div key={idx} className="relative pl-12">
                  <div className="absolute left-0 top-1 w-10 h-10 bg-white border-2 border-gray-100 rounded-full flex items-center justify-center z-10">
                    <div className="w-3 h-3 bg-brand-blue rounded-full"></div>
                  </div>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-bold text-brand-dark">{item.action}</h4>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{item.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <User size={12} className="text-gray-400" />
                    <span className="text-xs text-brand-blue font-medium">{item.user}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Información del Cliente</h3>
            <div className="space-y-4">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Nombre / Razón Social</p>
                <p className="text-sm font-bold text-brand-dark">Inversiones Globales S.A.S</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">NIT</p>
                <p className="text-sm font-medium text-gray-600">900.123.456-7</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Segmento</p>
                <p className="text-sm font-medium text-gray-600">PyMEs Retail</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Antigüedad</p>
                <p className="text-sm font-medium text-gray-600">8 años, 4 meses</p>
              </div>
              <div className="pt-4 border-t border-gray-50">
                <button className="w-full flex items-center justify-center gap-2 text-brand-blue text-xs font-bold hover:underline">
                  Ver Perfil Completo <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Comentarios</h3>
            <div className="space-y-4 mb-6">
              <div className="p-3 bg-gray-50 rounded-xl">
                <p className="text-xs text-gray-600 italic">"Se requiere validación de facturas de los últimos 3 meses para justificar el incremento."</p>
                <p className="text-[10px] font-bold text-brand-blue mt-2">- O. Moreno</p>
              </div>
            </div>
            <div className="relative">
              <textarea 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-brand-blue/20 min-h-[80px]"
                placeholder="Añadir comentario..."
              ></textarea>
              <button className="absolute bottom-3 right-3 p-2 bg-brand-blue text-white rounded-lg hover:bg-brand-blue/90 transition-colors">
                <MessageSquare size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
