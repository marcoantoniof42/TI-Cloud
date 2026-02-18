
import React, { useState, useRef } from 'react';
import { 
  FileIcon, 
  MoreHorizontalIcon, 
  DownloadIcon, 
  Share2Icon, 
  Trash2Icon,
  FilterIcon,
  CheckCircle2Icon,
  ZapIcon,
  ChevronRightIcon,
  PlusIcon,
  Edit3Icon,
  XIcon,
  CloudIcon,
  Loader2Icon,
  SaveIcon
} from 'lucide-react';
import { FileItem } from '../types';
import { describeSoftware, suggestCategory } from '../services/geminiService';

const MOCK_FILES: FileItem[] = [
  { id: '1', name: 'Windows_Server_2022_Standard.iso', size: '5.2 GB', type: 'iso', category: 'Sistemas Operacionais', updatedAt: '2023-11-20', isCloudSynced: true, downloadUrl: '#' },
  { id: '2', name: 'Docker_Desktop_v4.25.exe', size: '540 MB', type: 'installer', category: 'Aplicativos', updatedAt: '2023-11-19', isCloudSynced: true, downloadUrl: '#' },
  { id: '3', name: 'Cleanup_Temp_Files.ps1', size: '12 KB', type: 'script', category: 'Scripts & Automação', updatedAt: '2023-11-18', isCloudSynced: false, downloadUrl: '#' },
  { id: '4', name: 'Driver_Genius_2024.exe', size: '32 MB', type: 'installer', category: 'Drivers', updatedAt: '2023-11-15', isCloudSynced: true, downloadUrl: '#' },
  { id: '5', name: 'Ubuntu_24.04_LTS.iso', size: '2.4 GB', type: 'iso', category: 'Sistemas Operacionais', updatedAt: '2023-11-10', isCloudSynced: true, downloadUrl: '#' },
];

