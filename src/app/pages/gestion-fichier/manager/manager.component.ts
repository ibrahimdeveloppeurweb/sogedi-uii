import moment from 'moment';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { ThemeOptions } from '@core/theme-options';
import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@core/theme/shared/utils/globals';
import { PartageComponent } from '../partage/partage.component';
import { FileItem } from '@core/models/gestion-fichier/file-item';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GestionFichierService } from '@core/services/gestion-fichier/gestion-fichier.service';

@Component({
  selector: 'app-manager',
  templateUrl: './manager.component.html',
  styleUrls: ['./manager.component.scss']
})
export class ManagerComponent implements OnInit {
  public urlPublic = environment.publicUrl;
  @Input() fileItems: FileItem[] = [];
  @Input() categorie: any = null;
  @Input() categorieUuid: any = null;
  @Input() isLoading:  boolean = true;
  @Input() etat: boolean;
  fileItemsShared: FileItem[] = [];
  imageItemToDisplay: any = {};
  imageItem: any = {};

  popupVisible: boolean = false;
  submit: boolean = false;

  dossier =  {
    "id": 138,
    "name": "DOSSIER PARTAGE ",
    "lft": 2,
    "lvl": 1,
    "rgt": 3,
    "canDelete": false,
    "isDirectory": true,
    "isPartage": true,
    "path": "",
    "size": null,
    "linkedFile": null,
    "uuid": "",
    "createdAt": new Date(),
    "updatedAt": new Date(),
    "deletedAt": null,
    "items": []
  };

