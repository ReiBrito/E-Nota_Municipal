
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Icons } from '../constants';

const data = [
  { name: 'Jan', valor: 45000, iss: 2250 },
  { name: 'Fev', valor: 52000, iss: 2600 },
  { name: 'Mar', valor: 48000, iss: 2400 },
  { name: 'Abr', valor: 61000, iss: 3050 },
  { name: 'Mai', valor: 55000, iss: 2750 },
  { name: 'Jun', valor: 67000, iss: 3350 },
];

const StatCard = ({ title, value, change, isPositive }: any) => (
  <div className="bg-white p-5 border border-slate-200 shadow-sm rounded-sm">
    <h3 className="text-slate-500 text-[10px] sm:text-xs font-bold uppercase tracking-wider">{title}</h3>
    <div className="mt-3 flex items-center justify-between gap-2">
      <span className="text-xl sm:text-2xl font-bold text-slate-800 truncate">{value}</span>
      <span className={`text-[10px] px-2 py-0.5 rounded font-bold whitespace-nowrap ${isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
        {isPositive ? '↑' : '↓'} {change}
      </span>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white p-6 border-b border-slate-200 -mt-4 sm:-mt-10 -mx-4 sm:-mx-10 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Painel de Movimentação</h1>
          <p className="text-xs sm:text-sm text-slate-500">Resumo consolidado das movimentações tributárias.</p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-4 py-2 border border-slate-300 text-[10px] sm:text-sm font-semibold bg-white hover:bg-slate-50 uppercase tracking-widest">Extrair Relatório</button>
          <button className="flex-1 md:flex-none px-4 py-2 bg-blue-700 text-white text-[10px] sm:text-sm font-bold hover:bg-blue-800 shadow-sm transition-colors uppercase tracking-widest">Emitir NFS-e</button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Volume de Serviços" value="R$ 328.000,00" change="12.5%" isPositive={true} />
        <StatCard title="ISS Estimado" value="R$ 16.400,00" change="8.2%" isPositive={true} />
        <StatCard title="Notas Processadas" value="142" change="3.1%" isPositive={false} />
        <StatCard title="Ticket Médio" value="R$ 2.309,00" change="4.5%" isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 shadow-sm rounded-sm p-4 sm:p-6">
          <div className="border-b border-slate-100 mb-6 pb-4 flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Faturamento vs Meta</h3>
            <span className="text-[9px] font-bold text-blue-700 uppercase">Semestre 2024.1</span>
          </div>
          <div className="h-52 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{fill: '#94a3b8', fontSize: 10}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#94a3b8', fontSize: 10}} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="valor" stroke="#1d4ed8" fill="#dbeafe" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200 shadow-sm rounded-sm p-4 sm:p-6">
          <div className="border-b border-slate-100 mb-6 pb-4 flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Arrecadação ISSQN</h3>
             <span className="text-[9px] font-bold text-slate-400 uppercase">Valores em R$</span>
          </div>
          <div className="h-52 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{fill: '#94a3b8', fontSize: 10}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill: '#94a3b8', fontSize: 10}} axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="iss" fill="#1e3a8a" radius={[2, 2, 0, 0]} barSize={35} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="bg-white border border-slate-200 shadow-sm rounded-sm overflow-hidden">
        <div className="bg-slate-50 px-4 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Documentos Recentemente Emitidos</h3>
            <button className="text-[9px] font-bold text-blue-700 hover:underline uppercase tracking-widest">Histórico Completo</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">
              <thead className="bg-white border-b border-slate-200">
                  <tr>
                      <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase">Nº NFS-e</th>
                      <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase">Razão Social / Tomador</th>
                      <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase">Data/Hora</th>
                      <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase text-right">Valor (R$)</th>
                      <th className="px-6 py-3 text-[10px] font-bold text-slate-500 uppercase text-center">Situação</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                  {[1, 2, 3, 4, 5].map((i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors odd:bg-white even:bg-slate-50/50">
                          <td className="px-6 py-4 font-mono text-xs font-bold text-slate-700">2024/{142 - i}</td>
                          <td className="px-6 py-4">
                              <div className="flex flex-col">
                                  <span className="text-sm font-semibold text-slate-800">Prestadora de Serviços Gerais ABC</span>
                                  <span className="text-[10px] text-slate-500">CNPJ: 00.123.456/0001-99</span>
                              </div>
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-600">24/05/2024</td>
                          <td className="px-6 py-4 font-bold text-sm text-slate-900 text-right">{(2500 * i).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                          <td className="px-6 py-4 text-center">
                              <span className="px-2 py-1 bg-green-50 text-green-700 border border-green-200 rounded-sm text-[9px] font-bold uppercase whitespace-nowrap">Autorizada</span>
                          </td>
                      </tr>
                  ))}
              </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
