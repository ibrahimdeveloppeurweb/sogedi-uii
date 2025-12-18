import { Component, OnInit, ViewChild } from '@angular/core';
import { DxFileManagerComponent } from 'devextreme-angular';
import CustomFileSystemProvider from 'devextreme/file_management/custom_provider';
import { GestionFichierService } from '@core/services/gestion-fichier/gestion-fichier.service';
import * as frMessages from "devextreme/localization/messages/fr.json";
import { locale, loadMessages } from "devextreme/localization";
import FileSystemItem from 'devextreme/file_management/file_system_item';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ShareModalComponent } from '../file-share/share-modal.component';
import { environment } from '@env/environment';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-file-manager',
  templateUrl: './file-manager.component.html',
  styleUrls: ['./file-manager.component.scss']
})
export class FileManagerComponent implements OnInit {

  @ViewChild(DxFileManagerComponent, { static: false }) fileManager!: DxFileManagerComponent;

  publicUrl = environment.publicUrl;
  fileSystemProvider: CustomFileSystemProvider;

  // View management
  activeView: 'own' | 'shared' = 'own';
  sharedFolders: any[] = [];
  ownFolders: any[] = [];

  // File manager permissions
  permissions = {
    create: true,
    copy: true,
    move: true,
    delete: true,
    rename: true,
    upload: true,
    download: true
  };

  // Upload configuration
  uploadConfig = {
    maxFileSize: 52428800, // 50MB
    chunkSize: 1048576,    // 1MB chunks
    allowMultiSelection: true
  };

  // Allowed file extensions
  allowedFileExtensions = [
    '.jpg', '.jpeg', '.gif', '.png', '.bmp', '.webp', '.svg',
    '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx',
    '.txt', '.json', '.xml', '.zip', '.rar', '.csv', '.html', '.htm'
  ];

  // Context menu items for own files
  ownContextMenuItems = [
    'create',
    "upload",
    "refresh",
    "rename",
    "move",
    "copy",
    "delete",
    "download",
    {
      name: "share",
      text: "Partager",
      icon: "share",
      beginGroup: true
    },
  ];

  // Context menu items for shared files (restricted)
  sharedContextMenuItems = [
    "refresh",
    "download",
    "copy"
  ];

  // Share button configuration
  shareButtonOptions: any;

  // Properties for tracking
  selectedItems: any[] = [];
  hasSelectedItems: boolean = false;
  currentDirectory: any = null;
  isLoading: boolean = false;
  breadCrumbItems: any[] = [];

  // Add these properties to FileManagerComponent
  showPreview = false;
  previewUrl = '';
  previewFile: any = null;
  safePreviewUrl: SafeResourceUrl = '';
  previewType: 'image' | 'universal' | 'video' | 'audio' | 'text' = 'universal';
  isPreviewLoading = false;

