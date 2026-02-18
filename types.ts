
export interface FileItem {
  id: string;
  name: string;
  size: string;
  type: 'installer' | 'script' | 'iso' | 'document' | 'other';
  category: string;
  updatedAt: string;
  isCloudSynced: boolean;
  downloadUrl: string;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  isGoogleLinked: boolean;
}

export enum StorageCategory {
  OS = 'Sistemas Operacionais',
  DRIVERS = 'Drivers',
  APPS = 'Aplicativos',
  SCRIPTS = 'Scripts & Automação',
  TOOLS = 'Ferramentas de TI'
}
