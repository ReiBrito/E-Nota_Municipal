
import React from 'react';
import { Icons } from '../constants';

const MunicipalSettings: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white p-6 border-b border-slate-200 -mt-10 -mx-10 mb-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900 uppercase tracking-tight">Parametrização Decreto 23/2025</h1>
        <p className="text-sm text-slate-500">Configuração de transição para o Padrão Nacional de NFS-e.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto pb-20">
        
        <section className="bg-white border border-slate-200 rounded-sm shadow-sm">
          <header className="bg-slate-50 px-6 py-3 border-b border-slate-200">
            <h2 className="text-xs font-bold text-slate-700 uppercase tracking-widest">01. Identidade Institucional (ADN)</h2>
          </header>
          <div className="p-6 space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase">Município (Art. 1º)</label>
              <input type="text" defaultValue="Nova Colinas - MA" className="w-full border border-slate-300 p-2.5 text-sm rounded-sm focus:border-blue-600 outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Código IBGE (ADN)</label>
                <input type="text" defaultValue="2107353" className="w-full border border-slate-300 p-2.5 text-sm rounded-sm font-mono bg-slate-50" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Emissor Adotado (§2º, Art 1º)</label>
                <select className="w-full border border-slate-300 p-2.5 text-sm rounded-sm bg-white font-bold">
                   <option>Próprio (Integrado ADN)</option>
                   <option>Nacional (Federal)</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-sm shadow-sm">
          <header className="bg-indigo-900 px-6 py-3 border-b border-indigo-950 text-white">
            <h2 className="text-xs font-bold uppercase tracking-widest">02. Transição Tributária (EC 132)</h2>
          </header>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Exibir IBS/CBS (§6º)</label>
                <div className="flex items-center gap-3 p-2 border border-slate-200 rounded">
                   <input type="checkbox" defaultChecked />
                   <span className="text-[10px] font-bold text-slate-600 uppercase">Modo Transição Ativo</span>
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Data Limite Transição</label>
                <input type="text" readOnly defaultValue="31/12/2032" className="w-full border border-slate-300 p-2.5 text-sm rounded-sm bg-slate-50 text-center font-bold" />
              </div>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-100 text-[10px] text-amber-700 leading-relaxed italic">
              A partir de 1º de janeiro de 2033, o sistema migrará automaticamente para as normas exclusivas do IBS conforme Art. 2º do Decreto 23/2025.
            </div>
          </div>
        </section>
      </div>

      <div className="max-w-6xl mx-auto flex justify-end gap-4 pb-20 border-t border-slate-200 pt-8">
         <button className="px-12 py-3 bg-blue-700 text-white font-bold text-xs uppercase shadow-lg hover:bg-blue-800 transition-all">Salvar Parâmetros Decreto 23/2025</button>
      </div>
    </div>
  );
};

export default MunicipalSettings;
