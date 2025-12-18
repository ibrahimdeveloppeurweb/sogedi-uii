import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { PrixAchat } from '@core/models/ressource/prix-achat';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PrixAchatService {
  
  prixAchat: PrixAchat;
  public type: string = "";
  private url: string = "secure/ressource/prix";
  private urlBase = environment.publicUrl;
  public edit: boolean = false;
  private namespace = "prix";
  
  constructor(private api: ApiService) {
  }

  setPrixAchat(prixAchat: PrixAchat) {
    this.prixAchat = prixAchat;
  }

  getPrixAchat(): PrixAchat {
    return this.prixAchat;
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

  index(ressourceUuid?: string, fourniseur?: string): Observable<PrixAchat[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${ressourceUuid}`, {
      fourniseur:  fourniseur
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }


  getHistorique(ressourceUuid?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/ressource/prix/historique/${ressourceUuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<PrixAchat> {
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

  delete(uuid: string): Observable<PrixAchat> {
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

  printer(type: string,  userKey: string, data: any, ressource: any): void {    
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url
    if(type === 'LISTE'){
      url = 'printer/' + this.namespace + '/'  + userKey + '/' + ressource;
    }else if(type === 'SHOW'){
      url = 'printer/' + this.namespace + '/'  + userKey;
    }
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
        url += '/PRIX/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }


  getPrinterHistorique(type: string,  userKey: string, data: any, ressource: any): void {    
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url = 'printer/' + 'historique' + '/'  + userKey + '/' + ressource;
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
        url += '/HISTORIQUE/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  getPrixAchatList(){
    return [
      {
        uuid: "ressource001",
        id: 1,
        code: "Ress00001",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",  
        fournisseur: "Protic",
        qteMin: 1000,
        tva: 18,
        prixUnitaire: 20000,
        remise: 5,
        delailivraison: 5,
        ancienPrix: 10000,
        unite: 'PCS',
      },
      {
        uuid: "ressource002",
        id: 2,
        code: "Ress00002",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",  
        fournisseur: "Protic",
        qteMin: 1000,
        tva: 18,
        prixUnitaire: 20000,
        remise: 5,
        delailivraison: 5,
        ancienPrix: 10000,
        unite: 'PCS',
      },
      {
        uuid: "ressource002",
        id: 3,
        code: "Ress00002",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",  
        fournisseur: "Protic",
        qteMin: 1000,
        tva: 18,
        prixUnitaire: 20000,
        remise: 5,
        delailivraison: 5,
        ancienPrix: 10000,
        unite: 'PCS',
      }
     
    ]
  }
}