import { Injectable } from '@angular/core';
import { DevisTiers } from '@core/models/tiers/devis';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class DevisTiersService {

  devis: DevisTiers;
  public type: string = "";
  public uuid: string = "";
  public niveau: string = "";
  public tiersUuid: any = null;
  public quotationUuid: any = null;
  public origin: string = "";
  private url: string = "secure/tiers/devis";
  public edit: boolean = false;
  private namespace: string = "";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setDevis(devis: any) {
    this.devis = devis;
  }

  getDevis(): any {
    return this.devis;
  }

  setOrigin(origin: any) {
    this.origin = origin;
  }

  getOrigin(): any {
    return this.origin;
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

  addOptions(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).identifiant;
    return this.api._post(`${this.url}/${uuid}/options`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  addComments(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/comments`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  addReponse(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).identifiant;
    return this.api._post(`${this.url}/reponse`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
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

  remise(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/remise`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(fournisseurUuid = null, quotationUuid = null): Observable<DevisTiers[]> {
    console.log('fournisseurUuid', fournisseurUuid, 'quotationUuid', quotationUuid)
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`, {
      tiersUuid: fournisseurUuid,
      quotationUuid: quotationUuid
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<any> {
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

  soumettre(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/soumettre`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validate(data: DevisTiers): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    return this.api._post(`${this.url}/validate`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  rejete(data): Observable<any> {
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/rejete`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  transmission(data): Observable<any> {
    return this.api._post(`${this.url}/transmission`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  approbation(data): Observable<any> {
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/approbation`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(id: string): Observable<DevisTiers> {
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

  getDevisList(){
    return [
      {
        uuid: "DevisTiers-0109/099",
        id: 1,
        code: "DevisTiers-0109/099",
        createdAt: "19/04/2022 à 12:12:00",
        updatedAt: "19/04/2022 à 12:12:00",
        create: "Test test",
        update: "Test test",
        description: "une description",
        montant: 100000,
        date: "19/04/2022",
        etat: "VALIDE",
      },
      {
        uuid: "DevisTiers-0209/099",
        id: 2,
        code: "DevisTiers-0209/099",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        description: "une description",
        montant: 100000,
        date: "19/04/2022",
        etat: "INVALIDE",
      },
      {
        uuid: "DevisTiers-0309/099",
        id: 3,
        code: "DevisTiers-0309/099",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        description: "une description",
        montant: 100000,
        date: "19/04/2022",
        etat: "VALIDE",
      }
    ]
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
        url += '/DEVIS/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  getPrinterShow(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/tiers/devis/'  + userKey;
    url = (data) ? url +'/' + data : url;
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

}
