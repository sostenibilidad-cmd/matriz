import React, { useState, useMemo } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip 
} from 'recharts';
import { 
  ClipboardCheck, 
  Zap, 
  AlertTriangle, 
  CheckCircle2, 
  Circle, 
  HelpCircle,
  Lightbulb
} from 'lucide-react';

const questions = [
  { id: 1, text: "¿El equipo conoce los principales riesgos de la organización?" },
  { id: 2, text: "¿Existen canales anónimos para comunicar incidentes o sospechas?" },
  { id: 3, text: "¿La alta gerencia participa activamente en los comités de riesgos?" },
  { id: 4, text: "¿Se realizan capacitaciones periódicas sobre SARLAFT/PTEE?" },
  { id: 5, text: "¿El cumplimiento de normas de riesgo influye en la evaluación de desempeño?" }
];

export default function CultureView() {
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const handleAnswer = (qId: number, value: string) => {
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const score = useMemo(() => {
    const totalQuestions = questions.length;
    const answeredCount = Object.keys(answers).length;
    if (answeredCount === 0) return 0;

    let points = 0;
    Object.values(answers).forEach(val => {
      if (val === 'Si') points += 100;
      if (val === 'Parcialmente') points += 50;
    });

    return Math.round(points / totalQuestions);
  }, [answers]);

  const chartData = [
    { name: 'Score', value: score },
    { name: 'Restante', value: 100 - score }
  ];

  const COLORS = ['#00BAC3', '#f3f4f6'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Cultura y Madurez de Riesgos</h2>
          <p className="text-gray-500">Evaluación inteligente del ADN de cumplimiento organizacional.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-brand-orange/10 text-brand-orange rounded-xl border border-brand-orange/20">
          <Zap size={16} />
          <span className="text-xs font-bold uppercase tracking-wider">Análisis en Tiempo Real</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Panel: Checklist */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-brand-blue/10 text-brand-blue rounded-xl">
              <ClipboardCheck size={20} />
            </div>
            <h3 className="text-lg font-bold text-brand-dark">Checklist Inteligente</h3>
          </div>

          <div className="space-y-6">
            {questions.map((q) => (
              <div key={q.id} className="p-6 rounded-2xl border border-gray-50 bg-gray-50/30 space-y-4 hover:border-brand-blue/20 transition-all">
                <p className="text-sm font-semibold text-brand-dark leading-relaxed">{q.text}</p>
                <div className="flex flex-wrap gap-3">
                  {['Si', 'No', 'Parcialmente'].map((option) => (
                    <button
                      key={option}
                      onClick={() => handleAnswer(q.id, option)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                        answers[q.id] === option
                          ? 'bg-brand-blue text-white border-brand-blue shadow-md'
                          : 'bg-white text-gray-400 border-gray-200 hover:border-brand-blue/30 hover:text-brand-blue'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Dashboard */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
            <h3 className="text-lg font-bold text-brand-dark mb-8 w-full text-left">Score de Madurez</h3>
            
            <div className="relative w-64 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={100}
                    startAngle={90}
                    endAngle={-270}
                    paddingAngle={0}
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-5xl font-black text-brand-dark">{score}%</span>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Nivel de Madurez</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 w-full mt-8">
              <div className="p-4 bg-gray-50 rounded-2xl text-center">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Respuestas</p>
                <p className="text-xl font-bold text-brand-dark">{Object.keys(answers).length} / {questions.length}</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl text-center">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Tendencia</p>
                <p className="text-xl font-bold text-brand-blue">Estable</p>
              </div>
            </div>
          </div>

          {/* IA Diagnosis Card */}
          {score < 50 && Object.keys(answers).length > 2 && (
            <div className="bg-brand-orange/5 border-2 border-brand-orange/20 p-8 rounded-3xl space-y-4 animate-in zoom-in duration-300">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-orange text-white rounded-xl shadow-lg shadow-brand-orange/20">
                  <AlertTriangle size={20} />
                </div>
                <h4 className="font-bold text-brand-orange">Diagnóstico de IA</h4>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                <strong className="text-brand-dark">Atención:</strong> Cultura inmadura detectada (&gt;50% de respuestas negativas). 
              </p>
              <div className="p-4 bg-white/50 rounded-2xl border border-brand-orange/10 space-y-3">
                <div className="flex items-start gap-2">
                  <Lightbulb size={16} className="text-brand-orange mt-0.5 shrink-0" />
                  <p className="text-xs text-gray-600">
                    <span className="font-bold text-brand-dark">Recomendación Automática:</span> Programar talleres introductorios para el equipo operativo.
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <Zap size={16} className="text-brand-blue mt-0.5 shrink-0" />
                  <p className="text-xs text-gray-600">
                    El <span className="font-bold text-brand-dark">Apetito de Riesgo</span> del sistema se ha ajustado temporalmente a: <span className="px-2 py-0.5 bg-brand-blue text-white rounded-md font-bold">CONSERVADOR</span>.
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-brand-dark text-white p-8 rounded-3xl shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 size={20} className="text-brand-green" />
              Próximos Pasos
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-6">
              Completa el checklist para obtener un plan de fortalecimiento de cultura de riesgos personalizado por nuestra IA.
            </p>
            <button className="w-full py-3 bg-brand-blue text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-blue/90 transition-colors">
              Descargar Guía de Cultura
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
