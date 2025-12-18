import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import {catchError, map} from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { environment } from '@env/environment';



@Injectable({
  providedIn: 'root'
})
export class ExtraTempsService {

  public edit: boolean = false;
  public type = "";
  private namespace = "extra";
  private urlBase = environment.publicUrl;
  private url = 'secure/extra/extra';

  constructor(private api: ApiService) {
  }

  printer(type: string): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + 'extra/' + type;
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
}
