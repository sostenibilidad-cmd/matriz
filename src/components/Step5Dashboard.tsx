import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Bell, TrendingUp, Activity, AlertOctagon } from 'lucide-react';

const kriData = [
  { month: 'Ene', value: 12, threshold: 20 },
  { month: 'Feb', value: 15, threshold: 20 },
  { month: 'Mar', value: 18, threshold: 20 },
  { month: 'Abr', value: 14, threshold: 20 },
  { month: 'May', value: 22, threshold: 20 }, // Breach
  { month: 'Jun', value: 19, threshold: 20 },
];

export default function Step5Dashboard() {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Paso 5: Monitoreo Continuo</h2>
          <p className="text-gray-500">Dashboards en tiempo real y alertas tempranas (KRIs).</p>
        </div>
        <div className="flex items-center gap-2 text-sm bg-white px-4 py-2 rounded-full shadow-sm border border-gray-100">
          <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse"></span>
          Sistema Activo
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-brand-pink/10 text-brand-pink rounded-xl flex items-center justify-center">
              <AlertOctagon size={20} />
            </div>
            <span className="text-xs font-bold text-brand-pink bg-brand-pink/10 px-2 py-1 rounded-full">+2 hoy</span>
          </div>
          <p className="text-sm text-gray-500 font-medium">Alertas Críticas</p>
          <p className="text-3xl font-bold text-brand-dark">7</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center">
              <Activity size={20} />
            </div>
          </div>
          <p className="text-sm text-gray-500 font-medium">Eventos Materializados</p>
          <p className="text-3xl font-bold text-brand-dark">12</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 bg-brand-green/10 text-brand-green rounded-xl flex items-center justify-center">
              <TrendingUp size={20} />
            </div>
            <span className="text-xs font-bold text-brand-green bg-brand-green/10 px-2 py-1 rounded-full">Estable</span>
          </div>
          <p className="text-sm text-gray-500 font-medium">Efectividad de Controles</p>
          <p className="text-3xl font-bold text-brand-dark">89%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-brand-dark mb-6">Evolución de KRI: Transacciones Atípicas</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kriData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="value" stroke="#00BAC3" strokeWidth={3} dot={{ r: 4, fill: '#00BAC3' }} name="Valor Actual" />
                <Line type="step" dataKey="threshold" stroke="#E81F76" strokeWidth={2} strokeDasharray="5 5" dot={false} name="Apetito de Riesgo (Límite)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <h3 className="text-lg font-bold text-brand-dark mb-4 flex items-center gap-2">
            <Bell size={20} className="text-brand-orange" />
            Alertas Tempranas
          </h3>
          <div className="flex-1 overflow-y-auto space-y-4">
            <div className="p-4 rounded-xl border border-brand-pink/20 bg-brand-pink/5">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-brand-pink uppercase tracking-wider">Crítica</span>
                <span className="text-xs text-gray-500">Hace 10 min</span>
              </div>
              <p className="text-sm font-medium text-brand-dark">KRI Excedido: Transacciones Atípicas</p>
              <p className="text-xs text-gray-600 mt-1">El volumen de operaciones en jurisdicción de alto riesgo superó el umbral del 20%.</p>
            </div>
            <div className="p-4 rounded-xl border border-brand-orange/20 bg-brand-orange/5">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-brand-orange uppercase tracking-wider">Advertencia</span>
                <span className="text-xs text-gray-500">Hace 2 horas</span>
              </div>
              <p className="text-sm font-medium text-brand-dark">Cambio Normativo Detectado</p>
              <p className="text-xs text-gray-600 mt-1">Nueva regulación ambiental publicada. Posible impacto en operaciones logísticas.</p>
            </div>
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50">
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Info</span>
                <span className="text-xs text-gray-500">Ayer</span>
              </div>
              <p className="text-sm font-medium text-brand-dark">Control Ejecutado</p>
              <p className="text-xs text-gray-600 mt-1">Auditoría trimestral completada satisfactoriamente.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
