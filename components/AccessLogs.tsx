
import React from 'react';
import { AccessLog } from '../types';
import { Icons } from '../constants';

const mockLogs: AccessLog[] = [
  { id: '1', userId: '1', userName: 'Carlos Eduardo', event: 'LOGIN_SUCCESS', timestamp: '2024-05-24T10:30:00Z', ip: '187.54.12.8', device: 'Chrome / Windows' },
  { id: '2', userId: '10', userName: 'Maria Silva', event: 'CERTIFICATE_AUTH', timestamp: '2024-05-24T10:15:00Z', ip: '177.32.9.44', device: 'Firefox / macOS' },
  { id: '3', userId: '5', userName: 'José Oliveira', event: 'LOGIN_FAILURE', timestamp: '2024-05-24T09:45:00Z', ip: '45.180.22.10', device: 'Safari / iPhone' },
  { id: '4', userId: '2', userName: 'Tech Solutions', event: 'LOGIN_SUCCESS', timestamp: '2024-05-24T09:30:00Z', ip: '200.150.1.2', device: 'Postman Runtime' },
  { id: '5', userId: '1', userName: 'Carlos Eduardo', event: 'PASSWORD_CHANGE', timestamp: '2024-05-23T16:00:00Z', ip: '187.54.12.8', device: 'Edge / Windows' },
];

const AccessLogs: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Logs de Acesso</h1>
          <p className="text-slate-500 mt-1">Auditoria detalhada de interações e autenticações no sistema.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 shadow-sm transition-all">
          <Icons.Search />
          Filtrar Auditoria
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-[11px] font-bold uppercase tracking-widest border-b border-slate-100">
            <tr>
              <th className="px-8 py-5">Usuário / ID</th>
              <th className="px-8 py-5">Evento</th>
              <th className="px-8 py-5">Data e Hora</th>
              <th className="px-8 py-5">IP de Origem</th>
              <th className="px-8 py-5">Dispositivo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900">{log.userName}</span>
                    <span className="text-xs text-slate-400 font-mono">UID: {log.userId}</span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    log.event === 'LOGIN_SUCCESS' || log.event === 'CERTIFICATE_AUTH' ? 'bg-emerald-100 text-emerald-700' :
                    log.event === 'LOGIN_FAILURE' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {log.event.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-8 py-5 text-sm text-slate-600">
                  {new Date(log.timestamp).toLocaleString('pt-BR')}
                </td>
                <td className="px-8 py-5 text-sm font-mono text-slate-500">
                  {log.ip}
                </td>
                <td className="px-8 py-5 text-sm text-slate-500">
                  {log.device}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-50 border border-blue-100 rounded-3xl">
           <div className="flex items-center gap-3 text-blue-600 mb-3">
              <Icons.Key />
              <h4 className="font-bold text-blue-900 uppercase text-xs tracking-widest">Segurança de Senhas</h4>
           </div>
           <p className="text-sm text-blue-800 leading-relaxed">Senhas são armazenadas utilizando hash <strong>Argon2id</strong> com salt individual por usuário.</p>
        </div>
        <div className="p-6 bg-slate-900 text-white rounded-3xl shadow-xl">
           <div className="flex items-center gap-3 text-blue-400 mb-3">
              <Icons.Shield />
              <h4 className="font-bold uppercase text-xs tracking-widest">Acesso Restrito</h4>
           </div>
           <p className="text-sm text-slate-300 leading-relaxed">Tentativas de força bruta resultam em bloqueio automático do IP por 30 minutos.</p>
        </div>
        <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl">
           <div className="flex items-center gap-3 text-emerald-600 mb-3">
              <Icons.Fingerprint />
              <h4 className="font-bold text-emerald-900 uppercase text-xs tracking-widest">Token JWT</h4>
           </div>
           <p className="text-sm text-emerald-800 leading-relaxed">Sessões utilizam tokens assinados com <strong>RS256</strong> e expiração curta (15 min).</p>
        </div>
      </div>
    </div>
  );
};

export default AccessLogs;
