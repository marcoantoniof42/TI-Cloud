
import React, { useState } from 'react';
import { 
  FolderIcon, 
  CloudIcon, 
  ShieldCheckIcon, 
  SettingsIcon, 
  LogOutIcon, 
  SearchIcon, 
  PlusIcon,
  HardDriveIcon,
  MenuIcon,
  XIcon,
  LayoutDashboardIcon
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  onLogout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Painel Geral', icon: LayoutDashboardIcon },
    { id: 'my-files', label: 'Meus Arquivos', icon: FolderIcon },
    { id: 'cloud', label: 'Google Drive Sync', icon: CloudIcon },
    { id: 'security', label: 'Segurança', icon: ShieldCheckIcon },
    { id: 'settings', label: 'Configurações', icon: SettingsIcon },
  ];

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Sidebar - Deep Blue Theme */}
      <aside className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-blue-950 text-white transition-all duration-300 flex flex-col shadow-2xl z-20`}>
        <div className="p-6 flex items-center gap-3">
          <div className="bg-red-600 p-2 rounded-xl shadow-lg shadow-red-900/20">
            <CloudIcon size={24} className="text-white" />
          </div>
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight leading-none uppercase">My Ti</span>
              <span className="text-red-500 font-black text-sm tracking-widest leading-none">CLOUD</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-red-600 text-white shadow-lg shadow-red-900/20' 
                  : 'text-blue-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="font-semibold text-sm">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-4 p-3 text-red-400 hover:bg-red-400/10 rounded-xl transition-colors font-semibold text-sm"
          >
            <LogOutIcon size={20} />
            {isSidebarOpen && <span>Sair do Sistema</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg">
              {isSidebarOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </button>
            <div className="relative group">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-red-600" size={18} />
              <input 
                type="text" 
                placeholder="Buscar arquivos ou drivers..."
                className="pl-10 pr-4 py-2 bg-slate-50 border-transparent border focus:border-red-600 focus:bg-white rounded-xl w-64 lg:w-96 transition-all focus:outline-none text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-xl font-bold text-sm transition-all shadow-lg shadow-red-100 uppercase tracking-tight">
              <PlusIcon size={18} />
              <span className="hidden sm:inline">Novo Arquivo</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-blue-900 uppercase">{user.name}</p>
                <p className="text-[10px] text-slate-400 font-medium">Administrator</p>
              </div>
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-900 to-blue-950 flex items-center justify-center text-white font-bold border-2 border-white shadow-md">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 bg-slate-50/30">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
