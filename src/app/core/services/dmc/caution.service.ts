import { Injectable } from '@angular/core';
import { Caution } from '@core/models/dmc/caution';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CautionService {

  caution: Caution;
  public type: string = "";
  public edit: boolean = false;
  private namespace: string = "caution";
  private url: string = "secure/dmc/caution";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setCaution(caution:Caution) {
    this.caution = caution;
  }

  getCaution(): Caution {
    return this.caution;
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

  index(projetUuid: string = null): Observable<Caution[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${projetUuid}`).pipe(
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

  show(uuid: string): Observable<Caution> {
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

  delete(id: string): Observable<Caution> {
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

  getListCaution(){
    return [
      {
        uuid: "Caution-0109/099",
        id: 1,
        code: "Caution-0109/099",
        createdAt: "19/04/2022 à 12:12:00",
        updatedAt: "19/04/2022 à 12:12:00",
        create: "TEST TEST",
        update: "TEST TEST",
        dateEmission: "22/10/2022",
        type: "BON_EXECUTION",
        numeroCaution: "N-C1009827",
        banque: "NSIA BANQUE",
        representant: "Prodestic SARL",
        dateValidite: "22/10/2022"
      }
    ]
  }
}
