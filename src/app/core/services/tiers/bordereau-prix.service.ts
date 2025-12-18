import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { BordereauPrix } from '@core/models/tiers/bordereau-prix';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BordereauPrixService {

  bordereauPrix: BordereauPrix;
  public type: string = "";
  private urlBase = environment.publicUrl;
  private url: string = "secure/tiers/bordereau";
  private namespace = "bordereau";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  setBordereauPrix(bordereauPrix: BordereauPrix) {
    this.bordereauPrix = bordereauPrix;
  }

  getBordereauPrix(): BordereauPrix {
    return this.bordereauPrix;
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

  // add(data: any): Observable<any> {
  //   if (data.uuid) {
  //     // return this.api._post(`${this.url}/${data.uuid}/edit`, data);
  //     return this.update(data);
  //   } else {
  //     // return this.api._post(`${this.url}/new`, data);
  //     return this.create(data);
  //   }
  // }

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

  index(fournisseurUuid): Observable<BordereauPrix[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${fournisseurUuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  show(uuid: string): Observable<BordereauPrix> {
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

  delete(id: string): Observable<BordereauPrix> {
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
