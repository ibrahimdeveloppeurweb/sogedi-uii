import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { SapMod } from '@core/models/sap-mod/sap-mod';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class SapModService {

  mod: SapMod;
  public edit: boolean = false;
  private url = 'secure/setting/parametre';

  constructor(private api: ApiService) {
  }

  setMod(mod: SapMod) {
    this.mod = mod;
  }

  getMod(): SapMod {
    return this.mod;
  }

  update(data: any): Observable<any> {
    return this.api._post(`${this.url}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<SapMod> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<SapMod> {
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
}
