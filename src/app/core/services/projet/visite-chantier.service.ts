import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map, retry} from 'rxjs/operators';

import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { VisiteChantier } from '@core/models/projet/visite-chantier';

@Injectable({
  providedIn: 'root'
})
export class VisiteChantierService {
  public uuid = '';
  public date: any; 
  visite: VisiteChantier;
  private namespace = "visite";
  public edit: boolean = false;
  public type: string = "VISITE";
  private url = "secure/projet/visite/chantier";
  public location: string = "RENCONTRE"; // Location pour localiser la provenance de l'action à executer.
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setVisite(visite: VisiteChantier) {
    this.visite = visite;
  }

  getVisite(): VisiteChantier {
    return this.visite;
  }

  setType(type) {
    return this.type = type;
  }

  setDate(date) {
    return this.date = date;
  }

  setLocation(location) {
    return this.location = location;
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

  index(projet?: string): Observable<VisiteChantier[]> {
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

  show(uuid: string): Observable<VisiteChantier> {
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

  changeStatus(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/change/status`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  cancel(data): Observable<any> {
    return this.api._post(`${this.url}/annuler`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  save(uuid: string): Observable<VisiteChantier> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${uuid}/save`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(uuid: string): Observable<VisiteChantier> {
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

  printer(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/projet/' + this.namespace + '/chantier/'  + userKey;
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
