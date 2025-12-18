import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';

@Injectable({
  providedIn: 'root'
})
export class FileService {

  file: any;

  constructor(private api: ApiService) { }

  setFile(file: any) {
    this.file = file;
  }

  getFile(): any {
    return this.file;
  }
}
