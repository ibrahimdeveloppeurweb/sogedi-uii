import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map, retry} from 'rxjs/operators';

import { environment } from '@env/environment';
import { RapportProjet } from '@core/models/projet/rapport';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class RapportProjetService {
  file: any;
  typeRapport: any;
  rapport: RapportProjet;
  public uuid = '';
  justificattion: any;
  public edit: boolean = false;
  private namespace = "rapport";
  public type: string = "RAPPORT";
  private url = "secure/projet/rapport";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {}

  setRapport(rapport: RapportProjet) {
    this.rapport = rapport;
  }

  getRapport(): RapportProjet {
    return this.rapport;
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
  }

  setType(typeRapport) {
    return this.typeRapport = typeRapport;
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

  index(projet?: string): Observable<RapportProjet[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {projet: projet}).pipe(
      retry(1),
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getHistorique(projet: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/projet/projet/historique/taux/physique`, {projet: projet}).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getHistoriqueSousProjet(sousProjet: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/projet/sousprojet/historique/taux/physique`, {sousProjet: sousProjet}).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  changeStatus(data): Observable<any> {
    return this.api._post(`${this.url}/change/status`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  // changeStatus(data: FormData): Observable<any> {
  //   const uuid = JSON.parse(data.get('data').toString()).uuid;
  //   return this.api._post(`${this.url}/${uuid}/change/status`, data).pipe(
  //     map((response: any) => response),
  //     catchError((error: any) => throwError(error))
  //   );
  // }

  show(uuid: string): Observable<RapportProjet> {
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


  duplicate(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/duplicate`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  delete(uuid: string): Observable<RapportProjet> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${uuid}/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  sendToValidate(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validate(data): Observable<any> {
    return this.api._post(`${this.url}/validate`, data).pipe(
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

  printer(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/projet/' + this.namespace + '/'  + userKey;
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
        url += '/RAPPORT/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
}
