import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Filter, 
  MoreVertical, 
  Download,
  UserCheck,
  UserX,
  AlertCircle
} from 'lucide-react';

const initialClients = [
  { id: 'C-1001', name: 'Inversiones Globales S.A.S', nit: '900.123.456-7', sector: 'Retail', riskLevel: 'Alto', status: 'Activo', lastReview: '2026-03-15' },
  { id: 'C-1002', name: 'Juan Carlos Pérez', nit: '1.020.345.678', sector: 'Persona Natural', riskLevel: 'Bajo', status: 'Activo', lastReview: '2026-04-01' },
  { id: 'C-1003', name: 'Tecnología Avanzada Ltda', nit: '860.987.654-3', sector: 'Tecnología', riskLevel: 'Medio', status: 'En Revisión', lastReview: '2026-02-20' },
  { id: 'C-1004', name: 'Constructora del Norte', nit: '901.555.444-2', sector: 'Construcción', riskLevel: 'Crítico', status: 'Bloqueado', lastReview: '2026-04-09' },
  { id: 'C-1005', name: 'María Fernanda Gómez', nit: '52.345.678', sector: 'Persona Natural', riskLevel: 'Bajo', status: 'Activo', lastReview: '2026-01-10' },
  { id: 'C-1006', name: 'Logística Express S.A.', nit: '800.111.222-9', sector: 'Transporte', riskLevel: 'Medio', status: 'Activo', lastReview: '2026-03-28' },
];

export default function ClientsView() {
  const [clients, setClients] = useState(initialClients);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.nit.includes(searchTerm)
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-brand-dark">Gestión de Clientes y Terceros</h2>
          <p className="text-gray-500">Administración de perfiles, debida diligencia y vinculación.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
            <Download size={16} />
            Exportar
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg text-sm font-medium hover:bg-brand-blue/90 transition-colors shadow-lg shadow-brand-blue/20">
            <Plus size={16} />
            Vincular Cliente
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Clientes</p>
            <p className="text-2xl font-bold text-brand-dark">{clients.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-brand-green/10 text-brand-green rounded-xl">
            <UserCheck size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Debida Diligencia OK</p>
            <p className="text-2xl font-bold text-brand-dark">1,240</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-brand-pink/10 text-brand-pink rounded-xl">
            <UserX size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Bloqueados / Listas</p>
            <p className="text-2xl font-bold text-brand-dark">12</p>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar por nombre o NIT..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
              <Filter size={16} />
              Filtros
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Nombre / Razón Social</th>
                <th className="px-6 py-4">NIT / Documento</th>
                <th className="px-6 py-4">Sector</th>
                <th className="px-6 py-4">Riesgo</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Última Revisión</th>
                <th className="px-6 py-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-mono text-gray-500">{client.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue text-[10px] font-bold">
                        {client.name.substring(0, 2).toUpperCase()}
                      </div>
                      <span className="text-sm font-semibold text-brand-dark">{client.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{client.nit}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{client.sector}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      client.riskLevel === 'Crítico' ? 'bg-brand-pink/10 text-brand-pink' :
                      client.riskLevel === 'Alto' ? 'bg-brand-orange/10 text-brand-orange' :
                      client.riskLevel === 'Medio' ? 'bg-brand-blue/10 text-brand-blue' :
                      'bg-brand-green/10 text-brand-green'
                    }`}>
                      {client.riskLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        client.status === 'Activo' ? 'bg-brand-green' :
                        client.status === 'En Revisión' ? 'bg-brand-orange' :
                        'bg-brand-pink'
                      }`}></span>
                      <span className="text-sm text-gray-600">{client.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{client.lastReview}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-gray-400 hover:text-brand-blue transition-colors">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredClients.length === 0 && (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle size={32} className="text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium">No se encontraron clientes con esos criterios.</p>
          </div>
        )}

        <div className="p-6 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
          <p>Mostrando {filteredClients.length} de {clients.length} clientes</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Anterior</button>
            <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  );
}
