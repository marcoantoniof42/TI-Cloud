
import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import FileExplorer from './components/FileExplorer';
import GoogleDriveIntegration from './components/GoogleDriveIntegration';
import { ShieldAlertIcon, LockIcon, UserIcon, CloudIcon, AlertCircleIcon, MailIcon, ArrowLeftIcon, UserPlusIcon } from 'lucide-react';

type AuthView = 'LOGIN' | 'REGISTER' | 'FORGOT_PASSWORD';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [authView, setAuthView] = useState<AuthView>('LOGIN');
  
  // Login States
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Register States
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  
  // Forgot Password State
  const [forgotEmail, setForgotEmail] = useState('');
  const [recoverySent, setRecoverySent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUsername === 'admin' && loginPassword === '030356') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Usuário ou senha incorretos.');
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate registration
    alert(`Conta para ${regUsername} criada com sucesso! Use suas credenciais para logar.`);
    setAuthView('LOGIN');
  };

  const handleRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    setRecoverySent(true);
    // In a real app, this would call an API
  };

  const user = {
    name: regName || 'Admin IT',
    email: regEmail || 'admin@myticloud.com',
    avatar: 'https://picsum.photos/200',
    isGoogleLinked: true
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-blue-950 flex items-center justify-center p-4">
        <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
          
          {/* Header Branding */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-4 bg-red-600 rounded-3xl mb-4 shadow-xl shadow-red-900/40 border-2 border-white/20 cursor-pointer" onClick={() => setAuthView('LOGIN')}>
              <CloudIcon className="text-white" size={32} />
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">My Ti <span className="text-red-500">Cloud</span></h1>
            <p className="text-blue-200 mt-2 font-medium italic">Seu repositório inteligente de TI</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-white/10">
            
            {/* LOGIN VIEW */}
            {authView === 'LOGIN' && (
              <div className="p-8">
                <form onSubmit={handleLogin} className="space-y-6">
                  <h2 className="text-xl font-black text-blue-950 uppercase tracking-widest text-center mb-2">Acesso Restrito</h2>
                  
                  {loginError && (
                    <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center gap-3 animate-shake">
                      <AlertCircleIcon size={18} />
                      <span className="text-sm font-medium">{loginError}</span>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Usuário</label>
                    <div className="relative">
                      <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text" 
                        required
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none transition-all placeholder:text-slate-300"
                        placeholder="Ex: admin"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Senha</label>
                      <button type="button" onClick={() => setAuthView('FORGOT_PASSWORD')} className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-red-600 transition-colors">Esqueceu a senha?</button>
                    </div>
                    <div className="relative">
                      <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="password" 
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none transition-all"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-red-200 uppercase tracking-widest text-sm"
                  >
                    Entrar no Cofre
                  </button>

                  <div className="pt-2 text-center">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">
                      Novo por aqui? <button type="button" onClick={() => setAuthView('REGISTER')} className="text-blue-600 hover:text-red-600 font-black">Crie sua conta</button>
                    </p>
                  </div>
                </form>
              </div>
            )}

            {/* REGISTER VIEW */}
            {authView === 'REGISTER' && (
              <div className="p-8">
                <form onSubmit={handleRegister} className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <button type="button" onClick={() => setAuthView('LOGIN')} className="p-2 text-slate-400 hover:text-blue-900 transition-colors">
                      <ArrowLeftIcon size={20} />
                    </button>
                    <h2 className="text-xl font-black text-blue-950 uppercase tracking-widest">Nova Conta</h2>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Nome Completo</label>
                    <input 
                      type="text" 
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none text-sm"
                      placeholder="Seu Nome"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Usuário</label>
                    <input 
                      type="text" 
                      required
                      value={regUsername}
                      onChange={(e) => setRegUsername(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none text-sm"
                      placeholder="Username"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">E-mail</label>
                    <input 
                      type="email" 
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none text-sm"
                      placeholder="email@empresa.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Senha</label>
                    <input 
                      type="password" 
                      required
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none text-sm"
                      placeholder="••••••••"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-blue-900 hover:bg-blue-950 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-blue-200 uppercase tracking-widest text-xs mt-4"
                  >
                    Finalizar Cadastro
                  </button>
                </form>
              </div>
            )}

            {/* FORGOT PASSWORD VIEW */}
            {authView === 'FORGOT_PASSWORD' && (
              <div className="p-8">
                <form onSubmit={handleRecovery} className="space-y-6">
                  <div className="flex items-center gap-2 mb-2">
                    <button type="button" onClick={() => setAuthView('LOGIN')} className="p-2 text-slate-400 hover:text-blue-900 transition-colors">
                      <ArrowLeftIcon size={20} />
                    </button>
                    <h2 className="text-xl font-black text-blue-950 uppercase tracking-widest">Recuperação</h2>
                  </div>

                  {recoverySent ? (
                    <div className="text-center py-6 space-y-4">
                      <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                        <MailIcon size={32} />
                      </div>
                      <p className="text-sm text-slate-600 font-medium px-4">Enviamos as instruções de recuperação para <span className="font-bold text-blue-900">{forgotEmail}</span>.</p>
                      <button 
                        type="button" 
                        onClick={() => {setAuthView('LOGIN'); setRecoverySent(false);}} 
                        className="text-xs font-black text-red-600 uppercase tracking-widest hover:underline"
                      >
                        Voltar para o Login
                      </button>
                    </div>
                  ) : (
                    <>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">Insira seu e-mail cadastrado. Enviaremos um link seguro para você redefinir sua senha de acesso.</p>
                      
                      <div>
                        <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2">E-mail de Cadastro</label>
                        <div className="relative">
                          <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                          <input 
                            type="email" 
                            required
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none transition-all"
                            placeholder="seu@email.com"
                          />
                        </div>
                      </div>

                      <button 
                        type="submit"
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl transition-all shadow-lg shadow-red-200 uppercase tracking-widest text-xs"
                      >
                        Enviar Link de Redefinição
                      </button>
                    </>
                  )}
                </form>
              </div>
            )}
            
            <div className="bg-blue-50/50 p-6 border-t border-slate-100 flex items-center justify-center gap-2">
              <ShieldAlertIcon size={16} className="text-blue-600" />
              <span className="text-xs text-blue-900/60 font-bold uppercase tracking-widest">Segurança My Ti Cloud</span>
            </div>
          </div>
          
          <p className="text-center text-blue-300/60 text-[10px] mt-8 font-black uppercase tracking-widest">
            &copy; 2025 MY TI CLOUD - SYSTEM INFRASTRUCTURE
          </p>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      user={user} 
      onLogout={() => {
        setIsLoggedIn(false);
        setLoginUsername('');
        setLoginPassword('');
        setAuthView('LOGIN');
      }} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {activeTab === 'dashboard' && <Dashboard />}
      {activeTab === 'my-files' && <FileExplorer />}
      {activeTab === 'cloud' && <GoogleDriveIntegration />}
      {activeTab === 'security' && (
        <div className="flex flex-col items-center justify-center h-full py-20 text-center">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6 shadow-xl">
            <LockIcon size={40} />
          </div>
          <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tighter mb-2">Segurança de Dados</h2>
          <p className="text-slate-500 max-w-md font-medium">Controle de acesso granular e criptografia de ponta a ponta para seu cofre.</p>
        </div>
      )}
      {activeTab === 'settings' && (
        <div className="max-w-2xl mx-auto space-y-6">
           <h2 className="text-2xl font-black text-blue-950 uppercase tracking-tighter mb-8">Ajustes da Conta</h2>
           <div className="bg-white p-8 rounded-3xl border border-slate-200 space-y-6 shadow-xl">
              <h3 className="font-black text-red-600 uppercase text-xs tracking-widest">Painel Administrativo</h3>
              <div className="flex items-center justify-between py-3 border-b border-slate-50">
                <span className="font-bold text-slate-700">Notificações Críticas</span>
                <div className="w-11 h-6 bg-red-600 rounded-full relative cursor-pointer shadow-inner">
                   <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                </div>
              </div>
              <div className="flex items-center justify-between py-3">
                <span className="font-bold text-slate-700">Auto-backup Google Drive</span>
                <div className="w-11 h-6 bg-blue-900 rounded-full relative cursor-pointer shadow-inner">
                   <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1"></div>
                </div>
              </div>
           </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
