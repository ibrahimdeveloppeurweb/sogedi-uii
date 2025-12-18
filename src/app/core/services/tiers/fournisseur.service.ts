import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class FournisseurService {
  fournisseur: Fournisseur;
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = 'secure/fournisseur/tiers';
  private urlData = 'secure/extra/dashboard';
  private namespace = "tiers";
  public uuid: any = ''
  public type: any = 'FONCTIONNEMENT'
  file: any

  constructor(private api: ApiService) {
  }

  setFournisseur(fournisseur: Fournisseur) {
    this.fournisseur = fournisseur;
  }

  getFournisseur(): Fournisseur {
    return this.fournisseur;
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
  // index(type?: string, tiersType?: string): Observable<Fournisseur[]> {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet()
  //     return Observable.create(obs => {
  //       obs.next(),
  //       obs.complete()
  //     });
  //   }

  //   return this.api._get(`${this.url}`).pipe(
  //     map((response: any) => response),
  //     catchError((error: any) => throwError(error))
  //   );
  // }


  index(type = null, tiersType = null, annee = null, state = null, group = null): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${type}/${tiersType}/${annee}/${state}/${group}`).pipe(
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
        // url += '/TIERS/null/null/null/null/null/null/null/null/null/null/ASC/10/null'
        url += '/TIERS/null/null/null/null/null/null/null/null/null/null/10/null'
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

    let url = 'export/tiers/tiers/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/TIERS/null/null/null/null/null/null/null/null/null/null/ASC/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }
  show(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/show/show`, null).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }
  getTiersDetails(uuid): Observable<Fournisseur> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`, null).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  getTiersData(): Observable<Fournisseur> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.urlData}/tiers/null`, null).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  delete(id: string): Observable<any> {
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
