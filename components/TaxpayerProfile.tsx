
import React, { useState } from 'react';
import { TaxRegime, Taxpayer } from '../types';
import { Icons } from '../constants';

interface TaxpayerProfileProps {
  onComplete: () => void;
  initialData?: Partial<Taxpayer>;
}

const TaxpayerProfile: React.FC<TaxpayerProfileProps> = ({ onComplete, initialData }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    tradingName: initialData?.tradingName || '',
    document: initialData?.document || '',
    municipalRegistration: initialData?.municipalRegistration || '',
    regime: initialData?.regime || TaxRegime.SIMPLES_NACIONAL,
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    simplesNacional: initialData?.simplesNacional || false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      alert('Cadastro enviado para validação da prefeitura. Você será notificado por e-mail.');
      onComplete();
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white border border-slate-200 shadow-xl rounded-sm overflow-hidden">
        {/* Progress Stepper */}
        <div className="bg-slate-50 border-b border-slate-200 px-10 py-6 flex justify-between items-center">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs border-2 transition-all ${
                step === s ? 'bg-blue-700 border-blue-700 text-white' : 
                step > s ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 text-slate-400'
              }`}>
                {step > s ? '✓' : s}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${step === s ? 'text-blue-700' : 'text-slate-400'}`}>
                {s === 1 ? 'Identificação' : s === 2 ? 'Fisco & CNAE' : 'Documentação'}
              </span>
              {s < 3 && <div className="w-12 h-px bg-slate-200 ml-4"></div>}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="p-10">
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Dados da Empresa / Pessoa</h2>
                <p className="text-xs text-slate-500 mt-1 uppercase font-medium">Informações básicas para emissão de notas.</p>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Razão Social</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full border border-slate-300 p-2.5 text-sm rounded-sm outline-none focus:border-blue-600" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Nome Fantasia</label>
                  <input 
                    type="text" 
                    value={formData.tradingName}
                    onChange={e => setFormData({...formData, tradingName: e.target.value})}
                    className="w-full border border-slate-300 p-2.5 text-sm rounded-sm outline-none focus:border-blue-600" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Documento (CPF/CNPJ)</label>
                  <input 
                    type="text" 
                    value={formData.document}
                    disabled
                    className="w-full border border-slate-200 p-2.5 text-sm rounded-sm bg-slate-50 text-slate-400 font-mono" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Inscrição Municipal</label>
                  <input 
                    type="text" 
                    placeholder="IM-XXXXXX"
                    value={formData.municipalRegistration}
                    onChange={e => setFormData({...formData, municipalRegistration: e.target.value})}
                    className="w-full border border-slate-300 p-2.5 text-sm rounded-sm outline-none focus:border-blue-600" 
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Configurações Tributárias</h2>
                <p className="text-xs text-slate-500 mt-1 uppercase font-medium">Defina seu enquadramento e atividades econômicas.</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Regime de Apuração</label>
                  <select 
                    value={formData.regime}
                    onChange={e => setFormData({...formData, regime: e.target.value as TaxRegime})}
                    className="w-full border border-slate-300 p-2.5 text-sm rounded-sm outline-none focus:border-blue-600 bg-white"
                  >
                    {Object.values(TaxRegime).map(r => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-sm">
                  <input 
                    type="checkbox" 
                    id="simples-p"
                    checked={formData.simplesNacional}
                    onChange={e => setFormData({...formData, simplesNacional: e.target.checked})}
                    className="w-4 h-4" 
                  />
                  <label htmlFor="simples-p" className="text-xs font-bold text-blue-900 uppercase tracking-tight">Optante pelo Simples Nacional</label>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Atividade Principal (CNAE)</label>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Pesquisar CNAE..." className="flex-1 border border-slate-300 p-2.5 text-sm rounded-sm outline-none focus:border-blue-600" />
                    <button type="button" className="px-4 py-2 bg-slate-800 text-white text-[10px] font-bold uppercase hover:bg-black transition-colors">Buscar</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <h2 className="text-xl font-bold text-slate-800 uppercase tracking-tight">Envio de Comprovantes</h2>
                <p className="text-xs text-slate-500 mt-1 uppercase font-medium">Anexe os documentos necessários para validação fiscal.</p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                <div className="p-6 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center space-y-3 rounded-sm hover:border-blue-300 transition-colors">
                  <Icons.Invoice />
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Cartão CNPJ / Contrato Social</p>
                  <button type="button" className="px-4 py-2 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-sm border border-slate-200">Selecionar PDF</button>
                </div>
                <div className="p-6 border-2 border-dashed border-slate-200 flex flex-col items-center justify-center space-y-3 rounded-sm hover:border-blue-300 transition-colors">
                  <Icons.Shield />
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Comprovante de Endereço</p>
                  <button type="button" className="px-4 py-2 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-sm border border-slate-200">Selecionar PDF</button>
                </div>
              </div>
            </div>
          )}

          <div className="mt-10 flex justify-between items-center border-t border-slate-100 pt-8">
            <button 
              type="button" 
              onClick={() => setStep(step - 1)}
              disabled={step === 1}
              className={`text-[10px] font-bold uppercase tracking-widest ${step === 1 ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:text-slate-800'}`}
            >
              Voltar Anterior
            </button>
            <button 
              type="submit"
              className="px-10 py-3 bg-blue-700 text-white font-bold text-xs uppercase tracking-[0.2em] shadow-lg hover:bg-blue-800 transition-all active:scale-95"
            >
              {step === 3 ? 'Finalizar e Enviar' : 'Continuar Próximo'}
            </button>
          </div>
        </form>
      </div>
      <p className="text-center text-[9px] text-slate-400 font-bold uppercase mt-6 tracking-widest">Portal de Gestão Municipal - Dados Criptografados AES-256</p>
    </div>
  );
};

export default TaxpayerProfile;
