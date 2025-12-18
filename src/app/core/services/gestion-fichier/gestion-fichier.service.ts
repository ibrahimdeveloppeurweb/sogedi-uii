import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { FileItem } from '@core/models/gestion-fichier/file-item';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GestionFichierService {
  public edit: boolean = false;
  fileItem: FileItem;
  private urlBase = environment.publicUrl;
  private url = 'secure/extra/filemanager';

  constructor(private api: ApiService,
    private http: HttpClient) {
  }

  setFileItem(fileItem: FileItem) {
    this.fileItem = fileItem;
  }
  setFileItemShare(fileItem) {
    this.fileItem = fileItem;
  }

  getFileItem(): FileItem {
    return this.fileItem;
  }

  getFileItemShare() {
    return this.fileItem;
  }

  addFolder(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    if (form.uuid) {
      return this.update(data);
    } else {
      return this.createFolder(data);
    }
  }
  renameFolder(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.updateFolderName(data);
  }
  moveFolderFile(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.move(data);
  }
  copyFolderFile(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.copy(data);
  }

  getFolderShares(folderUuid): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    let url = this.url;

    return this.api._get(`${url}/shares`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  shareFolderFile(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.share(data);
  }

  revokeFolderFileShare(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.revokeShare(data);
  }

  deleteFileFolder(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.delete(data);
  }
  addFile(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    if (form.uuid) {
      return this.update(data);
    } else {
      return this.createFile(data);
    }
  }

  createFolder(data): Observable<any> {
    return this.api._post(`${this.url}/new/folder`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  createFile(data): Observable<any> {
    return this.api._post(`${this.url}/upload`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  delete(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/delete`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  updateFolderName(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/rename`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  move(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/move`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  copy(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/copy`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  share(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/share`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  revokeShare(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/revoke`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  download(uuid: string): Observable<Blob> {
    return this.api._getBlob(`${this.url}/download/file/${uuid}`).pipe(
      catchError((error: any) => throwError(error))
    );
  }

  index(agentUuid?): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    let url = this.url;
    if (agentUuid) {
      url += '/' + agentUuid;
    } else {
      url += ''
    }

    return this.api._get(`${url}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListAll(agentUuid?, parentUuid?): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    let url = this.url;
    if (agentUuid) {
      url += '/' + agentUuid;
    } else {
      url += ''
    }
    return this.api._get(`${url}/all/${agentUuid}/${parentUuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }




  show(uuid: string): Observable<FileItem> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }
  getListFolder() {
    return [{
      name: 'Documents',
      isDirectory: true,
      canDelete: false,
      uuid: 'ttgjhgj',
      items: [{
        name: 'Projects',
        isDirectory: true,
        canDelete: true,
        items: [{
          name: 'About.rtf',
          isDirectory: false,
          canDelete: true,
          size: 1024,
        }, {
          name: 'Passwords.rtf',
          isDirectory: false,
          canDelete: true,
          size: 2048,
        }],
      }, {
        name: 'About.xml',
        isDirectory: false,
        canDelete: true,
        size: 1024,
      }, {
        name: 'Managers.rtf',
        isDirectory: false,
        canDelete: true,
        size: 2048,
      }, {
        name: 'ToDo.txt',
        isDirectory: false,
        canDelete: true,
        size: 3072,
      }],
    }, {
      name: 'Images',
      isDirectory: true,
      canDelete: true,
      items: [{
        name: 'logo.png',
        isDirectory: false,
        canDelete: true,
        size: 20480,
      }, {
        name: 'banner.gif',
        isDirectory: false,
        canDelete: true,
        size: 10240,
      }],
    }, {
      name: 'System',
      isDirectory: true,
      canDelete: true,
      items: [{
        name: 'Employees.txt',
        isDirectory: false,
        canDelete: true,
        size: 3072,
      }, {
        name: 'PasswordList.txt',
        isDirectory: false,
        canDelete: true,
        size: 5120,
      }],
    }, {
      name: 'Description.rtf',
      isDirectory: false,
      canDelete: true,
      size: 1024,
    }, {
      name: 'Description.txt',
      isDirectory: false,
      canDelete: true,
      size: 2048,
    }];
  }
}
