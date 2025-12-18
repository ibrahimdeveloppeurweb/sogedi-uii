import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';

import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { PaiementTiers } from '@core/models/tiers/paiement-tiers';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class PaiementTiersService {

  paiement: PaiementTiers;
  public type: string = "";
  private url: string = "secure/tiers/paiement";
  public edit: boolean = false;
  public readonly: boolean = false;
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {}

  setPaiement(paiement: PaiementTiers) {
    this.paiement = paiement;
  }

  getPaiement(): PaiementTiers {
    return this.paiement;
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

  index(tiers, facture): Observable<PaiementTiers[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`,{
      tiers: tiers,
      facture: facture
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<PaiementTiers> {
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

  delete(id: string): Observable<PaiementTiers> {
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

  getPrinterShow(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    console.log('paiement', data)
    let url = 'printer/tiers/paiement/'  + userKey;
    url = (data) ? url +'/' + data : url;
    window.open(`${this.urlBase}/${url}`, '_blank');
    console.log('link paiement', url)
  }
}