const FileExplorer: React.FC = () => {
  const [files, setFiles] = useState<FileItem[]>(MOCK_FILES);
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [aiDescription, setAiDescription] = useState<string>('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  
  // Modals
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Form States
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);

  const handleAiInsight = async (file: FileItem) => {
    setSelectedFile(file);
    setIsLoadingAi(true);
    const desc = await describeSoftware(file.name);
    setAiDescription(desc);
    setIsLoadingAi(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este arquivo do cofre e do Google Drive?')) {
      setFiles(files.filter(f => f.id !== id));
      if (selectedFile?.id === id) setSelectedFile(null);
    }
  };

  const openEditModal = (file: FileItem) => {
    setSelectedFile(file);
    setEditName(file.name);
    setEditCategory(file.category);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = () => {
    if (!selectedFile) return;
    const updatedFiles = files.map(f => 
      f.id === selectedFile.id ? { ...f, name: editName, category: editCategory } : f
    );
    setFiles(updatedFiles);
    setIsEditModalOpen(false);
    // Refresh AI if name changed
    if (editName !== selectedFile.name) handleAiInsight({ ...selectedFile, name: editName });
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    
    // Simulating Google Drive Sync
    setTimeout(async () => {
      const newFile: FileItem = {
        id: Math.random().toString(36).substr(2, 9),
        name: uploadFile?.name || 'Novo_Arquivo.zip',
        size: uploadFile ? `${(uploadFile.size / 1024 / 1024).toFixed(1)} MB` : '0 KB',
        type: 'other',
        category: 'Processando...',
        updatedAt: new Date().toISOString().split('T')[0],
        isCloudSynced: true,
        downloadUrl: '#'
      };

      // Use AI to auto-categorize
      const cat = await suggestCategory(newFile.name);
      newFile.category = cat;

      setFiles([newFile, ...files]);
      setIsUploading(false);
      setIsUploadModalOpen(false);
      setUploadFile(null);
      handleAiInsight(newFile);
    }, 2500);
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-blue-950 uppercase tracking-tight">Meus Arquivos</h1>
          <p className="text-slate-500 text-sm font-medium italic">Gerencie e sincronize seus ativos de TI com Google Drive</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 border-2 border-slate-100 rounded-xl bg-white hover:bg-slate-50 text-blue-950 font-bold text-xs uppercase tracking-widest transition-all shadow-sm">
            <FilterIcon size={16} />
            Filtros
          </button>
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg shadow-red-100"
          >
            <PlusIcon size={18} />
            Adicionar Arquivo
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
        <div className="xl:col-span-3">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-blue-50/30 border-b border-slate-100">
                    <th className="px-6 py-5 text-[10px] font-black text-blue-900 uppercase tracking-widest">Nome do Ativo</th>
                    <th className="px-6 py-5 text-[10px] font-black text-blue-900 uppercase tracking-widest">Categoria</th>
                    <th className="px-6 py-5 text-[10px] font-black text-blue-900 uppercase tracking-widest">Status Sync</th>
                    <th className="px-6 py-5 text-[10px] font-black text-blue-900 uppercase tracking-widest text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {files.map((file) => (
                    <tr 
                      key={file.id} 
                      className={`group hover:bg-slate-50/50 transition-all cursor-pointer ${selectedFile?.id === file.id ? 'bg-red-50/20' : ''}`}
                      onClick={() => handleAiInsight(file)}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all shadow-sm ${selectedFile?.id === file.id ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-900 group-hover:text-white'}`}>
                            <FileIcon size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-blue-950 text-sm truncate max-w-[200px] md:max-w-[350px]">{file.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase">{file.size} • {file.updatedAt}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-blue-50 text-blue-900 text-[10px] font-black rounded-lg uppercase tracking-wider border border-blue-100">
                          {file.category}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {file.isCloudSynced ? (
                          <div className="flex items-center gap-2 text-red-600">
                            <CloudIcon size={16} />
                            <span className="text-[10px] font-black uppercase tracking-tighter">Sincronizado</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-slate-300">
                            <Loader2Icon size={14} className="animate-spin" />
                            <span className="text-[10px] font-black uppercase tracking-tighter italic">Pendente</span>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={(e) => { e.stopPropagation(); openEditModal(file); }}
                            className="p-2 hover:bg-blue-900 hover:text-white text-slate-300 rounded-lg transition-all opacity-0 group-hover:opacity-100 shadow-lg shadow-blue-100"
                          >
                            <Edit3Icon size={16} />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); handleDelete(file.id); }}
                            className="p-2 hover:bg-red-600 hover:text-white text-slate-300 rounded-lg transition-all opacity-0 group-hover:opacity-100 shadow-lg shadow-red-100"
                          >
                            <Trash2Icon size={16} />
                          </button>
                          <ChevronRightIcon size={16} className="text-slate-200" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {files.length === 0 && (
              <div className="py-20 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-4 border-2 border-slate-50">
                   <FileIcon size={32} />
                </div>
                <p className="text-slate-400 font-bold uppercase text-xs tracking-widest">Nenhum arquivo encontrado</p>
                <button 
                  onClick={() => setIsUploadModalOpen(true)}
                  className="mt-4 text-blue-600 font-black text-xs uppercase hover:underline"
                >
                  Fazer meu primeiro upload
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Info Panel / AI Panel */}
        <div className="xl:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 sticky top-8">
            <div className="flex items-center gap-2 mb-6 text-red-600">
              <ZapIcon size={18} fill="currentColor" />
              <h3 className="font-black text-blue-950 text-sm uppercase tracking-widest">Análise do Cofre</h3>
            </div>

            {selectedFile ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
                <div>
                  <label className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Ficha Técnica</label>
                  <p className="text-blue-950 font-black break-words mt-1 text-base">{selectedFile.name}</p>
                </div>

                <div className="bg-blue-950 p-5 rounded-2xl border border-blue-900 shadow-inner">
                  <label className="text-[10px] text-red-500 uppercase font-black block mb-3 tracking-widest">Gemini Insights</label>
                  {isLoadingAi ? (
                    <div className="flex flex-col gap-2">
                      <div className="h-2 w-full bg-blue-900 rounded animate-pulse"></div>
                      <div className="h-2 w-3/4 bg-blue-900 rounded animate-pulse"></div>
                    </div>
                  ) : (
                    <p className="text-xs text-blue-50 leading-relaxed font-medium">{aiDescription}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <button 
                    onClick={() => openEditModal(selectedFile)}
                    className="flex flex-col items-center justify-center p-4 border-2 border-slate-50 rounded-2xl hover:bg-slate-50 transition-all group"
                  >
                    <Edit3Icon size={20} className="text-slate-400 group-hover:text-blue-900 mb-2" />
                    <span className="text-[10px] font-black text-blue-950 uppercase tracking-tighter">Editar</span>
                  </button>
                  <button 
                    onClick={() => handleDelete(selectedFile.id)}
                    className="flex flex-col items-center justify-center p-4 border-2 border-slate-50 rounded-2xl hover:bg-red-50 hover:border-red-100 transition-all group"
                  >
                    <Trash2Icon size={20} className="text-slate-400 group-hover:text-red-600 mb-2" />
                    <span className="text-[10px] font-black text-blue-950 uppercase tracking-tighter group-hover:text-red-600">Excluir</span>
                  </button>
                </div>
                
                <button className="w-full flex items-center justify-center gap-3 bg-blue-50 hover:bg-blue-100 text-blue-900 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                  <Share2Icon size={14} />
                  Gerar Link Externo
                </button>
              </div>
            ) : (
              <div className="py-20 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mb-6 border-2 border-slate-50">
                  <CloudIcon size={32} />
                </div>
                <p className="text-slate-400 text-xs font-bold uppercase leading-relaxed tracking-wider px-4">Selecione um arquivo para interagir via IA e Drive</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* UPLOAD MODAL */}
      {isUploadModalOpen && (
        <div className="fixed inset-0 bg-blue-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-white/20">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-black text-blue-950 uppercase tracking-widest text-sm">Upload de Ativo</h3>
              <button onClick={() => setIsUploadModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <XIcon size={20} className="text-slate-400" />
              </button>
            </div>
            
            <form onSubmit={handleUploadSubmit} className="p-8 space-y-6">
              <div 
                className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer ${uploadFile ? 'border-red-600 bg-red-50/30' : 'border-slate-200 hover:border-blue-900 bg-slate-50'}`}
                onClick={() => document.getElementById('fileInput')?.click()}
              >
                <input 
                  id="fileInput" 
                  type="file" 
                  className="hidden" 
                  onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                />
                <div className="flex flex-col items-center gap-3">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${uploadFile ? 'bg-red-600 text-white' : 'bg-white text-slate-300'}`}>
                    {uploadFile ? <CheckCircle2Icon size={32} /> : <CloudIcon size={32} />}
                  </div>
                  {uploadFile ? (
                    <div>
                      <p className="text-red-900 font-black text-sm">{uploadFile.name}</p>
                      <p className="text-[10px] text-red-600 font-bold uppercase">Clique para trocar</p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-blue-950 font-black text-sm uppercase tracking-tighter">Clique ou arraste o arquivo</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Sincronização imediata com Google Drive</p>
                    </div>
                  )}
                </div>
              </div>

              {isUploading ? (
                <div className="space-y-4 py-2">
                  <div className="flex items-center justify-between text-[10px] font-black uppercase text-blue-950 tracking-widest">
                    <span>Sincronizando com Drive...</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-red-600 rounded-full animate-pulse transition-all" style={{ width: '75%' }}></div>
                  </div>
                  <p className="text-[10px] text-center text-slate-400 font-medium">Não feche esta janela enquanto o My Ti Cloud processa seu arquivo.</p>
                </div>
              ) : (
                <button 
                  type="submit"
                  disabled={!uploadFile}
                  className="w-full bg-blue-950 hover:bg-black text-white font-black py-4 rounded-xl transition-all shadow-xl shadow-blue-200 uppercase tracking-widest text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirmar Armazenamento
                </button>
              )}
            </form>
          </div>
        </div>
      )}

      {/* EDIT MODAL */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-blue-950/80 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-white/20">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <h3 className="font-black text-blue-950 uppercase tracking-widest text-sm">Editar Metadados</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-xl transition-colors">
                <XIcon size={20} className="text-slate-400" />
              </button>
            </div>
            
            <div className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nome do Arquivo</label>
                <input 
                  type="text" 
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none font-bold text-blue-950 text-sm"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Categoria</label>
                <select 
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-red-600 rounded-xl focus:outline-none font-bold text-blue-950 text-sm appearance-none"
                >
                  <option value="Sistemas Operacionais">Sistemas Operacionais</option>
                  <option value="Aplicativos">Aplicativos</option>
                  <option value="Drivers">Drivers</option>
                  <option value="Scripts & Automação">Scripts & Automação</option>
                  <option value="Tools">Tools</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button 
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 border-2 border-slate-100 text-slate-400 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleSaveEdit}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white py-4 rounded-xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-red-100 transition-all flex items-center justify-center gap-2"
                >
                  <SaveIcon size={14} />
                  Salvar Alterações
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileExplorer;
