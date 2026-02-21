
import React, { useState } from 'react';
import { analyzeFiscalInconsistency } from '../services/gemini';
import { Icons } from '../constants';

const FiscalPanel: React.FC = () => {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const mockNfse = {
    numero: 4052,
    prestador: "Tech Solutions LTDA",
    tomador: "Construtora Alfa",
    valor: 150000,
    iss: 3000,
    aliquota: 2,
    discriminacao: "Consultoria em software e desenvolvimento de sistemas para gestão de RH em larga escala."
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    const analysis = await analyzeFiscalInconsistency(mockNfse);
    setResult(analysis);
    setAnalyzing(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Monitoramento Fiscal</h1>
          <p className="text-slate-500 mt-1">Ferramentas de auditoria e análise de risco auxiliadas por IA.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-4">Critérios de Alerta</h3>
            <div className="space-y-4">
              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Divergência de Alíquota CNAE</span>
              </label>
              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Notas com Valores Atípicos</span>
              </label>
              <label className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl cursor-pointer hover:bg-slate-100 transition-colors">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Emissão Recorrente Mesmo Tomador</span>
              </label>
            </div>
            <button className="w-full mt-6 py-2 px-4 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">Atualizar Filtros</button>
          </div>

          <div className="bg-blue-600 p-6 rounded-2xl shadow-lg shadow-blue-200 text-white">
            <h3 className="font-bold mb-2">DICA DO FISCAL</h3>
            <p className="text-sm text-blue-100 leading-relaxed">
              O sistema detectou um aumento de 15% na emissão de notas no setor de Construção Civil este mês. Recomenda-se auditoria em contratos de subempreitada.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Análise de Risco Inteligente</h3>
                <p className="text-slate-500">Selecione uma nota fiscal para processar análise de inconsistência via Gemini AI.</p>
              </div>
              <button 
                onClick={handleAnalyze}
                disabled={analyzing}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                  analyzing ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200'
                }`}
              >
                {analyzing ? (
                  <span className="animate-spin rounded-full h-4 w-4 border-2 border-slate-300 border-t-slate-600"></span>
                ) : <Icons.AlertCircle />}
                {analyzing ? 'Analisando...' : 'Iniciar Auditoria IA'}
              </button>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="px-3 py-1 bg-slate-200 text-slate-700 text-xs font-bold rounded-full">CASO DE TESTE</span>
                <span className="text-sm text-slate-500">NFS-e Nº {mockNfse.numero}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold">Prestador</p>
                  <p className="font-semibold text-slate-800">{mockNfse.prestador}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 uppercase font-bold">Valor Total</p>
                  <p className="font-semibold text-slate-800">R$ {mockNfse.valor.toLocaleString('pt-BR')}</p>
                </div>
              </div>
            </div>

            {result && (
              <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
                <div className="flex items-center gap-6 p-6 bg-emerald-50 border border-emerald-100 rounded-2xl">
                  <div className={`text-3xl font-black ${result.scoreRisco > 50 ? 'text-rose-600' : 'text-emerald-600'}`}>
                    {result.scoreRisco}%
                  </div>
                  <div>
                    <h4 className="font-bold text-emerald-900">Escore de Risco Fiscal</h4>
                    <p className="text-sm text-emerald-700">Probabilidade de irregularidade baseada em padrões históricos.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-2 h-6 bg-blue-600 rounded-full"></span>
                    Inconsistências Encontradas
                  </h4>
                  <ul className="space-y-2">
                    {result.inconsistencias.map((inc: string, idx: number) => (
                      <li key={idx} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm text-sm text-slate-700">
                        <span className="text-rose-500">●</span> {inc}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 bg-indigo-50 border border-indigo-100 rounded-2xl">
                  <h4 className="font-bold text-indigo-900 mb-2">Recomendação do Sistema</h4>
                  <p className="text-sm text-indigo-800 leading-relaxed italic">"{result.recomendacaoFiscal}"</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiscalPanel;
