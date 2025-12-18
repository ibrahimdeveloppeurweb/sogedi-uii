import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';

@Injectable({
  providedIn: 'root'
})
export class OrdreService {

  ordre: any;
  public type: string = "";
  private url: string = "";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }
}
