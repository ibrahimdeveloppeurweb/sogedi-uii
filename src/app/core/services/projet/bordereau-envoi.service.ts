import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, retry } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

import { environment } from '@env/environment';
import { HttpClient } from '@angular/common/http';
import { BordereauEnvoi } from '@core/models/projet/bordereau-envoi';

@Injectable({
  providedIn: 'root'
})
export class BordereauEnvoiService {
  file: any
  uuid: any
  bordereau: BordereauEnvoi;
  public edit: boolean = false;
  public editSousProjet: boolean = false;
  private namespace = "bordereau";
  private url = "secure/projet/bordereau";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setBordereau(bordereau: BordereauEnvoi) {
    this.bordereau = bordereau;
  }

  getBordereau(): BordereauEnvoi {
    return this.bordereau;
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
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

  index(projet?: string, agent?: string): Observable<BordereauEnvoi[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }
    return this.api._get(`${this.url}/`, {
      projet: projet
    }).pipe(
      retry(1),
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<BordereauEnvoi> {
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

  delete(id: string): Observable<BordereauEnvoi> {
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
  printer(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/' + userKey;
    if (type === 'LISTE') {
      if (data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if (k !== 'uuid') {
              url += '/' + data[k];
            }
          }
        }
      } else {
        url += '/BORDEREAU/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/10'
      }
    }
    if (type === 'SHOW') {
      url = (data) ? url + '/' + data : url;
    }
    console.log(this.urlBase + "/" + url);
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/projet/bordereau/' + userKey;
    if (data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if (k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/BORDEREAU/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/10'
    }
    window.open(`${this.urlBase}/${url}`);
  }
}
