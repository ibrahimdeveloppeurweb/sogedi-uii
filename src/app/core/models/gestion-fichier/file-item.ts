export interface FileItem {
    name: string;
    userName: string;
    isDirectory: boolean;
    
    visible?: boolean;
    
    canDelete?: boolean;
  
    size?: number;
    
    uuid?: string;

    userUuid?: string;
  
    items?: FileItem[];
  }