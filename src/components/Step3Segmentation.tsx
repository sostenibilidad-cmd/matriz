import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ZAxis } from 'recharts';
import { Database, AlertCircle, CheckCircle2 } from 'lucide-react';

// Generate mock data for transactional clusters and outliers
const generateData = () => {
  const data = [];
  // Cluster 1 (Riesgo Bajo: Montos bajos, baja frecuencia de alertas)
  for (let i = 0; i < 40; i++) data.push({ monto: Math.random() * 500 + 50, alertas: Math.random() * 2, type: 'cluster1' });
  // Cluster 2 (Riesgo Medio: Montos medios, frecuencia media)
  for (let i = 0; i < 30; i++) data.push({ monto: Math.random() * 2000 + 1000, alertas: Math.random() * 5 + 2, type: 'cluster2' });
  // Cluster 3 (Riesgo Alto: Montos altos, frecuencia alta)
  for (let i = 0; i < 20; i++) data.push({ monto: Math.random() * 5000 + 3000, alertas: Math.random() * 10 + 5, type: 'cluster3' });
  // Outliers (Atípicos: Montos extremos o comportamiento muy inusual)
  for (let i = 0; i < 8; i++) data.push({ monto: Math.random() * 15000 + 8000, alertas: Math.random() * 20 + 10, type: 'outlier' });
  return data;
};

const data = generateData();

const getColor = (type: string) => {
  switch(type) {
    case 'cluster1': return '#00AE8D'; // Green
    case 'cluster2': return '#FF9E18'; // Orange
    case 'cluster3': return '#E81F76'; // Pink
    case 'outlier': return '#3D4543';  // Dark
    default: return '#000';
  }
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-white p-3 border border-gray-100 shadow-lg rounded-xl text-sm">
        <p className="font-bold text-brand-dark mb-1">
          {data.type === 'outlier' ? 'Transacción Atípica (Outlier)' : 'Transacción Normal'}
        </p>
        <p className="text-gray-600">Monto Promedio: <span className="font-medium text-brand-dark">${Math.round(data.monto).toLocaleString()} USD</span></p>
        <p className="text-gray-600">Frecuencia Alertas: <span className="font-medium text-brand-dark">{Math.round(data.alertas)}/mes</span></p>
      </div>
    );
  }
  return null;
};

export default function Step3Segmentation() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-brand-dark">Paso 3: Segmentación Transaccional Granular</h2>
        <p className="text-gray-500">Análisis de montos transaccionales vs. frecuencia de operaciones inusuales. Aislamiento de Outliers.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
            <CheckCircle2 size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Calidad de Datos</p>
            <p className="text-2xl font-bold text-brand-dark">98.5%</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-blue/10 text-brand-blue rounded-full flex items-center justify-center">
            <Database size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Transacciones Analizadas</p>
            <p className="text-2xl font-bold text-brand-dark">2,450,120</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-brand-pink/10 text-brand-pink rounded-full flex items-center justify-center">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Outliers Aislados</p>
            <p className="text-2xl font-bold text-brand-dark">8</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-brand-dark mb-6">Visualización de Clusters Transaccionales (K-Means)</h3>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis type="number" dataKey="monto" name="Monto (USD)" tickFormatter={(val) => `$${val/1000}k`} />
              <YAxis type="number" dataKey="alertas" name="Frecuencia Alertas" />
              <ZAxis range={[60, 100]} />
              <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Segmentos" data={data}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColor(entry.type)} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-6 flex-wrap">
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 rounded-full bg-brand-green"></span> Perfil Transaccional Bajo</div>
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 rounded-full bg-brand-orange"></span> Perfil Transaccional Medio</div>
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 rounded-full bg-brand-pink"></span> Perfil Transaccional Alto</div>
          <div className="flex items-center gap-2 text-sm"><span className="w-3 h-3 rounded-full bg-brand-dark"></span> Outliers (Fraude/Atípicos)</div>
        </div>
      </div>
    </div>
  );
}
