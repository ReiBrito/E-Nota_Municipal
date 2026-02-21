
import React, { useState, useEffect } from 'react';
import { Icons } from '../constants';

const NfseIssueForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State atualizado para LC 214/2025
  const [formData, setFormData] = useState({
    tomadorDoc: '',
    tomadorNome: '',
    tomadorEmail: '',
    tomadorEndereco: '',
    servicoItem: '01.07',
    servicoCnae: '6201-5/01',
    servicoDescricao: '',
    localPrestacao: 'Nova Colinas - MA',
    codigoIbge: '2107353',
    valorTotal: 0,
    aliquota: 5,
    issRetido: false,
    deducoes: 0,
    regimeEspecial: 'Nenhum',
    // Campos Reforma Tributária (Informativos para Transição)
    calculoIbsCbs: true 
  });

  const [valorIss, setValorIss] = useState(0);
  const [valorIbsCbs, setValorIbsCbs] = useState({ ibs: 0, cbs: 0 });

  useEffect(() => {
    const baseCalculo = formData.valorTotal - formData.deducoes;
    setValorIss((baseCalculo * formData.aliquota) / 100);
    
    // Simulação de alíquotas de transição (IBS/CBS)
    if (formData.calculoIbsCbs) {
      setValorIbsCbs({
        ibs: baseCalculo * 0.01, // Exemplo de transição
        cbs: baseCalculo * 0.009
      });
    }
  }, [formData.valorTotal, formData.aliquota, formData.deducoes, formData.calculoIbsCbs]);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsTransmitting(true);
    
    // Simulação de Transmissão para o ADN (Ambiente de Dados Nacional)
    setTimeout(() => {
      setIsTransmitting(false);
      setIsSuccess(true);
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto py-6 sm:py-12 text-center animate-in zoom-in duration-500">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 sm:h-10 sm:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 uppercase">NFS-e Autorizada!</h1>
        <p className="text-[10px] sm:text-sm text-slate-500 mt-2 px-4">Documento sincronizado com o Ambiente de Dados Nacional (ADN).</p>
        
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 px-4">
          <button className="flex items-center justify-center gap-2 p-4 bg-white border border-slate-200 hover:bg-slate-50 font-bold text-[10px] uppercase transition-all rounded-sm">
            <Icons.Invoice /> Visualizar DANFE
          </button>
          <button className="flex items-center justify-center gap-2 p-4 bg-white border border-slate-200 hover:bg-slate-50 font-bold text-[10px] uppercase transition-all rounded-sm">
            <Icons.Search /> Baixar XML ADN
          </button>
        </div>
        
        <button 
          onClick={() => { setIsSuccess(false); setStep(1); }}
          className="mt-8 text-blue-700 font-bold text-[10px] uppercase hover:underline"
        >
          Emitir Nova NFS-e
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto pb-20">
      <div className="bg-white border-b border-slate-200 -mt-4 sm:-mt-10 -mx-4 sm:-mx-10 mb-8 p-6 sm:p-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
             <span className="text-[8px] sm:text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded uppercase">Lei 214/2025</span>
             <h1 className="text-xl sm:text-2xl font-bold text-slate-900 uppercase tracking-tight leading-tight">Emissor Padrão Nacional</h1>
          </div>
          <p className="text-[10px] sm:text-sm text-slate-500 italic">Nova Colinas/MA - ADN Integrado</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-slate-50 border border-slate-200 p-2 sm:p-3 px-4 sm:px-6 text-right rounded-sm">
             <span className="text-[8px] font-bold text-slate-400 uppercase block leading-none mb-1">Status ADN</span>
             <span className="text-[9px] sm:text-xs font-bold text-emerald-600 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 sm:w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                Sincronizado
             </span>
          </div>
        </div>
      </div>

      <div className="mb-8 sm:mb-10 flex justify-between items-center max-w-3xl mx-auto px-4 overflow-x-auto no-scrollbar">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm border-2 transition-all shadow-sm ${
              step === s ? 'bg-blue-700 border-blue-700 text-white' : 
              step > s ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-200 text-slate-400'
            }`}>
              {step > s ? '✓' : s}
            </div>
            <span className={`text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] whitespace-nowrap ${step === s ? 'text-blue-900' : 'text-slate-400'}`}>
              <span className="hidden xs:inline">{s === 1 ? 'Identificação' : s === 2 ? 'Serviços' : 'Assinatura'}</span>
            </span>
            {s < 3 && <div className="w-8 sm:w-20 h-px bg-slate-200 mx-2"></div>}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="px-4 sm:px-0 space-y-6">
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <section className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
              <header className="bg-slate-50 px-6 sm:px-8 py-3 sm:py-4 border-b border-slate-200 flex justify-between items-center">
                <h2 className="text-[10px] sm:text-xs font-bold text-slate-700 uppercase tracking-widest">Tomador de Serviço</h2>
                <span className="text-[8px] text-slate-400 font-bold uppercase">Obrigatório</span>
              </header>
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-1">
                  <label className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide">CPF / CNPJ</label>
                  <input 
                    type="text" 
                    value={formData.tomadorDoc}
                    onChange={(e) => setFormData({...formData, tomadorDoc: e.target.value})}
                    placeholder="00.000.000/0000-00" 
                    className="w-full border border-slate-300 p-2.5 sm:p-3 text-sm rounded-sm focus:border-blue-600 outline-none font-mono" 
                    required 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide">E-mail</label>
                  <input 
                    type="email" 
                    value={formData.tomadorEmail}
                    onChange={(e) => setFormData({...formData, tomadorEmail: e.target.value})}
                    placeholder="cliente@email.com" 
                    className="w-full border border-slate-300 p-2.5 sm:p-3 text-sm rounded-sm focus:border-blue-600 outline-none" 
                    required 
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-wide">Nome ou Razão Social</label>
                  <input 
                    type="text" 
                    value={formData.tomadorNome}
                    onChange={(e) => setFormData({...formData, tomadorNome: e.target.value})}
                    placeholder="Nome completo ou Razão Social" 
                    className="w-full border border-slate-300 p-2.5 sm:p-3 text-sm rounded-sm focus:border-blue-600 outline-none font-bold uppercase" 
                    required 
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <section className="bg-white border border-slate-200 rounded-sm shadow-sm">
              <header className="bg-slate-50 px-6 sm:px-8 py-3 sm:py-4 border-b border-slate-200">
                <h2 className="text-[10px] sm:text-xs font-bold text-slate-700 uppercase tracking-widest">Dados do Serviço</h2>
              </header>
              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase">Item LC 116/2003</label>
                    <select 
                      value={formData.servicoItem}
                      onChange={(e) => setFormData({...formData, servicoItem: e.target.value})}
                      className="w-full border border-slate-300 p-2.5 sm:p-3 text-sm rounded-sm focus:border-blue-600 outline-none bg-white font-bold"
                    >
                      <option value="01.07">01.07 - Suporte Técnico</option>
                      <option value="07.02">07.02 - Construção Civil</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase tracking-widest">Valor do Serviço (R$)</label>
                    <input 
                      type="number" step="0.01"
                      value={formData.valorTotal}
                      onChange={(e) => setFormData({...formData, valorTotal: Number(e.target.value)})}
                      className="w-full border border-slate-300 p-2.5 sm:p-3 text-lg font-black rounded-sm focus:border-blue-600 outline-none text-blue-900" 
                      required 
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] sm:text-[10px] font-bold text-slate-500 uppercase">Discriminação</label>
                  <textarea 
                    rows={3} 
                    value={formData.servicoDescricao}
                    onChange={(e) => setFormData({...formData, servicoDescricao: e.target.value})}
                    className="w-full border border-slate-300 p-2.5 sm:p-3 text-sm rounded-sm focus:border-blue-600 outline-none resize-none" 
                    required 
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300 space-y-6">
            <section className="bg-white border-2 border-slate-800 rounded-sm shadow-xl p-6 sm:p-10 relative overflow-hidden">
              <div className="absolute top-4 right-4 text-[8px] font-black text-slate-300 uppercase tracking-[0.4em] rotate-90 origin-right hidden sm:block">
                 ADN - NACIONAL
              </div>

              <div className="flex flex-col sm:flex-row justify-between border-b-2 border-slate-800 pb-4 sm:pb-6 mb-6 sm:mb-8 gap-4">
                 <div className="flex flex-col">
                    <span className="text-[8px] sm:text-[9px] font-black uppercase text-blue-800">Nova Colinas - MA</span>
                    <span className="text-lg sm:text-xl font-black text-slate-900 uppercase tracking-tighter">NFS-e Padrão Nacional</span>
                 </div>
                 <div className="text-left sm:text-right">
                    <span className="text-[8px] font-bold text-slate-400 uppercase">Protocolo Transmissão</span>
                    <p className="font-mono text-[9px] sm:text-[10px] text-slate-800">SHA256-SIGN-2024-X</p>
                 </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                 <div>
                    <h4 className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Prestador</h4>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 uppercase">Empresa Prestadora Exemplo</p>
                    <p className="text-[10px] sm:text-xs text-slate-600">CNPJ: 01.608.768/0001-05</p>
                 </div>
                 <div>
                    <h4 className="text-[9px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Tomador</h4>
                    <p className="text-xs sm:text-sm font-bold text-slate-900 uppercase truncate">{formData.tomadorNome || 'NÃO INFORMADO'}</p>
                    <p className="text-[10px] sm:text-xs text-slate-600">{formData.tomadorDoc}</p>
                 </div>
              </div>

              <div className="mt-8 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 border-t-2 border-slate-800 pt-8">
                 <div className="bg-slate-50 p-3 sm:p-4 rounded-sm border border-slate-200 text-center">
                    <span className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase block">Serviço</span>
                    <span className="text-sm sm:text-lg font-black text-slate-900">R$ {formData.valorTotal.toLocaleString('pt-BR')}</span>
                 </div>
                 <div className="bg-slate-50 p-3 sm:p-4 rounded-sm border border-slate-200 text-center">
                    <span className="text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase block">ISS</span>
                    <span className="text-sm sm:text-lg font-black text-blue-900">R$ {valorIss.toLocaleString('pt-BR')}</span>
                 </div>
                 <div className="bg-emerald-600 p-3 sm:p-4 rounded-sm border border-emerald-700 text-center text-white xs:col-span-2 lg:col-span-2">
                    <span className="text-[8px] sm:text-[9px] font-bold text-emerald-200 uppercase block">Valor Total do Documento</span>
                    <span className="text-sm sm:text-lg font-black">R$ {formData.valorTotal.toLocaleString('pt-BR')}</span>
                 </div>
              </div>
            </section>
          </div>
        )}

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8 border-t border-slate-200">
          <button 
            type="button" 
            onClick={handleBack}
            disabled={step === 1 || isTransmitting}
            className={`w-full sm:w-auto px-8 py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${step === 1 ? 'hidden' : 'text-slate-500 hover:text-slate-800 border border-slate-200 sm:border-0'}`}
          >
            Voltar
          </button>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            {step < 3 ? (
              <button 
                type="button" 
                onClick={handleNext}
                className="w-full sm:w-auto px-8 sm:px-10 py-4 bg-blue-700 text-white font-bold text-[10px] uppercase tracking-[0.2em] shadow-lg hover:bg-blue-800 transition-all"
              >
                {step === 1 ? 'Próximo: Dados Fiscais' : 'Próximo: Revisão'}
              </button>
            ) : (
              <button 
                type="submit"
                disabled={isTransmitting}
                className={`w-full sm:w-auto px-8 sm:px-12 py-4 bg-slate-900 text-white font-bold text-[10px] uppercase tracking-[0.2em] shadow-xl transition-all flex items-center justify-center gap-3 ${
                  isTransmitting ? 'opacity-70 cursor-wait' : 'hover:bg-black'
                }`}
              >
                {isTransmitting ? (
                  <>
                    <span className="w-3 h-3 sm:w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Transmitindo ao ADN...
                  </>
                ) : (
                  <>
                    <Icons.Shield /> Assinar e Emitir
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default NfseIssueForm;
