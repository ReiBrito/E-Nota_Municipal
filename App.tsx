
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import NfseIssueForm from './components/NfseIssueForm';
import FiscalPanel from './components/FiscalPanel';
import Auth from './components/Auth';
import AccessLogs from './components/AccessLogs';
import TaxpayerManagement from './components/TaxpayerManagement';
import MunicipalSettings from './components/MunicipalSettings';
import TaxpayerProfile from './components/TaxpayerProfile';
import NfseSearch from './components/NfseSearch';
import { User, UserRole } from './types';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setView] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleLogin = (user: User) => {
    if (user.role === UserRole.CONTRIBUINTE && user.needsProfileCompletion) {
      setView('complete-profile');
    }
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleProfileComplete = () => {
    if (currentUser) {
      setCurrentUser({ ...currentUser, needsProfileCompletion: false });
      setView('dashboard');
    }
  };

  const closeSidebar = () => setIsSidebarOpen(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  if (!currentUser) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    if (currentUser.role === UserRole.CONTRIBUINTE && currentUser.needsProfileCompletion && currentView !== 'complete-profile') {
      return <TaxpayerProfile onComplete={handleProfileComplete} initialData={{ document: currentUser.document, name: currentUser.name }} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'complete-profile':
        return <TaxpayerProfile onComplete={handleProfileComplete} initialData={{ document: currentUser.document, name: currentUser.name }} />;
      case 'taxpayers':
        return <TaxpayerManagement />;
      case 'issue':
        return <NfseIssueForm />;
      case 'search':
        return <NfseSearch user={currentUser} />;
      case 'fiscal':
        return <FiscalPanel />;
      case 'logs':
        return <AccessLogs />;
      case 'settings':
        return <MunicipalSettings />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400 border-2 border-dashed border-slate-200 rounded-sm p-6 text-center">
            <h2 className="text-lg sm:text-xl font-bold text-slate-700 uppercase tracking-widest">Página em Construção</h2>
            <p className="text-[10px] sm:text-xs font-medium uppercase mt-2">Esta funcionalidade será disponibilizada em breve.</p>
            <button onClick={() => setView('dashboard')} className="mt-6 px-6 py-2 bg-blue-700 text-white font-bold text-xs uppercase tracking-widest">Voltar ao Início</button>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f1f5f9] relative">
      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <Sidebar 
        currentView={currentView} 
        setView={(view) => { setView(view); closeSidebar(); }} 
        userRole={currentUser.role} 
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
      />
      
      <main className="flex-1 flex flex-col min-w-0 w-full overflow-x-hidden">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-10 flex items-center justify-between sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-3 sm:gap-8">
             <button 
               onClick={toggleSidebar}
               className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
               aria-label="Menu"
             >
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
             </button>

             <div className="flex flex-col">
                <span className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none">Município</span>
                <span className="text-xs sm:text-sm font-bold text-blue-900 uppercase mt-0.5 truncate max-w-[120px] sm:max-w-none">Nova Colinas - MA</span>
             </div>
             
             <div className="hidden md:block h-8 w-px bg-slate-200"></div>
             
             <div className="hidden sm:block px-3 py-1 bg-emerald-50 border border-emerald-200 text-[9px] sm:text-[10px] font-black text-emerald-700 rounded-sm uppercase">
                Produção
             </div>
          </div>
          
          <div className="flex items-center gap-3 sm:gap-6">
            <div className="flex flex-col text-right">
               <p className="text-[10px] sm:text-xs font-bold text-slate-900 leading-none truncate max-w-[80px] sm:max-w-[150px]">{currentUser.name}</p>
               <p className="text-[8px] sm:text-[10px] font-bold text-blue-700 mt-1 uppercase tracking-tighter">Papel: {currentUser.role}</p>
            </div>
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded bg-slate-100 border border-slate-200 overflow-hidden shadow-inner flex-shrink-0">
               <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${currentUser.name}`} alt="User" />
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-10 max-w-[1400px] w-full mx-auto flex-1">
          {renderContent()}
        </div>

        <footer className="px-4 sm:px-10 py-6 bg-slate-200/50 border-t border-slate-200 text-slate-500 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider">
           <div className="flex flex-col sm:flex-row justify-between items-center max-w-[1400px] mx-auto gap-4">
              <p className="text-center sm:text-left">© 2024 Portal de NFS-e - Nova Colinas - MA</p>
              <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
                 <a href="#" className="hover:text-blue-800">Manuais</a>
                 <a href="#" className="hover:text-blue-800">ABRASF</a>
                 <a href="#" className="hover:text-blue-800">Suporte</a>
              </div>
           </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
