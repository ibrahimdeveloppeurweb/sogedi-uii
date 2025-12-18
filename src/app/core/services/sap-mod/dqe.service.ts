import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';

import { Dqe } from '@core/models/sap-mod/dqe';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class DqeService {
  dqe: Dqe;
  public type: string = "";
  private url: string = "secure/sapmod/dqe";
  public edit: boolean = false;
  private namespace: string = "dqe";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setDqe(dqe: Dqe) {
    this.dqe = dqe;
  }

  getDqe(): Dqe {
    return this.dqe;
  }

  add(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    if (form.uuid) {
      return this.update(data);
    } else {
      return this.create(data);
    }
  }

  create(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }


  send(data): Observable<any> {
    return this.api._post(`${this.url}/send`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validate(data): Observable<any> {
    return this.api._post(`${this.url}/valide`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  rejete(data): Observable<any> {
    return this.api._post(`${this.url}/rejete`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(convention): Observable<Dqe[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      convention: convention
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Dqe> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  // show(uuid: string): Observable<Dqe> {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet()
  //     return Observable.create(obs => {
  //       obs.next(),
  //       obs.complete()
  //     });
  //   }

  //   return this.api._get(`${this.url}/${uuid}/show`).pipe(
  //     map((response: any) => response),
  //     catchError((error: any) => throwError(error))
  //   )
  // }

  delete(id: string): Observable<Dqe> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${id}/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printer(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/'  + userKey;
    if(type === 'LISTE') {
      if(data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if(k !== 'uuid') {
              url += '/' + data[k];
            }
          }
        }
      } else {
        url += '/DQE/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export( userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/rh/planning/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/DQE/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }
}
