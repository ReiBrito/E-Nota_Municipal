
import React, { useState } from 'react';
import { Icons } from '../constants';
import { User, UserRole } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [method, setMethod] = useState<'password' | 'certificate'>('password');
  const [step, setStep] = useState<'login' | '2fa'>('login');
  const [loading, setLoading] = useState(false);
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handlePrimaryLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulação de delay de rede governamental
    setTimeout(() => {
      setLoading(false);
      setStep('2fa');
    }, 1000);
  };

  const handleVerify2FA = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      let mockUser: User;
      
      // Lógica de perfis baseada no identificador de teste
      if (identifier.includes('12.345.678') || identifier === 'contribuinte') {
        mockUser = {
          id: '101',
          name: 'Tech Solutions LTDA',
          document: '12.345.678/0001-90',
          role: UserRole.CONTRIBUINTE,
          email: 'financeiro@tech.com.br',
          twoFactorEnabled: true,
          needsProfileCompletion: true, // Simula o roteiro operacional: Primeiro acesso
        };
      } else {
        mockUser = {
          id: '1',
          name: 'Carlos Eduardo (Fiscal)',
          document: '123.456.789-00',
          role: UserRole.ADMIN,
          email: 'admin@prefeitura.gov.br',
          twoFactorEnabled: true,
        };
      }
      onLogin(mockUser);
    }, 800);
  };

  const fillTestCredentials = (type: 'contribuinte' | 'prefeitura') => {
    if (type === 'contribuinte') {
      setIdentifier('12.345.678/0001-90');
      setPassword('contribuinte123');
    } else {
      setIdentifier('123.456.789-00');
      setPassword('admin123');
    }
  };

  return (
    <div className="h-screen w-full bg-[#f1f5f9] flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-sm">
        {/* Cabeçalho Institucional */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-[#1e3a8a] rounded flex items-center justify-center text-white text-3xl font-bold shadow-md border-2 border-white">
              N
            </div>
          </div>
          <h1 className="text-xl font-bold text-slate-800 uppercase tracking-widest">E-Nota Municipal</h1>
          <p className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-tighter">Portal de Serviços e Gestão Tributária</p>
        </div>

        {/* Box de Login Tradicional */}
        <div className="bg-white border border-slate-200 shadow-xl rounded-sm overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 flex">
             <button 
                onClick={() => setMethod('password')}
                className={`flex-1 py-3 text-[10px] font-bold uppercase transition-all ${method === 'password' ? 'bg-white text-blue-800 border-b-2 border-blue-800' : 'text-slate-400 hover:text-slate-600'}`}
             >
                Usuário e Senha
             </button>
             <button 
                onClick={() => setMethod('certificate')}
                className={`flex-1 py-3 text-[10px] font-bold uppercase transition-all ${method === 'certificate' ? 'bg-white text-blue-800 border-b-2 border-blue-800' : 'text-slate-400 hover:text-slate-600'}`}
             >
                Certificado ICP-Brasil
             </button>
          </div>

          <div className="p-8">
            {step === 'login' ? (
              method === 'password' ? (
                <form onSubmit={handlePrimaryLogin} className="space-y-5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">CPF ou CNPJ</label>
                    <input 
                      type="text" 
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="000.000.000-00" 
                      className="w-full border border-slate-300 px-4 py-2.5 rounded-sm text-sm focus:border-blue-700 outline-none transition-all placeholder:text-slate-300 font-medium"
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">Sua Senha de Acesso</label>
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••" 
                      className="w-full border border-slate-300 px-4 py-2.5 rounded-sm text-sm focus:border-blue-700 outline-none transition-all placeholder:text-slate-300"
                      required
                    />
                  </div>
                  <button 
                    disabled={loading}
                    className="w-full bg-[#1e3a8a] hover:bg-blue-900 text-white font-bold py-3 text-xs uppercase tracking-[0.2em] transition-all shadow-md active:scale-95 disabled:opacity-70"
                  >
                    {loading ? 'Validando Credenciais...' : 'Acessar o Sistema'}
                  </button>
                  <div className="flex justify-between items-center pt-2">
                     <button type="button" className="text-[10px] text-blue-800 font-bold hover:underline">Esqueci minha senha</button>
                     <button type="button" className="text-[10px] text-blue-800 font-bold hover:underline">Novo Cadastro</button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-4 space-y-6">
                   <div className="w-12 h-12 bg-blue-50 text-blue-800 rounded-full flex items-center justify-center mx-auto border border-blue-100">
                      <Icons.Shield />
                   </div>
                   <p className="text-xs text-slate-600 leading-relaxed font-medium">Acesse o portal utilizando seu certificado digital <strong>e-CPF</strong> ou <strong>e-CNPJ</strong> (A1 ou A3).</p>
                   <button className="w-full bg-slate-800 text-white font-bold py-3 text-xs uppercase tracking-widest hover:bg-black transition-all shadow-sm">
                      Carregar Certificado
                   </button>
                </div>
              )
            ) : (
              <form onSubmit={handleVerify2FA} className="space-y-6">
                 <div className="text-center space-y-2">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">Verificação em Duas Etapas</h3>
                    <p className="text-[10px] text-slate-500 uppercase font-medium">Enviamos um código para o e-mail cadastrado</p>
                 </div>
                 <div className="flex justify-center gap-2">
                    {[1,2,3,4,5,6].map(i => (
                      <input key={i} type="text" maxLength={1} defaultValue={i+2} className="w-9 h-12 border border-slate-300 text-center font-bold text-lg outline-none focus:border-blue-700 bg-slate-50" />
                    ))}
                 </div>
                 <button className="w-full bg-blue-800 text-white font-bold py-3 text-xs uppercase tracking-[0.2em] shadow-lg">Confirmar Identidade</button>
                 <button type="button" onClick={() => setStep('login')} className="w-full text-[10px] text-slate-400 font-bold uppercase hover:text-slate-600 transition-colors">Voltar para Login</button>
              </form>
            )}
          </div>
        </div>

        {/* Credenciais de Teste - Módulo 1 */}
        <div className="mt-6 bg-amber-50 border border-amber-200 p-4 rounded-sm">
           <h4 className="text-[10px] font-black text-amber-800 uppercase mb-3 tracking-widest flex items-center gap-2">
              <Icons.AlertCircle /> Credenciais de Demonstração
           </h4>
           <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => fillTestCredentials('contribuinte')}
                className="text-left p-2 bg-white border border-amber-200 hover:border-amber-400 transition-all group"
              >
                 <span className="block text-[9px] font-bold text-slate-400 uppercase">Perfil Contribuinte</span>
                 <span className="block text-[10px] font-bold text-amber-900 group-hover:text-blue-700 leading-tight">Tech Solutions (Primeiro Acesso)</span>
              </button>
              <button 
                onClick={() => fillTestCredentials('prefeitura')}
                className="text-left p-2 bg-white border border-amber-200 hover:border-amber-400 transition-all group"
              >
                 <span className="block text-[9px] font-bold text-slate-400 uppercase">Perfil Prefeitura</span>
                 <span className="block text-[10px] font-bold text-amber-900 group-hover:text-blue-700 leading-tight">Fiscal de Tributos (Validação)</span>
              </button>
           </div>
        </div>

        {/* Footer com Conformidade */}
        <div className="mt-8 text-center space-y-2">
           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Portal Oficial - Todos os direitos reservados</p>
           <div className="flex justify-center gap-4 text-[9px] font-bold text-blue-800/50 uppercase">
              <a href="#" className="hover:underline">Privacidade</a>
              <a href="#" className="hover:underline">Termos de Uso</a>
              <a href="#" className="hover:underline">Ajuda</a>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
