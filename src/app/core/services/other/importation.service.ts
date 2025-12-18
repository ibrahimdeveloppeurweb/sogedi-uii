import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ImportationService {

  private type;
  private file;
  constructor() {}
  
  getType() {
    return this.type;
  }
  setType(data) {
    this.type = data;
  }
  
  getFile() {
    return this.file;
  }
  setFile(data) {
    this.file = data;
  }

}
