
import React, { useState } from 'react';
import { CloudIcon, CheckCircleIcon, RefreshCwIcon, AlertCircleIcon, ShieldCheckIcon } from 'lucide-react';

const GoogleDriveIntegration: React.FC = () => {
  const [isLinked, setIsLinked] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleLink = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsLinked(true);
      setIsSyncing(false);
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-10 border-b border-slate-50 bg-gradient-to-br from-blue-50/50 to-transparent relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
             <CloudIcon size={160} />
          </div>
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center border-2 border-blue-50">
              <CloudIcon size={40} className="text-red-600" />
            </div>
            <div>
              <h2 className="text-3xl font-black text-blue-950 uppercase tracking-tighter leading-none">Conexão Google Cloud</h2>
              <p className="text-slate-500 font-medium mt-2">Sincronização redundante para seus ativos My Ti Cloud</p>
            </div>
          </div>
        </div>

        <div className="p-10 space-y-10">
          {isLinked ? (
            <div className="space-y-8">
              <div className="flex items-start gap-5 p-6 bg-red-50 rounded-2xl border border-red-100">
                <CheckCircleIcon className="text-red-600 shrink-0" size={28} />
                <div>
                  <h4 className="font-black text-red-900 uppercase text-sm tracking-widest">Rede Vinculada</h4>
                  <p className="text-sm text-red-800/80 font-medium mt-1">Conta: <span className="font-bold">admin@myticloud.com</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-blue-950 uppercase text-xs tracking-widest">Sincronização Ativa</span>
                    <div className="w-12 h-6 bg-red-600 rounded-full relative cursor-pointer shadow-inner">
                      <div className="w-4 h-4 bg-white rounded-full absolute right-1 top-1 shadow-md"></div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium uppercase tracking-tight">Upload automático de novos instaladores para a nuvem.</p>
                </div>

                <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-blue-950 uppercase text-xs tracking-widest">Diretório Root</span>
                    <button className="text-red-600 text-[10px] font-black uppercase tracking-widest hover:underline">Configurar</button>
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-white rounded-xl text-[10px] font-black text-blue-900 border border-slate-200">
                    MY_DRIVE / <span className="text-red-600">MY_TI_CLOUD</span> / REPOSITORY
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center pt-6 gap-4">
                <button 
                  onClick={() => setIsLinked(false)}
                  className="text-slate-400 text-xs font-black uppercase tracking-widest hover:text-red-600 px-6 py-3 rounded-xl transition-all"
                >
                  Desconectar Unidade
                </button>
                <button 
                  className="w-full sm:w-auto flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-red-200"
                >
                  <RefreshCwIcon size={20} className={isSyncing ? 'animate-spin' : ''} />
                  Forçar Sincronização
                </button>
              </div>
            </div>
          ) : (
            <div className="py-16 text-center max-w-xl mx-auto space-y-10">
              <div className="space-y-4">
                <h3 className="text-2xl font-black text-blue-950 uppercase tracking-tighter">Expanda seu Armazenamento</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Vincule seu Google Drive ao My Ti Cloud para automatizar backups, versionamento de scripts e acesso multiplataforma via navegador ou app mobile.
                </p>
              </div>

              <button 
                onClick={handleLink}
                disabled={isSyncing}
                className="w-full flex items-center justify-center gap-4 bg-blue-950 hover:bg-black text-white px-10 py-5 rounded-3xl font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50 shadow-2xl shadow-blue-200 border-b-4 border-blue-900 active:border-b-0 active:translate-y-1"
              >
                {isSyncing ? (
                   <RefreshCwIcon className="animate-spin text-red-500" size={24} />
                ) : (
                  <>
                    <img src="https://www.gstatic.com/images/branding/product/2x/drive_2020q4_48dp.png" className="w-8 h-8" alt="Drive" />
                    Autorizar Google Cloud
                  </>
                )}
              </button>

              <div className="flex items-start gap-4 text-left p-6 bg-blue-50/50 rounded-2xl border-2 border-blue-100/50">
                <ShieldCheckIcon size={24} className="text-red-600 shrink-0" />
                <p className="text-[10px] text-blue-900/70 font-black uppercase leading-relaxed tracking-wider">
                  Protocolo OAuth2 seguro. O My Ti Cloud acessará apenas a pasta designada para o repositório, garantindo a privacidade total do seu Drive pessoal.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoogleDriveIntegration;
