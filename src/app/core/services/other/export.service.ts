import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  private type;
  private columns;

  constructor() {}
  
  getType() {
    return this.type;
  }
  setType(data) {
    this.type = data;
  }
  
  getColumns() {
    return this.columns;
  }
  setColumns(data) {
    this.columns = data;
  }

}