  // File types configuration
  fileTypes = {
    image: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'],
    video: ['mp4', 'webm', 'ogg', 'mov'],
    audio: ['mp3', 'wav', 'ogg', 'aac'],
    text: ['txt', 'json', 'xml', 'csv'],
    universal: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'html', 'htm']
  };

  userPermissions: string[];

  constructor(
    private gestionFichierService: GestionFichierService,
    private modalService: NgbModal,
    private sanitizer: DomSanitizer,
    public tokenService: TokenStorageService) {
    loadMessages(frMessages);
    locale(navigator.language);
    this.userPermissions = this.tokenService.getPermissionToken();
    this.initializeFileSystemProvider();
    this.initializeShareButton();
  }

  ngOnInit(): void {
    console.log('FileManager initialized');
  }

  // View management
  switchView(view: 'own' | 'shared'): void {
    this.activeView = view;
    this.selectedItems = [];
    this.hasSelectedItems = false;
    this.refreshFileManager();
  }

  get ownFoldersCount(): number {
    return this.ownFolders.length;
  }

  get sharedFoldersCount(): number {
    return this.sharedFolders.length;
  }

  // Dynamic permissions based on view (fixed for shared)
  get dynamicPermissions() {

    return this.permissions;
  }

  // Get context menu items based on view
  get contextMenuItems() {
    return this.activeView === 'shared' ? this.sharedContextMenuItems : this.ownContextMenuItems;
  }

  private initializeShareButton(): void {
    this.shareButtonOptions = {
      icon: 'share',
      text: 'Partager',
      type: 'default',
      stylingMode: 'contained',
      elementAttr: { class: 'share-button' },
      onClick: this.onShareClick.bind(this)
    };
  }

  private initializeFileSystemProvider(): void {
    this.fileSystemProvider = new CustomFileSystemProvider({
      getItems: (parentDirectory: any) => this.getItems(parentDirectory),
      createDirectory: (parentDirectory: any, name: string) => this.createDirectory(parentDirectory, name),
      renameItem: (item: any, name: string) => this.renameItem(item, name),
      deleteItem: (item: any) => this.deleteItem(item),
      moveItem: (item: any, destinationDirectory: any) => this.moveItem(item, destinationDirectory),
      copyItem: (item: any, destinationDirectory: any) => this.copyItem(item, destinationDirectory),
      uploadFileChunk: (fileData: File, uploadInfo: any, destinationDirectory: any) => this.uploadFileChunk(fileData, uploadInfo, destinationDirectory),
      downloadItems: (items: any[]) => this.downloadItems(items)
    });
  }

  // Provider methods
  private getItems(parentDirectory?: any): Promise<any[]> {
    console.log('Getting items for directory:', parentDirectory);
    this.isLoading = true;

    return new Promise((resolve, reject) => {
      // If navigating into a subfolder in shared view
      if (parentDirectory && this.activeView === 'shared') {
        const parentItem = this.findItemInSharedData(parentDirectory.key);
        if (parentItem?.items) {
          this.isLoading = false;
          const items = this.convertApiDataToFileManagerItems(parentItem.items, parentDirectory);
          resolve(items);
          return;
        }
      }

      // Root level or own folders - call API
      const parentUuid = this.activeView === 'own' ? (parentDirectory?.key || null) : null;

      if (this.hasPermission("FILE:MANAGER:ALL")) {
        this.gestionFichierService.getListAll(null, parentUuid).subscribe({
          next: (response) => {
            this.isLoading = false;
            if (response) {
              this.ownFolders = response.folders || [];
              this.sharedFolders = response.share || [];

              const items = this.activeView === 'shared' ? this.sharedFolders : this.ownFolders;
              resolve(this.convertApiDataToFileManagerItems(items, parentDirectory));
            } else {
              resolve([]);
            }
          },
          error: (error) => {
            this.isLoading = false;
            reject(error);
          }
        });
      } else {
        this.gestionFichierService.index(parentUuid).subscribe({
          next: (response) => {
            this.isLoading = false;
            if (response) {
              this.ownFolders = response.folders || [];
              this.sharedFolders = response.share || [];

              const items = this.activeView === 'shared' ? this.sharedFolders : this.ownFolders;
              resolve(this.convertApiDataToFileManagerItems(items, parentDirectory));
            } else {
              resolve([]);
            }
          },
          error: (error) => {
            this.isLoading = false;
            reject(error);
          }
        });
      }
    });
  }

  private findItemInSharedData(uuid: string): any {
    function searchInItems(items: any[]): any {
      for (const item of items) {
        if (item.uuid === uuid) return item;
        if (item.items?.length > 0) {
          const found = searchInItems(item.items);
          if (found) return found;
        }
      }
      return null;
    }

    return searchInItems(this.sharedFolders);
  }

  private createDirectory(parentDirectory: any, name: string): Promise<any> {
    if (this.activeView === 'shared') {
      return Promise.reject('Vous ne pouvez pas créer de dossiers dans les dossiers partagés');
    }

    console.log('Creating directory:', name, 'in:', parentDirectory);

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
          this.showSuccessMessage(`Dossier "${name}" créé avec succès`);

          const newFolder = {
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
          this.showErrorMessage(`Erreur lors de la création du dossier "${name}"`);
          reject(error);
        }
      });
    });
  }

  customizeIcon(fileSystemItem: any): any {
    if (fileSystemItem.isDirectory) {
      if (fileSystemItem.dataItem && fileSystemItem.dataItem.isPartage == true) {
        return 'assets/icons/folder-share.svg';
      } else {
        return 'assets/icons/folder.svg';
      }
    }
    const fileExtension = fileSystemItem.getFileExtension();
    switch (fileExtension) {
      case '.txt':
        return 'assets/icons/file-txt.svg';
      case '.rtf':
        return 'assets/icons/file-undefind.svg';
      case '.xml':
        return 'assets/icons/file-undefind.svg';
      case '.pdf':
        return 'assets/icons/file-pdf.svg';
      case '.doc':
        return 'assets/icons/file-word.svg';
      case '.docx':
        return 'assets/icons/file-word.svg';
      case '.xls':
        return 'assets/icons/file-excel.svg';
      case '.xlsx':
        return 'assets/icons/file-excel.svg';
      case '.png':
        return 'assets/icons/file-image.svg';
      case '.jpg':
        return 'assets/icons/file-image.svg';
      case '.jpeg':
        return 'assets/icons/file-image.svg';
      case '.gif':
        return 'assets/icons/file-image.svg';
      case '.tif':
        return 'assets/icons/file-image.svg';
      case '.svg':
        return 'assets/icons/file-image.svg';
    }
  }

  private renameItem(item: any, name: string): Promise<any> {
    if (this.activeView === 'shared') {
      return Promise.reject('Vous ne pouvez pas renommer les éléments dans les dossiers partagés');
    }

    console.log('Renaming item:', item.name, 'to:', name);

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
          this.showSuccessMessage(`"${item.name}" renommé en "${name}" avec succès`);

          const updatedItem = { ...item, name: name };
          resolve(updatedItem);
        },
        error: (error) => {
          console.error('Error renaming item:', error);
          this.showErrorMessage(`Erreur lors du renommage de "${item.name}"`);
          reject(error);
        }
      });
    });
  }

  private deleteItem(item: any): Promise<any> {
    if (this.activeView === 'shared') {
      return Promise.reject('Vous ne pouvez pas supprimer les éléments dans les dossiers partagés');
    }

    console.log('Deleting item:', item.name);

    return new Promise((resolve, reject) => {
      const formData = new FormData();
      formData.append('data', JSON.stringify({ uuid: item.key }));

      this.gestionFichierService.deleteFileFolder(formData).subscribe({
        next: (response) => {
          console.log('Item deleted:', response);
          this.showSuccessMessage(`Élément supprimé avec succès: ${item.name}`);
          this.selectedItems = this.selectedItems.filter(selected => selected.key !== item.key);
          this.hasSelectedItems = this.selectedItems.length > 0;
          resolve(response);
        },
        error: (error) => {
          console.error(`Error deleting ${item.name}:`, error);
          this.showErrorMessage(`Erreur lors de la suppression de l'élément`);
          reject(error);
        }
      });
    });
  }

  private moveItem(item: any, destinationDirectory: any): Promise<any> {
    if (this.activeView === 'shared') {
      return Promise.reject('Vous ne pouvez pas déplacer les éléments dans les dossiers partagés');
    }

    console.log('Moving item:', item.name, 'to:', destinationDirectory.name);

    return new Promise((resolve, reject) => {
      const formData = new FormData();
      const moveData = {
        uuid: item.key,
        target: destinationDirectory.key
      };
      formData.append('data', JSON.stringify(moveData));

      this.gestionFichierService.moveFolderFile(formData).subscribe({
        next: (response) => {
          console.log('Item moved:', response);
          this.showSuccessMessage(`Élément déplacé avec succès vers "${destinationDirectory.name}"`);
          resolve(response);
        },
        error: (error) => {
          console.error(`Error moving ${item.name}:`, error);
          this.showErrorMessage(`Erreur lors du déplacement de l'élément`);
          reject(error);
        }
      });
    });
  }

  private copyItem(item: any, destinationDirectory: any): Promise<any> {
    console.log('Copying item:', item.name, 'to:', destinationDirectory.name);

    return new Promise((resolve, reject) => {
      const formData = new FormData();
      const copyData = {
        uuid: item.key,
        target: destinationDirectory.key,
      };
      formData.append('data', JSON.stringify(copyData));

      this.gestionFichierService.copyFolderFile(formData).subscribe({
        next: (response) => {
          console.log('Item copied:', response);
          this.showSuccessMessage(`Élément copié avec succès vers "${destinationDirectory.name}"`);
          resolve(response);
        },
        error: (error) => {
          console.error(`Error copying ${item.name}:`, error);
          this.showErrorMessage(`Erreur lors de la copie de l'élément`);
          reject(error);
        }
      });
    });
  }

  private uploadFileChunk(fileData: File, uploadInfo: any, destinationDirectory: any): Promise<any> {
    if (this.activeView === 'shared') {
      return Promise.reject('Vous ne pouvez pas uploader des fichiers dans les dossiers partagés');
    }

    console.log('Uploading file chunk:', uploadInfo.file?.name,
      'chunk:', uploadInfo.chunkIndex + 1, 'of', uploadInfo.chunkCount);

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

          if (uploadInfo.chunkIndex === uploadInfo.chunkCount - 1) {
            this.showSuccessMessage(`Fichier uploadé avec succès`);
            const newFile = {
              name: fileData.name,
              isDirectory: false,
              size: fileData.size,
              key: response.uuid || response.id,
              dateModified: new Date(),
              pathKeys: this.buildPathKeys(destinationDirectory),
              canDelete: response.canDelete !== false,
              canRename: response.canDelete !== false,
              canCopy: true,
              canMove: response.canDelete !== false,
              mimeType: this.getMimeType(fileData.name),
              path: response.path
            };
            resolve(newFile);
          } else {
            resolve(response);
          }
        },
        error: (error) => {
          console.error('Error uploading file chunk:', error);
          this.showErrorMessage(`Erreur lors de l'upload de "${uploadInfo.file?.name}"`);
          reject(error);
        }
      });
    });
  }

  private downloadItems(items: any[]): Promise<any> {
    const itemNames = items.map(item => item.name).join(', ');
    console.log('Downloading items:', itemNames);

    return new Promise((resolve, reject) => {
      if (items.length === 1 && !items[0].isDirectory) {
        const item = items[0];
        console.log('Downloading single file:', item.name, 'Key:', item.key);

        this.gestionFichierService.download(item.key).subscribe({
          next: (blob) => {
            this.triggerDownload(blob, item.name);
            this.showSuccessMessage(`Téléchargement démarré: ${item.name}`);
            resolve({ success: true });
          },
          error: (error) => {
            console.error('Error downloading file:', error);
            this.showErrorMessage(`Erreur lors du téléchargement`);
            reject(error);
          }
        });
      } else if (items.length > 1) {
        const downloadPromises = items.filter(item => !item.isDirectory).map(item => {
          return this.gestionFichierService.download(item.key).toPromise()
            .then(blob => {
              this.triggerDownload(blob, item.name);
              return { success: true, file: item.name };
            });
        });
        Promise.all(downloadPromises).then(results => {
          this.showSuccessMessage(`Téléchargement démarré: ${itemNames}`);
          resolve({ success: true, downloads: results });
        }).catch(error => {
          this.showErrorMessage(`Erreur lors du téléchargement`);
          reject(error);
        });
      } else {
        reject('No downloadable files selected');
      }
    });
  }

  private triggerDownload(blob: Blob, fileName: string): void {
    try {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 100);
    } catch (error) {
      console.error('Error triggering download:', error);
      const url = window.URL.createObjectURL(blob);
      window.open(url, '_blank');
    }
  }

  // Helper methods
  private convertApiDataToFileManagerItems(apiData: any[], parentDirectory?: any): FileSystemItem[] {
    if (!Array.isArray(apiData)) {
      console.warn('API data is not an array:', apiData);
      return [];
    }

    return apiData.map(item => {
      const pathKeys = this.buildPathKeys(parentDirectory);

      const file = new FileSystemItem(
        item.path || '',
        item.isDirectory || false,
        pathKeys
      );

      file.name = item.name || 'Unknown';
      file.key = item.uuid || item.id?.toString() || '';
      file.size = item.size || 0;
      file.dateModified = item.updatedAt ? new Date(item.updatedAt) : new Date();
      file.hasSubDirectories = item.isDirectory && (item.items && item.items.length > 0);
      file.thumbnail = this.getThumbnail(item.name, item.isDirectory);

      // Set permissions based on view - fixed permissions for shared folders
      file.dataItem = {
        canDelete: this.activeView === 'shared' ? false : (item.canDelete !== false),
        canRename: this.activeView === 'shared' ? false : (item.canDelete !== false),
        canCopy: this.activeView === 'shared' ? (item.canDownload !== false) : true,
        canMove: this.activeView === 'shared' ? false : (item.canDelete !== false),
        canUpload: this.activeView === 'shared' ? false : true,
        canShare: this.activeView === 'shared' ? false : true,
        mimeType: item.isDirectory ? 'folder' : this.getMimeType(item.name),
        path: item.path,
        partages: item.partages || [],
        sharedBy: item.userName || null,
        isShared: this.activeView === 'shared'
      };

      return file;
    });
  }

  private buildPathKeys(parentDirectory?: any): string[] {
    if (!parentDirectory) return [];
    if (parentDirectory.pathKeys) {
      return [...parentDirectory.pathKeys, parentDirectory.key];
    }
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
      'csv': 'text/csv',
      'html': 'text/html',
      'htm': 'text/html',
      'zip': 'application/zip',
      'rar': 'application/x-rar-compressed'
    };

    return mimeTypes[extension || ''] || 'application/octet-stream';
  }

  private getThumbnail(fileName: string, isDirectory: boolean): string {
    if (isDirectory) return '';
    if (!fileName) return '';
    return '';
  }

  downloadSingleFile(file: any): void {
    if (file.key) {
      this.gestionFichierService.download(file.key).subscribe({
        next: (blob) => {
          this.triggerDownload(blob, file.name);
          this.showSuccessMessage(`Téléchargement démarré: ${file.name}`);
        },
        error: (error) => {
          console.error('Error downloading file:', error);
          this.showErrorMessage(`Erreur lors du téléchargement`);
        }
      });
    }
  }

  // Event handlers
  onItemSelectionChanged(e: any): void {
    console.log('Selection changed:', e.selectedItems);
    this.selectedItems = e.selectedItems || [];
    this.hasSelectedItems = this.selectedItems.length > 0;
  }

  onCurrentDirectoryChanged(e: any): void {
    console.log('Directory changed:', e.directory);
    this.currentDirectory = e.directory;
  }

  onErrorOccurred(e: any): void {
    console.error('FileManager error:', e.error);
    this.showErrorMessage('Une erreur est survenue dans le gestionnaire de fichiers');
  }

  onToolbarItemClick(e: any): void {
    console.log('Toolbar item clicked:', e.itemData);

    if (e.itemData.name === 'refresh') {
      this.refreshFileManager();
    }
  }

  // Simplified context menu showing - no dynamic changes to prevent infinite loops
  onContextMenuShowing(e: any) {
    console.log('Context menu showing:', e);

    let filteredItems = [...this.contextMenuItems];

    const targetItem = e.fileSystemItem;
    const permissions = targetItem?.dataItem?.dataItem || targetItem?.dataItem;

    if (permissions) {
      filteredItems = this.contextMenuItems.filter(item => {
        if (typeof item === 'string') {
          switch (item) {
            case 'rename':
              return permissions.canRename !== false;
            case 'move':
              return permissions.canMove !== false;
            case 'copy':
              return permissions.canCopy !== false;
            case 'delete':
              return permissions.canDelete !== false;
            case 'download':
              return permissions.mimeType !== 'folder' && permissions.canCopy !== false;
            case 'upload':
              return !targetItem || permissions.mimeType === 'folder';
            default:
              return true;
          }
        } else if (item && typeof item === 'object') {
          if (item.name === 'share') {
            return permissions.canMove !== false;
          }
          return true;
        }
        return true;
      });
    }

    if (e.viewArea === 'itemView') {
      e.component.option('contextMenu.items', filteredItems);
    } else if (e.viewArea === 'navPane') {
      const navItems = filteredItems.filter(item => {
        if (typeof item === 'string') {
          return ['refresh', 'upload', 'rename', 'delete', 'share'].includes(item);
        }
        return item.name === 'share';
      });
      e.component.option('contextMenu.items', navItems);
    } else {
      e.component.option('contextMenu.items', filteredItems);
    }
  }

  onContextMenuItemClick(e: any): void {
    console.log('Context menu item clicked:', e.itemData);

    // Check if action is allowed in shared view
    if (this.activeView === 'shared') {
      const allowedActions = ['refresh', 'download', 'copy'];
      const actionName = e.itemData.name || e.itemData.text?.toLowerCase();

      if (!allowedActions.includes(actionName)) {
        this.showErrorMessage('Cette action n\'est pas autorisée dans les dossiers partagés');
        return;
      }
    }

    // Handle share action for own files
    if (e.itemData.text === 'Partager' && this.activeView === 'own') {
      this.handleShareAction(e.fileSystemItem, e.viewArea);
    }
  }

  // Upload events
  onFileUploading(e: any): void {
    console.log('File uploading:', e.fileData.name);
    this.showInfoMessage(`Upload en cours: ${e.fileData.name}`);
  }

  onFileUploaded(e: any): void {
    console.log('File uploaded:', e.fileData.name);
  }

  onFileUploadError(e: any): void {
    console.error('Upload error:', e.error);
    this.showErrorMessage(`Erreur lors de l'upload du fichier`);
  }

  // Directory events
  onDirectoryCreating(e: any): void {
    console.log('Creating directory:', e.name);
  }

  onDirectoryCreated(e: any): void {
    console.log('Directory created:', e.name);
  }

  // Item events
  onItemRenaming(e: any): void {
    console.log('Renaming:', e.item.name, '->', e.newName);
  }

  onItemRenamed(e: any): void {
    console.log('Renamed:', e.item.name);
  }

  onItemDeleting(e: any): void {
    console.log('Deleting:', e.item.name);
  }

  onItemDeleted(e: any): void {
    console.log('Deleted:', e.item.name);
  }

  onItemMoving(e: any): void {
    console.log('Moving:', e.item.name);
  }

  onItemMoved(e: any): void {
    console.log('Moved:', e.item.name);
  }

  onItemCopying(e: any): void {
    console.log('Copying:', e.item.name);
  }

  onItemCopied(e: any): void {
    console.log('Copied:', e.item.name);
  }

  // Share functionality
  onShareClick(e: any): void {
    console.log('Share button clicked from toolbar');

    if (this.selectedItems.length > 0 && this.activeView === 'own') {
      this.openShareModal(this.selectedItems);
    } else {
      this.showErrorMessage('Veuillez sélectionner des fichiers à partager');
    }
  }

  private handleShareAction(fileSystemItem: any, viewArea: string): void {
    console.log('Share action triggered', { fileSystemItem, viewArea });

    if (this.activeView !== 'own') {
      this.showErrorMessage('Vous ne pouvez partager que vos propres fichiers');
      return;
    }

    let itemsToShare: any[] = [];

    if (viewArea === 'navPane') {
      itemsToShare = [fileSystemItem];
    } else {
      itemsToShare = this.selectedItems.length > 0 ? this.selectedItems : [fileSystemItem];
    }

    if (itemsToShare.length > 0) {
      this.openShareModal(itemsToShare);
    } else {
      this.showErrorMessage('Aucun élément à partager');
    }
  }

  private openShareModal(items: any[]): void {
    this.openModal(
      ShareModalComponent,
      'lg',
      true,
      'static',
      false,
      false,
      '',
      { items: items }
    );
  }

  refreshFileManager(): void {
    console.log('Refreshing file manager...');
    if (this.fileManager && this.fileManager.instance) {
      this.fileManager.instance.refresh();
    }
  }

  downloadSelectedItems(): void {
    if (this.selectedItems.length > 0) {
      this.downloadItems(this.selectedItems)
        .then(result => {
          console.log('Download completed:', result);
        })
        .catch(error => {
          console.error('Download error:', error);
        });
    }
  }

  // Message display methods
  private showSuccessMessage(message: string): void {
    console.log('SUCCESS:', message);
    // TODO: Implement your success notification here
  }

  private showErrorMessage(message: string): void {
    console.error('ERROR:', message);
    // TODO: Implement your error notification here
  }

  private showInfoMessage(message: string): void {
    console.log('INFO:', message);
    // TODO: Implement your info notification here
  }

  formatFileSize(bytes: number): string {
    if (!bytes) return '0 B';

    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  onSelectedFileOpened(e: any): void {
    this.openPreview(e.file);
  }

  openPreview(file: any): void {
    if (!file || file.isDirectory) return;

    this.previewFile = file;
    this.previewType = this.getPreviewType(file.name);
    this.isPreviewLoading = true;

    const filePath = file.dataItem?.path || file.path;
    const fileUrl = `${this.publicUrl}/${filePath}`;

    if (this.previewType === 'universal') {
      const googleViewerUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(fileUrl)}&embedded=true`;
      this.safePreviewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(googleViewerUrl);
    } else {
      this.previewUrl = fileUrl;
    }

    this.showPreview = true;
    setTimeout(() => this.isPreviewLoading = false, 2000);
  }

  private getPreviewType(fileName: string): 'image' | 'universal' | 'video' | 'audio' | 'text' {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';

    for (const [type, extensions] of Object.entries(this.fileTypes)) {
      if (extensions.includes(extension)) {
        return type as any;
      }
    }
    return 'universal';
  }

  closePreview(): void {
    this.showPreview = false;
    this.previewFile = null;
    this.previewUrl = '';
    this.isPreviewLoading = false;
  }

  downloadPreviewFile(): void {
    if (this.previewFile) {
      this.downloadSingleFile(this.previewFile);
    }
  }

  onPreviewLoad(): void {
    this.isPreviewLoading = false;
  }

  onPreviewError(): void {
    this.isPreviewLoading = false;
    this.showErrorMessage('Impossible de prévisualiser ce fichier. Téléchargement...');
    this.downloadPreviewFile();
    this.closePreview();
  }

  hasPermission(permission: string): boolean {
    return this.userPermissions.includes(permission);
  }

  openModal(
    content: any,
    size?: "sm" | "md" | "lg" | "xl" | string,
    centered: boolean = true,
    backdrop?: boolean | "static",
    fullscreen?: boolean,
    scrollable?: boolean,
    windowClass?: string,
    datas?: any
  ) {
    const modalRef = this.modalService?.open(content, {
      ariaLabelledBy: "modal-basic",
      size: size,
      centered: centered,
      backdrop: backdrop,
      windowClass: windowClass,
      fullscreen: fullscreen,
      scrollable: scrollable,
      animation: true,
    });

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then(
      (result: any) => {
        if (result === "new" || result === "shared") {
          this.fileManager.instance.refresh();
        }
      },
      (reason) => { }
    );
  }
}