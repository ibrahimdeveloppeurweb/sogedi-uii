import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import {catchError, map} from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { Rh } from '@core/models/rh/rh';

@Injectable({
  providedIn: 'root'
})
export class RhService {

  rh: Rh;
  public edit: boolean = false;
  private url = 'secure/setting/parametre';

  constructor(private api: ApiService) {
  }

  setRh(rh: Rh) {
    this.rh = rh;
  }

  getRh(): Rh {
    return this.rh;
  }

  update(data: any): Observable<any> {
    return this.api._post(`${this.url}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Rh> {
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

  show(uuid: string): Observable<Rh> {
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
