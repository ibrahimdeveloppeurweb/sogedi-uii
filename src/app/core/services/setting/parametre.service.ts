import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ParametreService {  
  public type: string = "general";

  constructor() { }
}
