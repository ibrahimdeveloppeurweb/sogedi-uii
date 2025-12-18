import { Injectable } from '@angular/core';
import { OldPaiement, Paiement } from '@core/models/tresorerie/paiement';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PaiementTresorerieService {

  paiement: Paiement;
  oldPaiement: OldPaiement;
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = 'secure/tresorerie/paiement';
  private namespace = "paiement";

  constructor(private api: ApiService) {
  }

  setPaiement(paiement: Paiement) {
    this.paiement = paiement;
  }

  getPaiement(): Paiement {
    return this.paiement;
  }

  setOldPaiement(paiement: OldPaiement) {
    this.oldPaiement = paiement;
  }

  getOldPaiement(): OldPaiement {
    return this.oldPaiement;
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

  index(factureUuid = null, projetUuid = null): Observable<Paiement[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }


    return this.api._get(`${this.url}`, {
      factureUuid: factureUuid,
      projetUuid: projetUuid
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Paiement> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._post(`${this.url}/${uuid}/show`, null).pipe(
      map((response: any) => response),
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

  validate(data): Observable<any> {
    return this.api._post(`${this.url}/validate`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printer(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/projet/' + this.namespace + '/' + userKey;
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
        url += '/PAIEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if (type === 'SHOW') {
      url = (data) ? url + '/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  getPaiementList() {
    return [
      {
        uuid: "com-mand-0109/099",
        id: 1,
        code: "com-mand-0109/099",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        marche: "Une description",
        attributaire: "Le fournsseur",
        lot: "19/04/2022",
        montant: 100000,
        etat: "VALIDE"
      },
      {
        uuid: "com-mand-0109/099",
        id: 1,
        code: "com-mand-0109/099",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        marche: "Une description",
        attributaire: "Le fournsseur",
        lot: "19/04/2022",
        montant: 100000,
        etat: "ATTENTE"
      }
    ]
  }

}
