import React from 'react';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  Cpu, 
  Database, 
  AlertCircle, 
  CheckCircle2,
  Info,
  ExternalLink,
  Zap
} from 'lucide-react';

const scatterData = [
  // Cluster 1: PyMEs Retail (Riesgo Medio) - Orange
  ...Array.from({ length: 30 }, () => ({ x: Math.random() * 40 + 20, y: Math.random() * 40 + 20, z: Math.random() * 100, cluster: 1 })),
  // Cluster 2: Personas Naturales VIP (Riesgo Bajo) - Green
  ...Array.from({ length: 40 }, () => ({ x: Math.random() * 30 + 60, y: Math.random() * 30 + 10, cluster: 2 })),
  // Cluster 3: Corporativos Multinacionales (Riesgo Bajo) - Blue
  ...Array.from({ length: 20 }, () => ({ x: Math.random() * 30 + 10, y: Math.random() * 30 + 60, cluster: 3 })),
  // Cluster 4: Sector Construcción (Riesgo Alto) - Pink
  ...Array.from({ length: 15 }, () => ({ x: Math.random() * 20 + 70, y: Math.random() * 20 + 70, cluster: 4 })),
  // Outliers - Red
  { x: 95, y: 95, cluster: 0, label: 'Anomalía Crítica' },
  { x: 5, y: 90, cluster: 0, label: 'Comportamiento Atípico' },
];

const segments = [
  { id: 1, name: 'PyMEs Retail', risk: 'Medio', color: 'bg-brand-orange', count: 1240, description: 'Empresas pequeñas con alto volumen de efectivo.' },
  { id: 2, name: 'Personas Naturales VIP', risk: 'Bajo', color: 'bg-brand-green', count: 850, description: 'Clientes con ingresos altos y estables.' },
  { id: 3, name: 'Corporativos', risk: 'Bajo', color: 'bg-brand-blue', count: 320, description: 'Grandes empresas con auditoría externa.' },
  { id: 4, name: 'Sector Construcción', risk: 'Alto', color: 'bg-brand-pink', count: 180, description: 'Transacciones de alto valor y baja frecuencia.' },
];

export default function SegmentationView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Monitor de Segmentación</h2>
          <p className="text-gray-500">Análisis avanzado de clústeres y detección de anomalías con Machine Learning.</p>
        </div>
        <div className="flex items-center gap-3 bg-brand-blue/5 border border-brand-blue/10 px-4 py-2 rounded-xl">
          <Zap size={18} className="text-brand-blue" />
          <div className="text-xs">
            <p className="font-bold text-brand-blue uppercase tracking-wider">Modelo Activo</p>
            <p className="text-gray-600 font-medium">K-Prototypes / Isolation Forest v2.4</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Scatter Plot */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-brand-dark">Visualización de Clústeres</h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-brand-pink"></span> Outliers
              </div>
              <button className="text-brand-blue text-xs font-bold flex items-center gap-1 hover:underline">
                <ExternalLink size={14} />
                Explorar Datos
              </button>
            </div>
          </div>
          
          <div className="h-[450px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Volumen Transaccional" 
                  unit="%" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Frecuencia" 
                  unit="%" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                />
                <ZAxis type="number" range={[100, 400]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Scatter name="Clientes" data={scatterData}>
                  {scatterData.map((entry, index) => {
                    let color = '';
                    if (entry.cluster === 0) color = '#E81F76'; // Outlier
                    else if (entry.cluster === 1) color = '#FF9E18';
                    else if (entry.cluster === 2) color = '#00AE8D';
                    else if (entry.cluster === 3) color = '#00BAC3';
                    else color = '#3D4543';
                    
                    return <Cell key={`cell-${index}`} fill={color} fillOpacity={entry.cluster === 0 ? 1 : 0.6} stroke={entry.cluster === 0 ? '#fff' : 'none'} strokeWidth={2} />;
                  })}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 flex justify-center gap-8 border-t border-gray-50 pt-6">
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <span className="w-3 h-3 rounded-full bg-brand-green"></span> Bajo Riesgo
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <span className="w-3 h-3 rounded-full bg-brand-orange"></span> Riesgo Medio
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <span className="w-3 h-3 rounded-full bg-brand-pink"></span> Alto Riesgo / Anomalía
            </div>
          </div>
        </div>

        {/* Segment Cards */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-bold text-brand-dark mb-6">Segmentos Identificados</h3>
            <div className="space-y-4">
              {segments.map((segment) => (
                <div key={segment.id} className="p-4 rounded-xl border border-gray-100 hover:border-brand-blue/30 transition-all group cursor-pointer">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-brand-dark group-hover:text-brand-blue transition-colors">{segment.name}</h4>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      segment.risk === 'Bajo' ? 'bg-brand-green/10 text-brand-green' :
                      segment.risk === 'Medio' ? 'bg-brand-orange/10 text-brand-orange' :
                      'bg-brand-pink/10 text-brand-pink'
                    }`}>
                      {segment.risk}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed mb-3">{segment.description}</p>
                  <div className="flex items-center justify-between text-[10px] font-bold text-gray-400">
                    <span>{segment.count} Clientes</span>
                    <span className="flex items-center gap-1 text-brand-blue">
                      Ver Detalles <CheckCircle2 size={12} />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-brand-pink/5 border border-brand-pink/10 p-6 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-brand-pink/10 text-brand-pink rounded-lg">
                <AlertCircle size={20} />
              </div>
              <h3 className="font-bold text-brand-pink">Detección de Anomalías</h3>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mb-4">
              Se han detectado <strong className="text-brand-pink">8 nuevos outliers</strong> que no encajan en ningún clúster definido. Estos casos requieren revisión inmediata por el oficial de cumplimiento.
            </p>
            <button className="w-full py-3 bg-brand-pink text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-brand-pink/90 transition-colors shadow-lg shadow-brand-pink/20">
              Analizar Anomalías
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
