import { Injectable } from "@angular/core";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class DashboardProjetService {

  private url = 'secure/extra/dashboard/projet/';

  constructor(private api: ApiService) {
  }
  
  getChefProjet(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}chef/${uuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }

  getDTZ(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}dtz/${uuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }

  getData(uuid: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/listing/${uuid}`, {uuid: uuid}).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListeProjets(uuid: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._post(`${this.url}listing`, {
      uuid: uuid
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
}
