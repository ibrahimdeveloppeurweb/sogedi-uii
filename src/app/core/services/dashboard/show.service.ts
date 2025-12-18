import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ShowService {

  show: any

  constructor() { }
  
  setShow(show: any){
    this.show = show;
  }

  getShow(): any {
    return this.show;
  }
}
