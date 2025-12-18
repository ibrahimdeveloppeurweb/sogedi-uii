import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProjetPhotos } from '@core/models/projet/projet';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FolderUploadService {

  private assignDataFolder;
  private assignDataFile;
  filesNames: string[] = [];
  filesList: string[] = [];
  filesEtatNames: string[] = [];
  filesEtatsList: string[] = [];
  filesBilanNames: string[] = [];
  filesBilansList: string[] = [];
  filesProjetNames: string[] = [];
  filesProjetsList: string[] = [];
  projetPhotos!: ProjetPhotos;
  publicUrl = environment.publicUrl;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  i = 0;

  constructor(private http: HttpClient) { }

  getDataFolderUpload() {
    return this.assignDataFolder;
  }
  setDataForFolderUpload(data) {
    this.assignDataFolder = data;
  }
  getDataFileUpload() {
    return this.assignDataFile;
  }
  setDataForFileUpload(data) {
    this.assignDataFile = data;
  }
  getProjetPhotos(): ProjetPhotos {
    return this.projetPhotos;
  }
  setProjetPhotos(data: ProjetPhotos) {
    this.projetPhotos = data;
  }

  onSaveFormData(data, files?, file?) {
    this.filesNames = [];
    this.filesList = [];
    const formdata: FormData = new FormData();
    if (files) {
      files.forEach((items) => {
        if (items.annee !== undefined) {
          if (items.type == "ETAT") {
            this.filesEtatNames.push(items.name);
            this.filesEtatsList.push(items.file);
          } else {
            this.filesBilanNames.push(items.name);
            this.filesBilansList.push(items.file);
          }
        } else if (items.projet !== undefined) {
          this.filesProjetNames.push(items.name);
          this.filesProjetsList.push(items.file);
        } else {
          this.filesNames.push(items.name);
          this.filesList.push(items.file);
        }
      });
      formdata.append('fileNames', JSON.stringify(this.filesNames));
      this.filesList.forEach((item) => {
        formdata.append('files[]', item);
      })
      formdata.append('fileEtatNames', JSON.stringify(this.filesEtatNames));
      this.filesEtatsList.forEach((item) => {
        formdata.append('etatsfiles[]', item);
      })
      formdata.append('fileBilanNames', JSON.stringify(this.filesBilanNames));
      this.filesBilansList.forEach((item) => {
        formdata.append('bilansfiles[]', item);
      })
      formdata.append('fileProjets', JSON.stringify(this.filesProjetNames));
      this.filesProjetsList.forEach((item) => {
        formdata.append('projetsfiles[]', item);
      })
    }
    if (file) {
      formdata.append('file', file);
    }
    formdata.append('data', JSON.stringify(data));
    return formdata;
  }

  onSaveFileUpload(data, file) {
    const formdata: FormData = new FormData();
    formdata.append('file', file);
    formdata.append('data', JSON.stringify(data));
    return formdata;
  }

  onLoadFiles(files) {
    this.files = [];
    this.inFiles = [];
    if (files) {
      files.files.forEach((item) => {
        const data = { caption: item.name, filename: item.src, type: this.ondetectExtension(item.fullPath), size: item.size, key: this.i + 1, deleteUrl: true, delete: true, url: this.publicUrl + "/file/" + item.uuid + "/delete", downloadUrl: this.publicUrl + '/' + item.fullPath }
        const inData = this.publicUrl + '/' + item.fullPath;
        this.files.push(data)
        this.inFiles.push(inData);
        this.i++;
      })
    } else {
      this.files = [];
      this.inFiles = [];
    }
    return { files: this.files, inFiles: this.inFiles }
  }
  onLoadFile(file) {
    this.file = [];
    this.inFile = [];
    if (file) {
      const data = { caption: 'Photo', size: file.size, width: "120px", deleteUrl: true, delete: true, url: this.publicUrl + "/file/" + file.uuid + "/delete", downloadUrl: this.publicUrl + '/' + file.fullPath }
      const inData = this.publicUrl + '/' + file.fullPath;
      this.file.push(data)
      this.inFile.push(inData);
    } else {
      this.file = [];
      this.inFile = [];
    }
    return { file: this.file, inFile: this.inFile }
  }

  ondetectExtension(fileName: any): "text" | "pdf" | "gdocs" | "office" | "video" | "html" | "unknown" {
    let extension = fileName.split('.').pop()?.toLowerCase();  // Pour éviter les erreurs avec les majuscules
    if (extension === 'pdf') {
      return 'pdf';
    } else if (extension === 'docx') {
      return 'gdocs';
    } else if (extension === 'doc' || extension === 'xls' || extension === 'xlsx') {
      return 'office';
    } else if (extension === 'mp4') {
      return 'video';
    } else if (extension === 'html') {
      return 'html';
    } else if (extension === 'txt') {
      return 'text';
    } else {
      return 'unknown';  // Si l'extension n'est pas reconnue
    }
  }

  downloadPaymentFile(fileUuid: string): Observable<any> {
    return this.http.get(`${this.publicUrl}/file/${fileUuid}/download`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

}
