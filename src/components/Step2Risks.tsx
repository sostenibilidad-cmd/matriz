import React from 'react';
import { ShieldAlert, TrendingUp, Globe, Cpu, Scale, Leaf, AlertCircle } from 'lucide-react';

const iconMap: Record<string, any> = {
  'Político': { icon: ShieldAlert, color: 'text-brand-pink', bg: 'bg-brand-pink/10' },
  'Económico': { icon: TrendingUp, color: 'text-brand-orange', bg: 'bg-brand-orange/10' },
  'Sociocultural': { icon: Globe, color: 'text-brand-blue', bg: 'bg-brand-blue/10' },
  'Tecnológico': { icon: Cpu, color: 'text-brand-green', bg: 'bg-brand-green/10' },
  'Legal': { icon: Scale, color: 'text-brand-dark', bg: 'bg-brand-dark/10' },
  'Ambiental': { icon: Leaf, color: 'text-green-600', bg: 'bg-green-100' },
};

export default function Step2Risks({ appData }: any) {
  const { pestle, emergingRisks, company } = appData;

  if (!pestle) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4">
        <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-2xl font-bold text-brand-dark">Análisis Pendiente</h2>
        <p className="text-gray-500 max-w-md">
          Por favor, completa el Paso 1 (Contexto Empresarial) para que la IA pueda investigar tu empresa y generar el análisis PESTLE y los riesgos emergentes.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark">Paso 2: Identificación de Riesgos</h2>
        <p className="text-gray-500">Análisis PESTLE y Horizon Scanning generado por IA para <strong className="text-brand-blue">{company.name}</strong> ({company.sector}).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pestle.map((item: any, idx: number) => {
          const style = iconMap[item.category] || iconMap['Político'];
          const Icon = style.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${style.bg} ${style.color}`}>
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-lg text-brand-dark">{item.category}</h3>
              </div>
              <ul className="space-y-3">
                {item.risks.map((risk: string, i: number) => (
                  <li key={i} className="text-sm text-gray-600 flex items-start gap-2 leading-tight">
                    <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${style.bg.replace('/10', '')}`}></span>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="bg-brand-dark text-white rounded-2xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-pink/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Globe className="text-brand-blue" />
          Horizon Scanning: Riesgos Emergentes Sugeridos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
          {emergingRisks.map((risk: any, idx: number) => (
            <div key={idx} className="bg-white/10 backdrop-blur-sm border border-white/10 p-5 rounded-xl">
              <h4 className="font-semibold text-sm mb-3">{risk.title}</h4>
              <div className="flex justify-between text-xs text-gray-300">
                <span>Impacto: <strong className="text-white">{risk.impact}</strong></span>
                <span>Probabilidad: <strong className="text-white">{risk.prob}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
