import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Chauffeur } from '@core/models/parc-auto/chauffeur';

@Injectable({
  providedIn: 'root'
})
export class ChauffeurService {
  chauffeur: Chauffeur;
  public edit: boolean = false;
  public affecter : boolean  = false
  private urlBase = environment.publicUrl;
  private url = 'secure/parc/chauffeur';
  private namespace = "chauffeur";

  constructor(private api: ApiService) {
  }

  setChauffeur(chauffeur: Chauffeur) {
    this.chauffeur = chauffeur;
  }

  getChauffeur(): Chauffeur {
    return this.chauffeur;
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

  create(data): Observable<any> {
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

  index(missionUuid: any = "null", missionUuid2: any = "null", absence: any = "null",): Observable<Chauffeur[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`,{ missionUuid: missionUuid, missionUu: missionUuid2, absence}).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error)) 
    );
  }

  show(uuid: string): Observable<Chauffeur> {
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

  printer(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url = 'printer/' + this.namespace + '/' + userKey;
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
        url += '/CHAUFFEUR/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }

    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url = 'export/parc/chauffeur/' + userKey;
        
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid' && k != 'ordre') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/CHAUFFEUR/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getGenerer(){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase + '/import/chauffeur/tenant'
    window.open(`${url}`);
  }

  import(data){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'secure/import/parc'
    return this.api._post(`${url}/chauffeur`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getRetirer(data): Observable<Chauffeur> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }
    return this.api._delete(`${this.url}/retirer/${data.uuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(id: string): Observable<Chauffeur> {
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
}
