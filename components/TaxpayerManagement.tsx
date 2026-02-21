
import React, { useState } from 'react';
import { Taxpayer, TaxRegime, CnaeActivity, TaxpayerStatus } from '../types';
import { Icons } from '../constants';
import { suggestTaxRate } from '../services/gemini';

const mockTaxpayers: Taxpayer[] = [
  {
    id: '1',
    document: '12.345.678/0001-90',
    name: 'Tech Solutions LTDA',
    tradingName: 'Tech Solutions',
    municipalRegistration: 'IM-887766',
    email: 'financeiro@tech.com.br',
    phone: '(12) 3900-1122',
    regime: TaxRegime.SIMPLES_NACIONAL,
    simplesNacional: true,
    activities: [
      { code: '6201-5/01', description: 'Desenvolvimento de software', itemLc116: '01.01', aliquota: 2.0 },
    ],
    status: 'ATIVO'
  },
  {
    id: '3',
    document: '55.666.777/0001-22',
    name: 'Consultoria Nova Era ME',
    municipalRegistration: 'IM-991122',
    email: 'novaera@contato.com',
    phone: '(11) 98877-6655',
    regime: TaxRegime.MEI,
    simplesNacional: true,
    activities: [],
    status: 'PENDENTE'
  }
];

const TaxpayerManagement: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTaxpayer, setSelectedTaxpayer] = useState<Taxpayer | null>(null);
  const [loadingSuggestion, setLoadingSuggestion] = useState<string | null>(null);
  const [taxpayers, setTaxpayers] = useState<Taxpayer[]>(mockTaxpayers);
  const [filterStatus, setFilterStatus] = useState<TaxpayerStatus | 'TODOS'>('TODOS');

  const handleEdit = (taxpayer: Taxpayer) => {
    setSelectedTaxpayer(JSON.parse(JSON.stringify(taxpayer)));
    setIsEditing(true);
  };

  const handleStatusChange = (id: string, newStatus: TaxpayerStatus) => {
    setTaxpayers(taxpayers.map(t => t.id === id ? { ...t, status: newStatus } : t));
    alert(`Status do contribuinte atualizado para ${newStatus}.`);
  };

  const filteredTaxpayers = filterStatus === 'TODOS' 
    ? taxpayers 
    : taxpayers.filter(t => t.status === filterStatus);

  if (isEditing && selectedTaxpayer) {
    return (
      <div className="space-y-6 animate-in fade-in duration-300">
        <div className="bg-white p-6 border-b border-slate-200 -mt-10 -mx-10 mb-8 flex justify-between items-center shadow-sm">
          <div>
            <div className="flex items-center gap-2 mb-1">
               <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                 selectedTaxpayer.status === 'PENDENTE' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
               }`}>
                 {selectedTaxpayer.status === 'PENDENTE' ? 'Aguardando Validação' : 'Manutenção de Registro'}
               </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Ficha Cadastral do Contribuinte</h1>
          </div>
          <button 
            onClick={() => setIsEditing(false)}
            className="px-4 py-2 border border-slate-300 text-sm font-bold hover:bg-slate-50 transition-colors uppercase flex items-center gap-2"
          >
            <Icons.Logout />
            Voltar
          </button>
        </div>

        <form className="max-w-6xl mx-auto pb-20 space-y-6">
           {selectedTaxpayer.status === 'PENDENTE' && (
             <div className="bg-amber-50 border border-amber-200 p-6 rounded-sm flex items-center justify-between mb-8">
               <div className="flex items-center gap-4 text-amber-800">
                 <div className="bg-amber-100 p-2 rounded-full"><Icons.AlertCircle /></div>
                 <div>
                   <p className="text-xs font-bold uppercase tracking-tight">Este contribuinte concluiu o auto-cadastro e aguarda aprovação fiscal.</p>
                   <p className="text-[10px] font-medium opacity-80 uppercase mt-0.5">Verifique os CNAEs e Alíquotas antes de aprovar.</p>
                 </div>
               </div>
               <div className="flex gap-3">
                 <button 
                  type="button"
                  onClick={() => { handleStatusChange(selectedTaxpayer.id, 'REJEITADO'); setIsEditing(false); }}
                  className="px-4 py-2 bg-white border border-rose-300 text-rose-700 text-[10px] font-bold uppercase hover:bg-rose-50"
                 >
                   Rejeitar Cadastro
                 </button>
                 <button 
                  type="button"
                  onClick={() => { handleStatusChange(selectedTaxpayer.id, 'ATIVO'); setIsEditing(false); }}
                  className="px-6 py-2 bg-emerald-600 text-white text-[10px] font-bold uppercase shadow-sm hover:bg-emerald-700"
                 >
                   Aprovar e Ativar IM
                 </button>
               </div>
             </div>
           )}

           {/* Reusing existing form logic from original TaxpayerManagement, but simplified for this block */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <section className="bg-white border border-slate-200 rounded-sm p-6 shadow-sm">
                 <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3 mb-6">Informações Gerais</h3>
                 <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Documento</label>
                          <p className="text-sm font-bold text-slate-800 font-mono mt-1">{selectedTaxpayer.document}</p>
                       </div>
                       <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Situação</label>
                          <p className={`text-[10px] font-bold uppercase mt-1 w-fit px-2 py-0.5 rounded ${
                            selectedTaxpayer.status === 'ATIVO' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'
                          }`}>{selectedTaxpayer.status}</p>
                       </div>
                    </div>
                    <div>
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Razão Social</label>
                       <p className="text-sm font-bold text-slate-800 uppercase mt-1">{selectedTaxpayer.name}</p>
                    </div>
                 </div>
              </section>

              <section className="bg-white border border-slate-200 rounded-sm p-6 shadow-sm">
                 <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100 pb-3 mb-6">Dados Fiscais</h3>
                 <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Inscrição Municipal</label>
                          <input type="text" defaultValue={selectedTaxpayer.municipalRegistration} className="w-full border border-slate-300 p-2 text-sm rounded-sm mt-1" />
                       </div>
                       <div>
                          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Regime Tributário</label>
                          <select defaultValue={selectedTaxpayer.regime} className="w-full border border-slate-300 p-2 text-sm rounded-sm mt-1 bg-white">
                             {Object.values(TaxRegime).map(r => <option key={r} value={r}>{r}</option>)}
                          </select>
                       </div>
                    </div>
                 </div>
              </section>
           </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white p-6 border-b border-slate-200 -mt-10 -mx-10 mb-8 flex justify-between items-center shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Auditores e Fiscais: Gestão de Contribuintes</h1>
          <p className="text-sm text-slate-500">Validação de novos cadastros e manutenção da base tributária municipal.</p>
        </div>
      </div>

      <div className="flex gap-4 mb-4">
        {(['TODOS', 'PENDENTE', 'ATIVO', 'SUSPENSO', 'REJEITADO'] as const).map(s => (
          <button 
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 text-[10px] font-bold uppercase rounded-sm border transition-all ${
              filterStatus === s ? 'bg-slate-800 text-white border-slate-800 shadow-md' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'
            }`}
          >
            {s === 'PENDENTE' ? 'Novas Solicitações' : s}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 shadow-md rounded-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Inscrição Mun.</th>
              <th className="px-6 py-4">CPF / CNPJ</th>
              <th className="px-6 py-4">Nome / Razão Social</th>
              <th className="px-6 py-4">Situação</th>
              <th className="px-6 py-4 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTaxpayers.map(t => (
              <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs font-bold text-blue-900">{t.municipalRegistration || 'NÃO ATRIBUÍDA'}</td>
                <td className="px-6 py-4 text-xs text-slate-600">{t.document}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-slate-800 uppercase tracking-tight">{t.name}</span>
                    <span className="text-[10px] text-slate-400 italic">{t.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase border ${
                    t.status === 'PENDENTE' ? 'bg-amber-50 text-amber-700 border-amber-200 animate-pulse' :
                    t.status === 'ATIVO' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-50 text-slate-500 border-slate-200'
                  }`}>
                    {t.status === 'PENDENTE' ? 'Aguardando Avaliação' : t.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">
                  <button 
                    onClick={() => handleEdit(t)}
                    className="px-4 py-1.5 bg-white border border-slate-300 text-blue-700 hover:bg-blue-700 hover:text-white transition-all font-bold text-[10px] rounded-sm uppercase"
                  >
                    {t.status === 'PENDENTE' ? 'Analisar Ficha' : 'Ver Detalhes'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredTaxpayers.length === 0 && (
          <div className="py-20 text-center text-slate-400 italic text-sm">Nenhum contribuinte encontrado para este filtro.</div>
        )}
      </div>
    </div>
  );
};

export default TaxpayerManagement;
