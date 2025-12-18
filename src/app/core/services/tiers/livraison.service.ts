import { Injectable } from '@angular/core';
import { Livraison } from '@core/models/tiers/livraison';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class LivraisonService {

  livarison: Livraison;
  public type: string = "";
  private url: string = "";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  setLivraison(livarison: Livraison) {
    this.livarison = livarison;
  }

  getLivraison(): Livraison {
    return this.livarison;
  }

  add(data: Livraison): Observable<any> {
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

  create(data: Livraison): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Livraison): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Livraison[]> {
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

  show(uuid: string): Observable<Livraison> {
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

  delete(id: string): Observable<Livraison> {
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
  getLivraisonList(){
    return [
      {
        uuid: "livraison-0109/099",
        id: 1,
        code: "livraison-0109/099",
        createdAt: "19/04/2022 à 12:12:00",
        updatedAt: "19/04/2022 à 12:12:00",
        create: "Test test",
        update: "Test test",
        commandeRef: "com-mand-0109/099",
        factureRef: "facture01",
        date: "22/10/2022",
        description: "Livraison",
        etat: "LIVRER",
        commandes: [
          {
            uuid: "00001",
            id: 1,
            code: "comd-001",
            etat: "VALIDE",
            produits: [
              {
                uuid: "ARR-01",
                id: 1,
                libelle: "ARRACHE",
                qteComande: 10,
                qteLivre: 10,
                qteRestante: 0
              },
              {
                uuid: "MAR-01",
                id: 1,
                libelle: "MARTEAU",
                qteComande: 10,
                qteLivre: 10,
                qteRestante: 0
              }
            ]
          }
        ]
      },
      {
        uuid: "livraison-0209/099",
        id: 2,
        code: "livraison-0209/099",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        commandeRef: "com-mand-0209/099",
        factureRef: "facture02",
        date: "22/10/2022",
        description: "Livraison",
        etat: "LIVRER"

      },
      {
        uuid: "livraison-0309/099",
        id: 3,
        code: "livraison-0309/099",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        commandeRef: "com-mand-0309/099",
        factureRef: "facture03",
        date: "22/10/2022",
        description: "Livraison",
        etat: "LIVRER"
      }
    ]
  }
}
