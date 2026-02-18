
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { HardDriveIcon, CloudIcon, FileTextIcon, MoreVerticalIcon, ExternalLinkIcon, TrendingUpIcon } from 'lucide-react';

const data = [
  { name: 'OS', value: 45, color: '#dc2626' }, // Red-600
  { name: 'Apps', value: 25, color: '#1e3a8a' }, // Blue-900
  { name: 'Drivers', value: 15, color: '#ef4444' }, // Red-500
  { name: 'Scripts', value: 10, color: '#3b82f6' }, // Blue-500
  { name: 'Outros', value: 5, color: '#64748b' },
];

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Dashboard Central</h1>
          <p className="text-slate-500 text-sm font-medium">Visão estratégica da infraestrutura My Ti Cloud</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-2">
          <TrendingUpIcon size={16} className="text-red-500" />
          <span className="text-xs font-bold text-slate-600">+12% de uso este mês</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-all">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Armazenamento Total</p>
            <h3 className="text-3xl font-black text-blue-950 mt-1">2.4 TB</h3>
            <div className="mt-3 w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-red-600 w-3/4 rounded-full"></div>
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-2xl text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
            <HardDriveIcon size={24} />
          </div>
        </div>

        <div className="bg-blue-900 p-6 rounded-2xl shadow-xl border border-blue-800 flex items-center justify-between group hover:bg-blue-950 transition-all">
          <div>
            <p className="text-blue-300 text-xs font-bold uppercase tracking-widest">Google Drive Sync</p>
            <h3 className="text-3xl font-black text-white mt-1">Ativo</h3>
            <p className="text-xs text-red-400 mt-2 font-bold uppercase">Sincronizado há 2min</p>
          </div>
          <div className="bg-blue-800 p-4 rounded-2xl text-white">
            <CloudIcon size={24} />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:shadow-md transition-all">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Total de Ativos</p>
            <h3 className="text-3xl font-black text-blue-950 mt-1">1,248</h3>
            <p className="text-xs text-blue-500 mt-2 font-semibold">Arquivos organizados por IA</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <FileTextIcon size={24} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-blue-950 uppercase text-sm tracking-wider">Distribuição por Categoria</h3>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-red-600"></span>
              <span className="w-3 h-3 rounded-full bg-blue-900"></span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px'}}
                />
                <Bar dataKey="value" radius={[8, 8, 0, 0]} barSize={45}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Files */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="font-black text-blue-950 uppercase text-sm tracking-wider mb-8">Fluxo Recente</h3>
          <div className="space-y-5 flex-1">
            {[
              { name: 'Windows_11_Pro_x64.iso', time: '12m atrás', icon: '💿', color: 'bg-blue-50' },
              { name: 'Google_Chrome_Offline.msi', time: '1h atrás', icon: '🌐', color: 'bg-red-50' },
              { name: 'Office_2024_Script.bat', time: '3h atrás', icon: '📜', color: 'bg-blue-50' },
              { name: 'Nvidia_Drivers_v550.exe', time: '5h atrás', icon: '🛠️', color: 'bg-red-50' },
            ].map((file, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-3 rounded-2xl transition-all border border-transparent hover:border-slate-100">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 ${file.color} rounded-xl flex items-center justify-center text-2xl shadow-inner`}>
                    {file.icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-blue-950 truncate w-32 md:w-40">{file.name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{file.time}</p>
                  </div>
                </div>
                <ExternalLinkIcon size={16} className="text-slate-300 group-hover:text-red-500 transition-colors" />
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-3 border-2 border-slate-50 rounded-xl text-xs font-black text-blue-900 uppercase tracking-widest hover:bg-slate-50 hover:border-slate-100 transition-all">
            Explorar Tudo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
