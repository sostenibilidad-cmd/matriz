import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  AlertTriangle, 
  Database, 
  Activity, 
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal
} from 'lucide-react';

const kpiData = [
  { title: 'Riesgos Críticos Activos', value: '14', change: '+2', type: 'danger', icon: AlertTriangle },
  { title: 'Nivel de Calidad de Datos', value: '94.2%', change: '+0.5%', type: 'success', icon: Database },
  { title: 'Alertas Intra-Segmento', value: '128', change: '-12', type: 'warning', icon: Activity },
  { title: 'Controles Efectivos', value: '89%', change: '+2.1%', type: 'info', icon: ShieldCheck },
];

const chartData = [
  { name: 'Oct', alerts: 45 },
  { name: 'Nov', alerts: 52 },
  { name: 'Dic', alerts: 48 },
  { name: 'Ene', alerts: 70 },
  { name: 'Feb', alerts: 61 },
  { name: 'Mar', alerts: 85 },
];

const recentAlerts = [
  { id: 'AL-9021', client: 'Inversiones Globales S.A.S', type: 'Intra-Segmento', risk: 'Crítico', status: 'En Investigación' },
  { id: 'AL-9020', client: 'Juan Carlos Pérez', type: 'Inter-Segmento', risk: 'Alto', status: 'Pendiente' },
  { id: 'AL-9019', client: 'Tecnología Avanzada Ltda', type: 'Intra-Segmento', risk: 'Medio', status: 'Cerrado' },
  { id: 'AL-9018', client: 'María Fernanda Gómez', type: 'Intra-Segmento', risk: 'Crítico', status: 'Escalado ROS' },
  { id: 'AL-9017', client: 'Constructora del Norte', type: 'Inter-Segmento', risk: 'Bajo', status: 'Cerrado' },
];

export default function DashboardView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Dashboard Gerencial</h2>
          <p className="text-gray-500">Vista general del cumplimiento y gestión de riesgos en tiempo real.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            Descargar Reporte
          </button>
          <button className="px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
            Nueva Evaluación
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${
                  kpi.type === 'danger' ? 'bg-brand-pink/10 text-brand-pink' :
                  kpi.type === 'success' ? 'bg-brand-green/10 text-brand-green' :
                  kpi.type === 'warning' ? 'bg-brand-orange/10 text-brand-orange' :
                  'bg-brand-blue/10 text-brand-blue'
                }`}>
                  <Icon size={24} />
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${
                  kpi.change.startsWith('+') && kpi.type !== 'danger' ? 'text-brand-green' : 
                  kpi.change.startsWith('-') && kpi.type === 'danger' ? 'text-brand-green' : 'text-brand-pink'
                }`}>
                  {kpi.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {kpi.change}
                </div>
              </div>
              <p className="text-sm font-medium text-gray-500 mb-1">{kpi.title}</p>
              <p className="text-2xl font-bold text-brand-dark">{kpi.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Alerts Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-bold text-brand-dark">Evolución de Alertas de IA</h3>
            <select className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-600 focus:outline-none">
              <Status value="6m">Últimos 6 meses</Status>
              <Status value="1y">Último año</Status>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00BAC3" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#00BAC3" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9CA3AF' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="alerts" 
                  stroke="#00BAC3" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorAlerts)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Distribution / Summary */}
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-lg font-bold text-brand-dark mb-6">Distribución por Riesgo</h3>
          <div className="space-y-6">
            {[
              { label: 'Crítico', value: 14, color: 'bg-brand-pink' },
              { label: 'Alto', value: 32, color: 'bg-brand-orange' },
              { label: 'Medio', value: 45, color: 'bg-brand-blue' },
              { label: 'Bajo', value: 108, color: 'bg-brand-green' },
            ].map((item, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-gray-600">{item.label}</span>
                  <span className="font-bold text-brand-dark">{item.value}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${item.color} rounded-full`} 
                    style={{ width: `${(item.value / 200) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-brand-blue/5 rounded-xl border border-brand-blue/10">
            <p className="text-xs text-brand-blue font-bold uppercase tracking-wider mb-1">Nota de IA</p>
            <p className="text-xs text-gray-600 leading-relaxed">
              Se detectó un incremento del 15% en alertas de tipo "Intra-Segmento" en el sector Retail durante el último mes.
            </p>
          </div>
        </div>
      </div>

      {/* Recent Alerts Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-bold text-brand-dark">Últimas Alertas de IA</h3>
          <button className="text-brand-blue text-sm font-bold hover:underline">Ver todas</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-6 py-4">ID Alerta</th>
                <th className="px-6 py-4">Cliente / Tercero</th>
                <th className="px-6 py-4">Tipo de Señal</th>
                <th className="px-6 py-4">Nivel de Riesgo</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentAlerts.map((alert, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-mono text-gray-500">{alert.id}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-brand-dark">{alert.client}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{alert.type}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      alert.risk === 'Crítico' ? 'bg-brand-pink/10 text-brand-pink' :
                      alert.risk === 'Alto' ? 'bg-brand-orange/10 text-brand-orange' :
                      alert.risk === 'Medio' ? 'bg-brand-blue/10 text-brand-blue' :
                      'bg-brand-green/10 text-brand-green'
                    }`}>
                      {alert.risk}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{alert.status}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-brand-blue transition-colors">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Status({ children, value }: { children: React.ReactNode, value: string }) {
  return <option value={value}>{children}</option>;
}
