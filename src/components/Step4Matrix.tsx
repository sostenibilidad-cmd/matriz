import React from 'react';
import { ShieldCheck, FileText, AlertTriangle } from 'lucide-react';

export default function Step4Matrix() {
  // 5x5 Matrix generation
  const matrix = [];
  for (let impact = 5; impact >= 1; impact--) {
    for (let prob = 1; prob <= 5; prob++) {
      const score = impact * prob;
      let color = 'bg-green-100 text-green-800';
      if (score >= 8 && score <= 14) color = 'bg-yellow-100 text-yellow-800';
      if (score >= 15 && score <= 19) color = 'bg-orange-100 text-orange-800';
      if (score >= 20) color = 'bg-red-100 text-red-800';
      
      matrix.push({ impact, prob, score, color });
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark">Paso 4: Matriz de Riesgos y Controles</h2>
        <p className="text-gray-500">Mapa de calor dinámico y sugerencia de controles ISO 37001.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Heatmap */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-brand-dark mb-6">Mapa de Calor (Riesgo Inherente)</h3>
          <div className="relative pl-8 pb-8">
            <div className="absolute left-0 top-0 bottom-8 w-8 flex items-center justify-center">
              <span className="transform -rotate-90 text-sm font-medium text-gray-500 whitespace-nowrap">Impacto</span>
            </div>
            <div className="grid grid-cols-5 gap-2 h-64">
              {matrix.map((cell, idx) => (
                <div 
                  key={idx} 
                  className={`rounded-lg flex items-center justify-center font-bold text-sm transition-transform hover:scale-105 cursor-pointer ${cell.color} ${cell.score === 20 ? 'ring-4 ring-brand-pink ring-opacity-50' : ''}`}
                  title={`Impacto: ${cell.impact}, Probabilidad: ${cell.prob}`}
                >
                  {cell.score}
                </div>
              ))}
            </div>
            <div className="absolute bottom-0 left-8 right-0 h-8 flex items-center justify-center">
              <span className="text-sm font-medium text-gray-500">Probabilidad</span>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div className="bg-brand-dark text-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
              <AlertTriangle className="text-brand-orange" />
              Riesgo Seleccionado: Soborno en Contratación
            </h3>
            <p className="text-sm text-gray-300">Nivel de Riesgo: Extremo (20). Se requiere mitigación inmediata.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-brand-dark mb-4">Controles Sugeridos (ISO 37001)</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-brand-blue/10 p-1.5 rounded-lg text-brand-blue">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-brand-dark">Controles Financieros</h4>
                  <p className="text-xs text-gray-500 mt-1">Implementar doble firma para pagos superiores a $10,000 USD y auditoría trimestral de gastos de representación.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-brand-green/10 p-1.5 rounded-lg text-brand-green">
                  <FileText size={18} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-brand-dark">Debida Diligencia (Due Diligence)</h4>
                  <p className="text-xs text-gray-500 mt-1">Cuestionario automatizado nivel 3 para proveedores gubernamentales. Verificación en listas restrictivas.</p>
                </div>
              </li>
            </ul>
            <button className="mt-6 w-full py-3 bg-brand-blue text-white rounded-xl text-sm font-medium hover:bg-brand-blue/90 transition-colors cursor-pointer">
              Aplicar Controles y Recalcular Riesgo Residual
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
