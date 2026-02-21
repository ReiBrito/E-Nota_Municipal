
import React from 'react';
import { Icons } from '../constants';
import { UserRole } from '../types';

interface SidebarProps {
  currentView: string;
  setView: (view: string) => void;
  userRole: UserRole;
  onLogout: () => void;
  isOpen?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, userRole, onLogout, isOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Início / Dashboard', icon: Icons.Dashboard, roles: [UserRole.ADMIN, UserRole.FISCAL, UserRole.CONTRIBUINTE] },
    { id: 'taxpayers', label: 'Contribuintes', icon: Icons.Users, roles: [UserRole.ADMIN, UserRole.FISCAL] },
    { id: 'issue', label: 'Emissão de NFS-e', icon: Icons.Invoice, roles: [UserRole.CONTRIBUINTE, UserRole.ADMIN] },
    { id: 'search', label: 'Consultar Notas', icon: Icons.Search, roles: [UserRole.ADMIN, UserRole.FISCAL, UserRole.CONTRIBUINTE] },
    { id: 'fiscal', label: 'Fiscalização', icon: Icons.AlertCircle, roles: [UserRole.ADMIN, UserRole.FISCAL] },
    { id: 'logs', label: 'Segurança e Auditoria', icon: Icons.Shield, roles: [UserRole.ADMIN, UserRole.FISCAL] },
    { id: 'settings', label: 'Parametrização', icon: Icons.Settings, roles: [UserRole.ADMIN] },
  ];

  return (
    <aside className={`
      fixed inset-y-0 left-0 z-50 w-64 bg-[#0f172a] text-slate-300 flex flex-col h-screen border-r border-slate-800 transition-transform duration-300 transform
      lg:translate-x-0 lg:static lg:inset-auto
      ${isOpen ? 'translate-x-0' : '-translate-x-full'}
    `}>
      <div className="h-16 flex items-center px-6 border-b border-slate-800 bg-[#1e293b]">
        <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-lg mr-3">N</div>
        <div className="flex flex-col">
          <span className="text-base font-bold text-white leading-tight uppercase tracking-wide">E-Nota</span>
          <span className="text-[10px] text-blue-400 font-bold uppercase tracking-tighter">Portal Municipal</span>
        </div>
      </div>

      <nav className="flex-1 mt-4 overflow-y-auto custom-scrollbar">
        <p className="px-6 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Menu Principal</p>
        <ul className="mt-2">
          {menuItems
            .filter(item => item.roles.includes(userRole))
            .map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-6 py-3.5 transition-all text-sm font-medium border-l-4 ${
                  currentView === item.id 
                    ? 'bg-blue-600/10 text-white border-blue-600' 
                    : 'text-slate-400 border-transparent hover:bg-slate-800 hover:text-slate-100'
                }`}
              >
                <div className={`${currentView === item.id ? 'text-blue-500' : 'text-slate-500'}`}>
                  <item.icon />
                </div>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-rose-500 hover:bg-rose-500/5 rounded transition-all font-semibold text-xs uppercase tracking-wider"
        >
          <Icons.Logout />
          Encerrar Sessão
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
