import { Injectable } from '@angular/core';
import { GestionFichierService } from '@core/services/gestion-fichier/gestion-fichier.service';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

interface FileManagerItem {
  name: string;
  isDirectory: boolean;
  size?: number;
  dateModified?: Date;
  key: string;
  pathKeys?: string[];
  hasSubDirectories?: boolean;
  thumbnail?: string;
  mimeType?: string;
  canDelete?: boolean;
  canRename?: boolean;
  canCopy?: boolean;
  canMove?: boolean;
  path?: string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomFileSystemProvider {
  
  constructor(public gestionFichierService: GestionFichierService) {}

  // Get items from a directory
  getItems(parentDirectory?: any): Promise<FileManagerItem[]> {
    return new Promise((resolve, reject) => {
      // For the root directory, call the index method
      // For subdirectories, you might need to modify your API to support parent filtering
      const agentUuid = parentDirectory?.key || null;
      
      this.gestionFichierService.index(agentUuid).subscribe({
        next: (response) => {
          console.log('API Response:', response);
          
          if (response && response.folders) {
            const items = this.convertApiDataToFileManagerItems(response.folders, parentDirectory);
            resolve(items);
          } else {
            console.warn('API returned no folders data');
            resolve([]);
          }
        },
        error: (error) => {
          console.error('Error loading folder contents:', error);
          reject(error);
        }
      });
    });
  }

  // Create a directory
  createDirectory(parentDirectory: any, name: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      const folderData = {
        name: name,
        parent: parentDirectory?.key || null
      };
      formData.append('data', JSON.stringify(folderData));

      this.gestionFichierService.addFolder(formData).subscribe({
        next: (response) => {
          console.log('Folder created:', response);
          
          // Return the created folder in DevExtreme format
          const newFolder: FileManagerItem = {
            name: name,
            isDirectory: true,
            key: response.uuid || response.id,
            dateModified: new Date(),
            pathKeys: this.buildPathKeys(parentDirectory),
            hasSubDirectories: false,
            canDelete: response.canDelete !== false,
            canRename: response.canDelete !== false,
            canCopy: true,
            canMove: response.canDelete !== false,
            path: response.path
          };
          
          resolve(newFolder);
        },
        error: (error) => {
          console.error('Error creating folder:', error);
          reject(error);
        }
      });
    });
  }

  // Rename an item
  renameItem(item: any, name: string): Promise<any> {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      const renameData = {
        uuid: item.key,
        name: name
      };
      formData.append('data', JSON.stringify(renameData));

      this.gestionFichierService.renameFolder(formData).subscribe({
        next: (response) => {
          console.log('Item renamed:', response);
          
          // Return updated item
          const updatedItem = { ...item, name: name };
          resolve(updatedItem);
        },
        error: (error) => {
          console.error('Error renaming item:', error);
          reject(error);
        }
      });
    });
  }

  // Delete items
  deleteItems(items: any[]): Promise<any> {
    return new Promise((resolve, reject) => {
      const deletePromises = items.map(item => {
        const formData = new FormData();
        formData.append('data', JSON.stringify({ uuid: item.key }));
        
        return this.gestionFichierService.deleteFileFolder(formData).toPromise()
          .catch(error => {
            console.error(`Error deleting ${item.name}:`, error);
            throw error;
          });
      });

      Promise.all(deletePromises).then((responses) => {
        console.log('Items deleted:', responses);
        resolve(responses);
      }).catch((error) => {
        console.error('Error during deletion:', error);
        reject(error);
      });
    });
  }

  // Move items
  moveItems(items: any[], destinationDirectory: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const movePromises = items.map(item => {
        const formData = new FormData();
        const moveData = {
          uuid: item.key,
          target: destinationDirectory.key
        };
        formData.append('data', JSON.stringify(moveData));
        
        return this.gestionFichierService.moveFolderFile(formData).toPromise()
          .catch(error => {
            console.error(`Error moving ${item.name}:`, error);
            throw error;
          });
      });

      Promise.all(movePromises).then((responses) => {
        console.log('Items moved:', responses);
        resolve(responses);
      }).catch((error) => {
        console.error('Error during move operation:', error);
        reject(error);
      });
    });
  }

  // Copy items
  copyItems(items: any[], destinationDirectory: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const copyPromises = items.map(item => {
        const formData = new FormData();
        const copyData = {
          uuid: item.key,
          target: destinationDirectory.key
        };
        formData.append('data', JSON.stringify(copyData));
        
        return this.gestionFichierService.copyFolderFile(formData).toPromise()
          .catch(error => {
            console.error(`Error copying ${item.name}:`, error);
            throw error;
          });
      });

      Promise.all(copyPromises).then((responses) => {
        console.log('Items copied:', responses);
        resolve(responses);
      }).catch((error) => {
        console.error('Error during copy operation:', error);
        reject(error);
      });
    });
  }

  // Upload file chunks
  uploadFileChunk(fileData: any, uploadInfo: any, destinationDirectory: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', fileData);
      
      const uploadData = {
        folder: destinationDirectory?.key || null,
        fileName: uploadInfo.file?.name || 'unknown',
        chunkIndex: uploadInfo.chunkIndex || 0,
        chunkCount: uploadInfo.chunkCount || 1,
        totalFileSize: uploadInfo.file?.size || 0
      };
      formData.append('data', JSON.stringify(uploadData));

      this.gestionFichierService.addFile(formData).subscribe({
        next: (response) => {
          console.log('File chunk uploaded:', response);
          
          // For the last chunk, return the complete file info
          if (uploadInfo.chunkIndex === uploadInfo.chunkCount - 1) {
            const newFile: FileManagerItem = {
              name: uploadInfo.file.name,
              isDirectory: false,
              size: uploadInfo.file.size,
              key: response.uuid || response.id,
              dateModified: new Date(),
              pathKeys: this.buildPathKeys(destinationDirectory),
              canDelete: response.canDelete !== false,
              canRename: response.canDelete !== false,
              canCopy: true,
              canMove: response.canDelete !== false,
              mimeType: this.getMimeType(uploadInfo.file.name),
              path: response.path
            };
            resolve(newFile);
          } else {
            resolve(response);
          }
        },
        error: (error) => {
          console.error('Error uploading file chunk:', error);
          reject(error);
        }
      });
    });
  }

  // Download items
  downloadItems(items: any[]): Promise<any> {
    return new Promise((resolve, reject) => {
      if (items.length === 1 && !items[0].isDirectory) {
        const item = items[0];
        
        // Use the path from the item for download
        const downloadUrl = item.path || item.key;
        
        this.gestionFichierService.download(downloadUrl).subscribe({
          next: (blob) => {
            // Create download link
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = item.name;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
            
            resolve({ success: true });
          },
          error: (error) => {
            console.error('Error downloading file:', error);
            reject(error);
          }
        });
      } else if (items.length > 1) {
        // For multiple downloads, you might need to implement zip download
        // Or download each file individually
        const downloadPromises = items.filter(item => !item.isDirectory).map(item => {
          return this.gestionFichierService.download(item.path || item.key).toPromise()
            .then(blob => {
              const url = window.URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = item.name;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              window.URL.revokeObjectURL(url);
              return { success: true, file: item.name };
            });
        });

        Promise.all(downloadPromises).then(results => {
          resolve({ success: true, downloads: results });
        }).catch(error => {
          reject(error);
        });
      } else {
        reject('No downloadable files selected');
      }
    });
  }

  // Convert API data to DevExtreme FileManager format
  private convertApiDataToFileManagerItems(apiData: any[], parentDirectory?: any): FileManagerItem[] {
    if (!Array.isArray(apiData)) {
      console.warn('API data is not an array:', apiData);
      return [];
    }

    return apiData.map(item => {
      // Build path keys for hierarchical navigation
      const pathKeys = this.buildPathKeys(parentDirectory);

      return {
        name: item.name || 'Unknown',
        isDirectory: item.isDirectory || false,
        size: item.size || 0,
        dateModified: item.updatedAt ? new Date(item.updatedAt) : new Date(),
        key: item.uuid || item.id?.toString(),
        pathKeys: pathKeys,
        hasSubDirectories: item.isDirectory && (item.items && item.items.length > 0),
        canDelete: item.canDelete !== false,
        canRename: item.canDelete !== false,
        canCopy: true,
        canMove: item.canDelete !== false,
        mimeType: item.isDirectory ? 'folder' : this.getMimeType(item.name),
        thumbnail: this.getThumbnail(item.name, item.isDirectory),
        path: item.path
      };
    });
  }

  private buildPathKeys(parentDirectory?: any): string[] {
    if (!parentDirectory) return [];
    
    // If parentDirectory has pathKeys, extend them
    if (parentDirectory.pathKeys) {
      return [...parentDirectory.pathKeys, parentDirectory.key];
    }
    
    // Otherwise, just include the parent key
    return [parentDirectory.key];
  }

  private getMimeType(fileName: string): string {
    if (!fileName) return 'application/octet-stream';
    
    const extension = fileName.split('.').pop()?.toLowerCase();
    const mimeTypes: { [key: string]: string } = {
      'pdf': 'application/pdf',
      'doc': 'application/msword',
      'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'xls': 'application/vnd.ms-excel',
      'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'ppt': 'application/vnd.ms-powerpoint',
      'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'jpg': 'image/jpeg',
      'jpeg': 'image/jpeg',
      'png': 'image/png',
      'gif': 'image/gif',
      'bmp': 'image/bmp',
      'webp': 'image/webp',
      'svg': 'image/svg+xml',
      'txt': 'text/plain',
      'json': 'application/json',
      'xml': 'application/xml',
      'zip': 'application/zip',
      'rar': 'application/x-rar-compressed'
    };
    
    return mimeTypes[extension || ''] || 'application/octet-stream';
  }

  private getThumbnail(fileName: string, isDirectory: boolean): string {
    if (isDirectory) return '';
    if (!fileName) return '';
    
    const extension = fileName.split('.').pop()?.toLowerCase();
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'];
    
    if (imageExtensions.includes(extension || '')) {
      // You might want to implement thumbnail generation on your backend
      // For now, return empty string or a default thumbnail URL
      return '';
    }
    
    return '';
  }
}