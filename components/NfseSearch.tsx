
import React, { useState } from 'react';
import { Icons } from '../constants';
import { User } from '../types';

interface NfseRecord {
  id: string;
  numero: string;
  codigoVerificacao: string;
  data: string;
  competencia: string;
  tomador: string;
  documento: string;
  valor: number;
  status: 'AUTORIZADA' | 'CANCELADA' | 'SUBSTITUIDA';
  cnae?: string;
  discriminacao?: string;
}

interface NfseSearchProps {
  user: User;
}

const mockNotes: NfseRecord[] = [
  { 
    id: '1', 
    numero: '2025000023', 
    codigoVerificacao: 'DC23-2025-NC',
    data: '12/12/2025 09:40:51', 
    competencia: '12/2025',
    tomador: 'ESTADO DO MARANHÃO', 
    documento: '00.000.000/0001-00', 
    valor: 25000.00, 
    status: 'AUTORIZADA',
    cnae: '17.01',
    discriminacao: 'PRESTAÇÃO DE SERVIÇOS TÉCNICOS ESPECIALIZADOS EM CONSULTORIA DE GESTÃO ESTRATÉGICA E AUDITORIA FISCAL PARA O SETOR PÚBLICO ESTADUAL.'
  },
  { 
    id: '2', 
    numero: '2025000001', 
    codigoVerificacao: 'LC21-4ADN',
    data: '11/12/2025 14:10:00', 
    competencia: '12/2025',
    tomador: 'PREFEITURA DE NOVA COLINAS', 
    documento: '01.608.768/0001-05', 
    valor: 15000.00, 
    status: 'AUTORIZADA',
    cnae: '62.01',
    discriminacao: 'LICENCIAMENTO DE SOFTWARE E SUPORTE TÉCNICO CONTINUADO PARA SISTEMAS DE GESTÃO TRIBUTÁRIA E FISCALIZAÇÃO MUNICIPAL.'
  },
];

