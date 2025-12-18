import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Paiement } from '@core/models/tiers/paiement';

@Injectable({
  providedIn: 'root'
})
export class PaiementTiersService {

  paiement: Paiement;
  public type: string = "";
  private url: string = "";
  public edit: boolean = false;
  private namespace: string = "";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setPaiement(paiement: Paiement) {
    this.paiement = paiement;
  }

  getPaiement(): Paiement {
    return this.paiement;
  }

  add(data: Paiement): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    if (data.uuid) {
      return this.update(data);
    } else {
      return this.create(data);
    }
  }

  create(data: Paiement): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Paiement): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Paiement[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/`).pipe(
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

    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }

  delete(id: string): Observable<Paiement> {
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
  getPaiementList() {
    return [
      {
        uuid: "Paiement-001",
        id: 1,
        code: "Paiement-01",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        commande: "la commande",
        etat: "SOLDE",
        facture: "construction route",
        date: "19/04/2022",
        montant: 100000,
      },
      {
        uuid: "paiement-002",
        id: 2,
        code: "paiement-02",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        commande: "la commande",
        etat: "ATTENTE",
        facture: "construction route",
        date: "19/04/2022",
        montant: 100000,

      },
      {
        uuid: "paiement-003",
        id: 3,
        code: "paiement-01",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        commande: "la commande",
        etat: "SOLDE",
        facture: "construction route",
        date: "19/04/2022",
        montant: 100000,
      }
    ]
  }
}
