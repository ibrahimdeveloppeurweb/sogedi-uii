import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import {environment} from "@env/environment";
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class ContratMarcheService {
  contrat: ContratMarche;
  public type: string = "";
  private url: string = "secure/dmc/contrat";
  public edit: boolean = false;
  risque: any
  private urlBase = environment.publicUrl;
  private namespace = "contrat";

  constructor(
      private api: ApiService,
      private http: HttpClient
  ) { }

  setContrat(contrat: ContratMarche) {
    this.contrat = contrat;
  }

  getContrat(): ContratMarche {
    return this.contrat;
  }

  setRisque(risque: any) {
    this.risque = risque;
  }

  getRisque(): any {
    return this.risque;
  }

  getFilterData(): Observable<any> {
    let url = this.urlBase;
    return this.http.get(`${url}/insecure/dmc/marche/get/filter/data`).pipe(
        map((response: any) => response),
        catchError((error: any) => throwError(error))
    );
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

  index(marcheUuid = null, projetUuid = null, sousProjetUuid = null, tiers?:string): Observable<ContratMarche[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      marcheUuid: marcheUuid,
      projetUuid: projetUuid,
      sousProjetUuid: sousProjetUuid,
      tiers: tiers,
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

  delete(id: string): Observable<ContratMarche> {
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

  rejete(data): Observable<any> {
    return this.api._post(`${this.url}/rejete`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  resilie(data): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/resilie`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  majNumeroContrat(contrat?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url;

    url += '/mise-a-jour/' + contrat;

    return this.api._get(`${url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
}