  // userSession = Globals.user;
  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private uploadService: FolderUploadService,
    private managerSerivce: GestionFichierService,
    ) {
  }

  ngOnInit() {}

  onGetFolderFiles() {
    // this.managerSerivce.getList().subscribe(res => {
    //   if(res) {
    //     this.isLoading = false;
    //     this.fileItems = res.folders;
    //     this.fileItemsShared = res.share;
    //     if(this.fileItemsShared && this.fileItemsShared.length > 0) {
    //       this.dossier.items = this.fileItemsShared;
    //       this.fileItems.push(this.dossier);
    //     }
    //   }
    //   this.isLoading = false;
    // }, error => {
    //   this.isLoading = false;
    // });
  }

  onDirectoryCreated(e: any){
  }

  onDirectoryCreating(e) {
    e.cancel = true;
    const data = {
      name: e.name,
      parent: e.parentDirectory,
      type: this.categorie ? this.categorie : null,
      uuidType: this.categorieUuid ? this.categorieUuid : null
    }
    this.onSubmitFolder(data, e);
  }

  onFileUploaded(e: any){
  }

  onFileUploading(e: any) {
    e.cancel = true;
    const data = {
      parent: e.destinationDirectory,
      type: this.categorie ? this.categorie : null,
      uuidType: this.categorieUuid ? this.categorieUuid : null
    };
    this.onSubmitFile(data, e)
  }

  displayImagePopup(e: any) {
    const data = e.file;
    this.imageItem = e.file
    this.imageItemToDisplay = this.urlPublic + '/' + data.dataItem.path;
    this.popupVisible = true;
  }

  customizeDetailColumns(columns) {
    return columns;
  }

  onReturnDateWitTime(date) {
    return moment(date).format('DD-MM-YYYY HH:mm')
  }

  onItemMoving(e) {
    e.cancel = true;
    const data = {
      item: e.item,
      destinationDirectory: e.destinationDirectory,
      type: this.categorie ? this.categorie : null,
      uuidType: this.categorieUuid ? this.categorieUuid : null
    }
    this.onMove(data, e);
  }
  onItemDownloading(e) {
    e.cancel = true;
    this.managerSerivce.download('/' + e.item.dataItem.path).subscribe(blob => {
        const a = document.createElement('a')
        const objectUrl = URL.createObjectURL(blob)
        a.href = objectUrl
        a.download = e.item.name;
        a.click();
        URL.revokeObjectURL(objectUrl);
      })
  }

  onItemRenaming(e) {
    e.cancel = true
    if(e.item.dataItem.isDirectory) {
      const data = {
        item: e.item.dataItem,
        newName: e.newName,
        type: this.categorie ? this.categorie : null,
        uuidType: this.categorieUuid ? this.categorieUuid : null
      };
      this.onRename(data, e);
    } else {
      const data = {
        item: e.item.dataItem,
        newName: e.newName,
        type: this.categorie ? this.categorie : null,
        uuidType: this.categorieUuid ? this.categorieUuid : null
      };
      this.onRename(data, e);
    }
  }
  onItemDeleting(e){
    e.cancel = true;
    const data = {
      isDirectory: e.item.isDirectory,
      uuid: e.item.dataItem.uuid,
      type: this.categorie ? this.categorie : null,
      uuidType: this.categorieUuid ? this.categorieUuid : null
    }
    this.onDelete(data, e)
  }

  onItemCopying(e) {
    e.cancel = true;
    const data = {
      item: e.item,
      destinationDirectory: e.destinationDirectory,
      type: this.categorie ? this.categorie : null,
      uuidType: this.categorieUuid ? this.categorieUuid : null
    }
    this.onCopy(data, e);
  }

  customizeIcon(fileSystemItem: any): any {
    if (fileSystemItem.isDirectory) {
      if(fileSystemItem.dataItem && fileSystemItem.dataItem.isPartage == true) {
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

  onSubmitFolder(dataFolder, e) {
    this.submit = true;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(dataFolder, files, file);
      this.managerSerivce.addFolder(data).subscribe(
        res => {
          if (res.status === 'success') {
            e.cancel = false;
            this.onGetFolderFiles();
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
          } else  {
            e.cancel = true;
          }
        },
        error => {
          e.cancel = true;
        });
  }

  onRename(dataFolder, e) {
    this.submit = true;
    const files = this.uploadService.getDataFolderUpload()
    const file = this.uploadService.getDataFileUpload()
    const data = this.uploadService.onSaveFormData(dataFolder, files, file);
    this.managerSerivce.renameFolder(data).subscribe(
      res => {
        if (res.status === 'success') {
          e.cancel = false;
          this.onGetFolderFiles();
          this.uploadService.setDataForFolderUpload(null);
          this.uploadService.setDataForFileUpload(null);
        } else  {
          e.cancel = true;
        }
      },
      error => {
        e.cancel = true;
      }
    );
  }

  onDelete(dataFolder, e) {
    this.submit = true;
      const data = this.uploadService.onSaveFormData(dataFolder, null, null);
      this.managerSerivce.deleteFileFolder(data).subscribe(
        res => {
          if (res.status === 'success') {
            e.cancel = false;
            this.onGetFolderFiles();
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
          } else  {
            e.cancel = true;
          }
        },
        error => {
          e.cancel = true;
        });
  }

  onMove(dataFolder, e) {
    this.submit = true;
      const data = this.uploadService.onSaveFormData(dataFolder, null, null);
      this.managerSerivce.moveFolderFile(data).subscribe(
        res => {
          if (res.status === 'success') {
            e.cancel = false;
            this.onGetFolderFiles();;
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
          } else  {
            e.cancel = true;
          }
        },
        error => {
          e.cancel = true;
        });
  }
  onCopy(dataFolder, e) {
    this.submit = true;
      const data = this.uploadService.onSaveFormData(dataFolder, null, null);
      this.managerSerivce.copyFolderFile(data).subscribe(
        res => {
          if (res.status === 'success') {
            e.cancel = false;
            this.onGetFolderFiles();
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
          } else  {
            e.cancel = true;
          }
        },
        error => {
          e.cancel = true;
        });
  }

  onSubmitFile(dataFile, e) {
    this.submit = true;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(dataFile, null , e.fileData);
      this.managerSerivce.addFile(data).subscribe(
        res => {
          if (res.status === 'success') {
            e.cancel = false;
            this.onGetFolderFiles();
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
          } else  {
            e.cancel = true;
          }
        },
        error => {
          e.cancel = true;
        });
  }

  onItemClick({ itemData, viewArea, fileSystemItem } : any) {
    if(itemData.name == 'share') {
      this.onPartager(fileSystemItem)
    }
  }

  onContextMenuShowing(e) {
    if(e.fileSystemItem && e.fileSystemItem.key) {
      const contextMenuItemsAll = [{name:'rename', text:'Renommé'},{name:'move', text:'Déplacé'},{name:'copy', text:'Copié'},{name:'share', text:'Partage', icon: 'tags'},{name:'download', text:'Téléchargé'},{name:'refresh', text: 'Actualiser'}];
      const contextMenuItemsShare = [{name:'download', text:'Téléchargé'},{name:'refresh', text: 'Actualiser'}];
      const contextMenuItemsRestreint = [{name:'download', text:'Téléchargé'},{name:'refresh', text: 'Actualiser'}];
      if (e.fileSystemItem.dataItem.canDelete === false){
        if(e.fileSystemItem.dataItem.isPartage === true) {
          e.component.option('contextMenu.items', contextMenuItemsShare);
        } else {
          e.component.option('contextMenu.items', contextMenuItemsRestreint);
        }
      }  else {
        // if(e.fileSystemItem.dataItem.userUuid !== this.userSession.uuid) {
        //   e.component.option('contextMenu.items', contextMenuItemsShare);
        // } else {
        //   e.component.option('contextMenu.items', contextMenuItemsAll);
        // }
      }
    }
  }

  onPartager(data) {
    this.managerSerivce.setFileItemShare(data);
    this.modalService.dismissAll();
    this.managerSerivce.edit = false;
    this.modal(PartageComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'share') {
        this.onGetFolderFiles();
      }
    }, (reason) => {});
  }
}
