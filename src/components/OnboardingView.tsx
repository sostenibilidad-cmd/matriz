import React, { useState } from 'react';
import { 
  Building2, 
  DollarSign, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

interface OnboardingProps {
  onComplete: (data: any) => void;
}

export default function OnboardingView({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    sector: '',
    budget: '',
    assets: ''
  });

  const sectors = [
    'Financiero',
    'Fintech',
    'Inmobiliario',
    'Notarial',
    'Casinos (APNFD)',
    'Sector Real'
  ];

  const handleNext = () => {
    if (step < 2) setStep(step + 1);
    else onComplete(formData);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-brand-light flex items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl shadow-brand-dark/5 overflow-hidden border border-gray-100">
        {/* Progress Header */}
        <div className="bg-brand-dark p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex flex-wrap w-8 h-8 relative">
                <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-brand-green"></div>
                <div className="absolute top-0 right-0 w-3 h-3 rounded-full bg-brand-blue"></div>
                <div className="absolute bottom-0 left-0 w-3 h-3 rounded-full bg-brand-pink"></div>
                <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-brand-orange"></div>
              </div>
              <h1 className="font-bold text-xl tracking-tight">RiskTech 360 Colombia</h1>
            </div>
            
            <h2 className="text-2xl font-bold mb-2">Onboarding Sectorial y Contexto</h2>
            <p className="text-gray-400 text-sm">Configura tu entorno de gestión de riesgos en segundos.</p>
            
            <div className="flex items-center gap-4 mt-8">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-blue transition-all duration-500" 
                  style={{ width: `${(step / 2) * 100}%` }}
                ></div>
              </div>
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">Paso {step} de 2</span>
            </div>
          </div>
        </div>

        <div className="p-10">
          {step === 1 ? (
            <div className="space-y-8 animate-in slide-in-from-right duration-300">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-2xl">
                  <Building2 size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-dark">Configuración de Industria</h3>
                  <p className="text-sm text-gray-500">Selecciona el sector económico de tu organización.</p>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest">Sector Económico</label>
                <div className="relative">
                  <select 
                    value={formData.sector}
                    onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-6 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-blue/20 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Selecciona un sector...</option>
                    {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <ChevronRight size={18} className="rotate-90" />
                  </div>
                </div>

                {formData.sector && (
                  <div className="flex items-center gap-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="px-3 py-1 bg-brand-green/10 text-brand-green text-[10px] font-bold uppercase tracking-widest rounded-full border border-brand-green/20 flex items-center gap-1.5">
                      <ShieldCheck size={12} />
                      Tipologías GAFI/GAFILAT activadas para este sector
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-8 animate-in slide-in-from-right duration-300">
              <div className="flex items-center gap-4 mb-2">
                <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-2xl">
                  <DollarSign size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-dark">Parametrización Financiera Inteligente</h3>
                  <p className="text-sm text-gray-500">Define tus umbrales financieros para la calibración de impacto.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Presupuesto Operativo Anual (COP)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                    <input 
                      type="number" 
                      placeholder="0"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-8 pr-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest">Valor de Activos (COP)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">$</span>
                    <input 
                      type="number" 
                      placeholder="0"
                      value={formData.assets}
                      onChange={(e) => setFormData({ ...formData, assets: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-8 pr-6 py-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                    />
                  </div>
                </div>
              </div>

              {formData.budget && formData.assets && (
                <div className="bg-brand-blue/5 border border-brand-blue/20 p-6 rounded-3xl flex gap-4 animate-in zoom-in duration-300">
                  <div className="p-2 bg-brand-blue text-white rounded-xl h-fit shadow-lg shadow-brand-blue/20">
                    <Zap size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-brand-blue mb-1">Calibración Automática</h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Basado en tus activos, la IA ha definido que un <strong className="text-brand-dark">Impacto Catastrófico (Nivel 5)</strong> equivale a pérdidas superiores al 5% de tu presupuesto. Escalas configuradas exitosamente.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-12 flex gap-4">
            {step > 1 && (
              <button 
                onClick={handleBack}
                className="flex-1 py-4 bg-white border border-gray-200 text-gray-600 rounded-2xl text-sm font-bold hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
              >
                <ChevronLeft size={18} />
                Atrás
              </button>
            )}
            <button 
              onClick={handleNext}
              disabled={step === 1 ? !formData.sector : (!formData.budget || !formData.assets)}
              className="flex-[2] py-4 bg-brand-blue text-white rounded-2xl text-sm font-bold hover:bg-brand-blue/90 transition-all shadow-lg shadow-brand-blue/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {step === 2 ? 'Finalizar Configuración' : 'Continuar'}
              {step === 2 ? <CheckCircle2 size={18} /> : <ArrowRight size={18} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