const NfseSearch: React.FC<NfseSearchProps> = ({ user }) => {
  const [selectedNote, setSelectedNote] = useState<NfseRecord | null>(null);
  const [showDam, setShowDam] = useState<NfseRecord | null>(null);

  const handleDownload = (tipo: 'NFS-e' | 'DAM', numero: string) => {
    const originalTitle = document.title;
    document.title = `${tipo}_${numero}_NovaColinas`;
    window.print();
    // Restaurar título após um tempo para não afetar a UI
    setTimeout(() => { document.title = originalTitle; }, 1000);
  };

  const generateQrCodeUrl = (data: string) => {
    return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(data)}&bgcolor=ffffff&color=000000&margin=0`;
  };

  const BarcodeVisual = () => {
    const pattern = [
      1,1,1,1, 3,1,1,3,1, 1,1,3,3,1, 3,3,1,1,1, 1,1,1,3,3, 3,1,1,1,3, 
      1,3,1,3,1, 1,1,3,3,1, 1,3,1,1,3, 3,1,1,3,1, 1,1,3,3,1, 3,3,1,1,1,
      1,1,1,3,3, 3,1,1,1,3, 1,3,1,3,1, 1,1,3,3,1, 1,3,1,1,3, 3,1,1,3,1,
      1,1,1,1, 3,1,1,3,1, 1,1,3,3,1, 3,3,1,1,1, 1,1,1,3,3, 3,1,1,1,3,
      3,1,1, 1,2,1,2,1, 3,1,1,3,1, 1,1,3,3,1, 3,3,1,1,1, 1,3,1,1,1, 1,1,
      1,1,1,1, 3,1,1,3,1, 1,1,3,3,1, 3,3,1,1,1, 1,1,1,3,3, 3,1,1,1,3
    ];
    return (
      <div className="flex items-start h-[40px] md:h-[50px] w-full bg-white overflow-hidden border-t border-black">
        {pattern.map((weight, i) => (
          <div 
            key={i} 
            className={`${i % 2 === 0 ? 'bg-black' : 'bg-white'} h-full`} 
            style={{ flexGrow: weight, flexShrink: 0, flexBasis: 0 }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white border border-slate-200 rounded-sm shadow-md overflow-hidden no-print overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[900px]">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] font-bold uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Nº NFS-e</th>
              <th className="px-6 py-4">Data Emissão</th>
              <th className="px-6 py-4">Tomador</th>
              <th className="px-6 py-4">Valor (R$)</th>
              <th className="px-6 py-4 text-center">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockNotes.map((note) => (
              <tr key={note.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs font-bold text-blue-900">{note.numero}</td>
                <td className="px-6 py-4 text-xs text-slate-600">{note.data}</td>
                <td className="px-6 py-4 text-xs font-bold text-slate-800 uppercase">{note.tomador}</td>
                <td className="px-6 py-4 text-xs font-bold text-slate-900">{note.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-2">
                    <button 
                      onClick={() => setSelectedNote(note)} 
                      title="Visualizar DANFE"
                      className="p-2 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors rounded-sm border border-blue-100"
                    >
                      <Icons.FileText />
                    </button>
                    <button 
                      onClick={() => { setSelectedNote(note); setTimeout(() => handleDownload('NFS-e', note.numero), 500); }} 
                      title="Baixar DANFE (PDF)"
                      className="p-2 bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors rounded-sm border border-slate-200"
                    >
                      <Icons.Download />
                    </button>
                    <div className="w-px h-4 bg-slate-200 mx-1"></div>
                    <button 
                      onClick={() => setShowDam(note)} 
                      title="Visualizar DAM"
                      className="p-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors rounded-sm border border-emerald-100"
                    >
                      <Icons.Dashboard />
                    </button>
                    <button 
                      onClick={() => { setShowDam(note); setTimeout(() => handleDownload('DAM', note.numero), 500); }} 
                      title="Baixar DAM (PDF)"
                      className="p-2 bg-emerald-700 text-white hover:bg-emerald-800 transition-colors rounded-sm"
                    >
                      <Icons.Download />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL DANFE (NFS-e) */}
      {selectedNote && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-start justify-center overflow-y-auto p-0 sm:p-4 py-0 sm:py-8 no-scrollbar">
          <div className="bg-white w-full sm:w-[210mm] min-h-screen sm:min-h-[297mm] mx-auto p-4 sm:p-[10mm] shadow-2xl animate-in zoom-in duration-300 text-black font-sans relative print:m-0 print:p-0 print:shadow-none">
            
            {/* Controles de UI - ESCONDIDOS NA IMPRESSÃO */}
            <div className="fixed sm:absolute right-4 sm:-right-16 top-4 sm:top-0 flex flex-col gap-3 no-print z-50">
                <button 
                  onClick={() => handleDownload('NFS-e', selectedNote.numero)} 
                  title="Imprimir / Salvar PDF" 
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
                >
                  <Icons.Download />
                </button>
                <button 
                  onClick={() => setSelectedNote(null)} 
                  title="Fechar" 
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-slate-400 border border-slate-200 rounded-full flex items-center justify-center shadow-lg hover:text-rose-600 transition-all"
                >
                  ✕
                </button>
            </div>

            {/* DOCUMENTO FISCAL */}
            <div className="border border-black mb-px">
              <div className="grid grid-cols-1 sm:grid-cols-[140px_1fr_180px] border-b border-black">
                <div className="p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-black">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-blue-900 rounded flex items-center justify-center text-white font-black text-xl sm:text-2xl">NC</div>
                </div>
                <div className="p-2 text-center border-b sm:border-b-0 sm:border-r border-black flex flex-col justify-center">
                  <p className="text-[10px] font-bold uppercase mb-1 text-black">Prefeitura Municipal de Nova Colinas</p>
                  <p className="text-xs font-black uppercase mb-1 text-black">Secretaria Municipal da Fazenda</p>
                  <p className="text-[12px] sm:text-[14px] font-black uppercase tracking-tight text-black">NFS-e - NOTA FISCAL DE SERVIÇOS ELETRÔNICA</p>
                </div>
                <div className="p-2 flex flex-row sm:flex-col justify-between items-center sm:items-start gap-4">
                  <div>
                    <span className="block text-[8px] font-bold uppercase text-slate-400">Número da Nota</span>
                    <span className="text-sm sm:text-base font-black font-mono">{selectedNote.numero}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] font-bold uppercase text-slate-400 text-right sm:text-left">Emissão</span>
                    <span className="text-[9px] sm:text-[10px] font-bold block text-right sm:text-left">{selectedNote.data}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 bg-black gap-px border-b border-black">
                <div className="bg-white p-2">
                    <span className="block text-[8px] font-bold uppercase text-slate-400">Código de Verificação</span>
                    <span className="text-[10px] sm:text-xs font-bold font-mono uppercase truncate block">{selectedNote.codigoVerificacao}</span>
                </div>
                <div className="bg-white p-2 text-right sm:text-left">
                    <span className="block text-[8px] font-bold uppercase text-slate-400">Competência</span>
                    <span className="text-[10px] sm:text-xs font-bold">{selectedNote.competencia}</span>
                </div>
              </div>

              <div className="bg-slate-50 p-1 text-[9px] font-black uppercase tracking-widest border-b border-black">Prestador de Serviços</div>
              <div className="p-3 leading-tight border-b border-black">
                <p className="text-sm font-black uppercase">EMPRESA PRESTADORA DE EXEMPLO LTDA</p>
                <p className="text-xs font-bold text-slate-700">CNPJ: 01.608.768/0001-05 | Inscrição Municipal: IM-123456</p>
                <p className="text-[10px] uppercase mt-1">RUA DAS COLINAS, 500 - CENTRO - NOVA COLINAS - MA</p>
              </div>

              <div className="bg-slate-50 p-1 text-[9px] font-black uppercase tracking-widest border-b border-black">Tomador de Serviços</div>
              <div className="p-3 leading-tight border-b border-black">
                <p className="text-sm font-black uppercase">{selectedNote.tomador}</p>
                <p className="text-xs font-bold text-slate-700">Documento: {selectedNote.documento}</p>
                <p className="text-[10px] uppercase mt-1">ENDEREÇO DO TOMADOR - SEDE ADMINISTRATIVA - CENTRO</p>
              </div>

              <div className="bg-slate-50 p-1 text-[9px] font-black uppercase tracking-widest border-b border-black">Discriminação dos Serviços</div>
              <div className="p-4 min-h-[100px] sm:min-h-[180px] text-[10px] sm:text-xs font-mono uppercase leading-relaxed whitespace-pre-wrap border-b border-black">
                {selectedNote.discriminacao || 'DESCRIÇÃO DOS SERVIÇOS NÃO INFORMADA.'}
              </div>

              <div className="grid grid-cols-5 bg-slate-50 text-[7px] sm:text-[8px] font-black uppercase text-center border-b border-black">
                <div className="p-1 border-r border-black">Serviço</div>
                <div className="p-1 border-r border-black">Base Calc.</div>
                <div className="p-1 border-r border-black">Alíq.</div>
                <div className="p-1 border-r border-black">ISS</div>
                <div className="p-1">Retido</div>
              </div>
              <div className="grid grid-cols-5 text-center font-bold text-[9px] sm:text-[11px] py-2 border-b border-black">
                <div className="border-r border-black">{selectedNote.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                <div className="border-r border-black">{selectedNote.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                <div className="border-r border-black">5,00%</div>
                <div className="border-r border-black">{(selectedNote.valor * 0.05).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                <div>0,00</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 p-4 items-center">
                <img src={generateQrCodeUrl(`NfseNC-${selectedNote.numero}`)} alt="QR" className="w-24 h-24 sm:w-32 sm:h-32 border border-slate-100 p-1" />
                <div className="flex-1 text-center sm:text-left">
                    <p className="text-[10px] font-black uppercase mb-1">Informações Complementares:</p>
                    <p className="text-[9px] text-slate-500 uppercase leading-snug">
                      ESTE DOCUMENTO FOI GERADO ELETRONICAMENTE EM CONFORMIDADE COM A LEGISLAÇÃO TRIBUTÁRIA VIGENTE.
                    </p>
                    <p className="text-[8px] font-black text-slate-300 uppercase tracking-[0.3em] text-right mt-4 sm:mt-10">DANFE NFS-e - Documento Auxiliar</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DAM (Guia) */}
      {showDam && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-start justify-center overflow-y-auto p-0 sm:p-4 py-0 sm:py-8 no-scrollbar">
          <div className="bg-white w-full sm:w-[210mm] min-h-screen sm:min-h-[297mm] mx-auto p-4 sm:p-[10mm] shadow-2xl animate-in zoom-in duration-300 text-black font-sans relative flex flex-col print:m-0 print:p-0 print:shadow-none">
            
            <div className="fixed sm:absolute right-4 sm:-right-16 top-4 sm:top-0 flex flex-col gap-3 no-print z-50">
                <button 
                  onClick={() => handleDownload('DAM', showDam.numero)} 
                  title="Imprimir / Salvar PDF" 
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
                >
                  <Icons.Download />
                </button>
                <button 
                  onClick={() => setShowDam(null)} 
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-white text-slate-400 border border-slate-200 rounded-full flex items-center justify-center shadow-lg hover:text-rose-600 transition-all"
                >
                  ✕
                </button>
            </div>

            {/* PARTE 1: VIA DO CONTRIBUINTE */}
            <div className="border-[1.5px] border-black mb-8 overflow-hidden rounded-sm">
               <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr_180px] border-b border-black">
                  <div className="p-4 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-black bg-white">
                     <div className="w-16 h-16 sm:w-24 sm:h-24 bg-[#003399] rounded-sm flex items-center justify-center text-white font-black text-2xl sm:text-4xl shadow-sm">NC</div>
                  </div>
                  <div className="p-3 text-center border-b sm:border-b-0 sm:border-r border-black flex flex-col justify-center bg-white">
                     <h2 className="text-[12px] sm:text-[14px] font-bold uppercase tracking-tight text-black leading-tight">Prefeitura Municipal de Nova Colinas</h2>
                     <h3 className="text-[9px] sm:text-[11px] font-bold uppercase text-slate-600 mt-0.5">Secretaria Municipal de Administração e Finanças</h3>
                     <h1 className="text-[14px] sm:text-[18px] font-black uppercase mt-1.5 tracking-tighter bg-slate-100 py-1 border-y border-slate-200 text-[#003399]">Documento de Arrecadação (DAM)</h1>
                     <p className="text-[8px] sm:text-[9px] font-black text-slate-400 mt-1 uppercase tracking-[0.2em]">Via do Contribuinte</p>
                  </div>
                  <div className="bg-slate-50 flex flex-row sm:flex-col text-black divide-x sm:divide-x-0 sm:divide-y divide-black">
                     <div className="p-3 flex-1 flex flex-col justify-center bg-[#f8fafc]">
                        <span className="block text-[8px] font-black uppercase text-slate-400 leading-none">Vencimento</span>
                        <span className="text-base sm:text-xl font-black text-rose-700 uppercase leading-none mt-2">20/02/2026</span>
                     </div>
                     <div className="p-3 flex-1 flex flex-col justify-center">
                        <span className="block text-[8px] font-black uppercase text-slate-400 leading-none">Nosso Número</span>
                        <span className="text-[11px] sm:text-[14px] font-black uppercase leading-none mt-1">07.08.2025.0001</span>
                     </div>
                  </div>
               </div>
               
               <div className="p-4 border-b border-black bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] gap-4 sm:gap-6">
                     <div>
                        <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400">Nome / Razão Social do Contribuinte</span>
                        <span className="text-[11px] sm:text-[13px] font-bold uppercase text-black">EMPRESA PRESTADORA DE EXEMPLO LTDA</span>
                        <p className="text-[10px] sm:text-[11px] text-slate-600 mt-0.5 font-medium">RUA DAS COLINAS, 500 - CENTRO - NOVA COLINAS - MA</p>
                     </div>
                     <div className="flex flex-col">
                        <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400">CNPJ / CPF</span>
                        <span className="text-[11px] sm:text-[13px] font-black uppercase tracking-tighter text-black">01.608.768/0001-05</span>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-[1fr_200px] border-b border-black">
                  <div className="p-4 sm:border-r border-black flex-1 border-b sm:border-b-0">
                     <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400 mb-2">Discriminação da Receita</span>
                     <p className="text-[10px] sm:text-[12px] font-bold uppercase text-black leading-tight">
                        ISSQN SOBRE SERVIÇOS - COMPETÊNCIA: 12/2025<br/>
                        REFERENTE À NOTA FISCAL ELETRÔNICA Nº: {showDam.numero}<br/>
                        CÓDIGO DE ATIVIDADE: {showDam.cnae || '01.01'} - SERVIÇOS TÉCNICOS
                     </p>
                  </div>
                  <div className="flex flex-col bg-slate-50">
                     <div className="flex flex-col justify-center p-4 border-l-0 sm:border-l border-black h-full text-right">
                        <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400">Valor Principal (R$)</span>
                        <span className="text-[14px] sm:text-[18px] font-black text-black">{(showDam.valor * 0.05).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-2 sm:grid-cols-4 bg-white text-center divide-x divide-y sm:divide-y-0 divide-black">
                  <div className="p-3 border-black">
                     <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400">Multa (R$)</span>
                     <span className="text-[10px] sm:text-[12px] font-bold">0,00</span>
                  </div>
                  <div className="p-3 border-black">
                     <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400">Juros (R$)</span>
                     <span className="text-[10px] sm:text-[12px] font-bold">0,00</span>
                  </div>
                  <div className="p-3 border-black">
                     <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400">Atualização</span>
                     <span className="text-[10px] sm:text-[12px] font-bold">0,00</span>
                  </div>
                  <div className="p-3 bg-slate-50 border-black">
                     <span className="block text-[8px] sm:text-[9px] font-black uppercase text-slate-400 font-bold">Total Pagar</span>
                     <span className="text-[14px] sm:text-[16px] font-black text-[#003399]">{(showDam.valor * 0.05).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                  </div>
               </div>
            </div>

            <div className="flex-grow flex flex-col justify-center py-6 sm:py-12 no-print">
               <div className="border-t-2 border-dashed border-slate-300 w-full h-px relative">
                  <div className="absolute left-1/2 -top-4 -translate-x-1/2 bg-white px-4 sm:px-6 py-1 border border-slate-200 rounded-full flex items-center gap-2">
                     <Icons.Dashboard />
                     <span className="text-[8px] sm:text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Recorte na linha pontilhada</span>
                  </div>
               </div>
            </div>

            {/* PARTE 2: VIA DO BANCO / PIX */}
            <div className="mt-4 relative bg-white border border-slate-100 p-2 sm:p-4 rounded-sm">
               <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
                  <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto">
                     <div className="w-12 h-12 sm:w-20 sm:h-20 bg-[#003399] rounded-sm flex items-center justify-center text-white font-black text-xl sm:text-3xl shadow-md border-[2px] border-white flex-shrink-0">NC</div>
                     <div>
                        <h2 className="text-[16px] sm:text-[26px] font-black text-[#003399] tracking-tighter leading-none uppercase">Documento de Arrecadação</h2>
                        <p className="text-[9px] sm:text-[11px] font-bold text-slate-500 uppercase tracking-tight mt-1 px-0.5">Prefeitura de Nova Colinas - MA | Secretaria de Finanças</p>
                     </div>
                  </div>
                  <div className="text-right w-full sm:w-auto">
                     <span className="text-[10px] sm:text-[12px] font-black text-black uppercase block tracking-tighter bg-emerald-50 px-3 py-1 border border-emerald-100 rounded-sm text-center">PAGUE COM O PIX</span>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row justify-between items-start gap-4 sm:gap-5 min-h-[140px]">
                  <div className="w-full sm:flex-1 flex flex-col justify-between gap-4 sm:h-full pt-1">
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[6px] sm:gap-[8px]">
                        {[
                           { val: "8585000000", dv: "2" },
                           { val: "82050328260", dv: "5" },
                           { val: "51070826026", dv: "7" },
                           { val: "08016994303", dv: "6" }
                        ].map((item, idx) => (
                           <div key={idx} className="border-[1.5px] border-black px-2 py-[2px] sm:py-[3px] bg-white flex items-center justify-between flex-1 shadow-sm">
                              <span className="font-mono text-[12px] sm:text-[15px] font-bold tracking-tight text-black">{item.val}</span>
                              <span className="font-mono text-[12px] sm:text-[15px] font-black text-black ml-2 sm:ml-4 border-l border-black pl-2">{item.dv}</span>
                           </div>
                        ))}
                     </div>
                     <div className="mt-2 sm:mt-5 w-full h-[50px] sm:h-[70px]">
                        <BarcodeVisual />
                     </div>
                  </div>
                  <div className="w-full sm:w-[280px] flex flex-col justify-between gap-2 sm:h-full text-black bg-slate-50/50 p-3 border border-slate-200 rounded-sm">
                     <div className="flex justify-between border-b border-slate-300 py-[2px]">
                        <span className="text-[10px] sm:text-[11px] font-black text-slate-500 uppercase">CNPJ:</span>
                        <span className="text-[12px] sm:text-[14px] font-black tracking-tight">01.608.768/0001-05</span>
                     </div>
                     <div className="flex justify-between border-b border-slate-300 py-[2px]">
                        <span className="text-[10px] sm:text-[11px] font-black text-slate-500 uppercase">Número:</span>
                        <span className="text-[12px] sm:text-[14px] font-black tracking-tight">07.08.26026.0801</span>
                     </div>
                     <div className="flex justify-between border-b border-slate-300 py-[2px]">
                        <span className="text-[10px] sm:text-[11px] font-black text-slate-500 uppercase">Vencimento:</span>
                        <span className="text-[12px] sm:text-[15px] font-black text-rose-700">20/02/2026</span>
                     </div>
                     <div className="flex justify-between items-center py-1.5 mt-1 bg-white border-2 border-[#003399] px-3 rounded-sm">
                        <span className="text-[10px] sm:text-[11px] font-black text-[#003399] uppercase">Total (R$):</span>
                        <span className="text-[16px] sm:text-[20px] font-black text-[#003399]">{(showDam.valor * 0.05).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
                     </div>
                  </div>
                  <div className="w-full sm:w-auto flex flex-col items-center h-full justify-center mt-4 sm:mt-0">
                     <div className="border-[2px] border-black p-1.5 bg-white aspect-square w-[100px] sm:w-[125px] h-[100px] sm:h-[125px] flex items-center justify-center shadow-md">
                        <img 
                           src={generateQrCodeUrl(`PIX-NC-DAM-${showDam.numero}-FINAL-V1`)} 
                           alt="QR PIX" 
                           className="w-full h-full object-contain"
                        />
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        /* ESTILO PARA VISUALIZAÇÃO EM TELA */
        .fixed.inset-0 {
           z-index: 100 !important;
        }

        /* CONFIGURAÇÃO GLOBAL DE IMPRESSÃO */
        @media print {
          /* Esconder absolutamente tudo por padrão */
          body * { 
            visibility: hidden !important; 
          }
          
          /* Esconder elementos de interface indesejados */
          .no-print, header, footer, aside, button, nav { 
            display: none !important; 
          }
          
          /* Tornar o modal e seus descendentes visíveis */
          .fixed.inset-0, 
          .fixed.inset-0 div {
            visibility: visible !important;
            background: white !important;
          }

          /* Garantir que o modal ocupe a página inteira sem fundos escuros */
          .fixed.inset-0 {
            position: absolute !important;
            top: 0 !important;
            left: 0 !important;
            width: 100% !important;
            height: auto !important;
            background: white !important;
            display: block !important;
          }

          /* Resetar o container do documento para as dimensões A4 */
          .fixed.inset-0 > div {
            position: relative !important;
            width: 210mm !important;
            margin: 0 auto !important;
            padding: 0 !important;
            border: none !important;
            box-shadow: none !important;
            visibility: visible !important;
          }

          /* Garantir que cada elemento dentro do documento seja visível */
          .fixed.inset-0 > div * {
            visibility: visible !important;
            opacity: 1 !important;
          }

          @page {
            size: A4 portrait;
            margin: 0mm;
          }
          
          html, body {
            background: white !important;
            width: 210mm;
            height: auto;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
          }
        }
        
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default NfseSearch;
