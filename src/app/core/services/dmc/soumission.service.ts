import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Soumission } from '@core/models/dmc/soumission';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class SoumissionService {
  soumission: Soumission;
  public type: string = "SOUMISSION";
  private url: string = "secure/dmc/marche/soumission";
  public edit: boolean = false;
  private namespace = "soumission";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setSoumission(soumission: Soumission) {
    this.soumission = soumission;
  }

  getSoumission(): Soumission {
    return this.soumission;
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

  index(lotUuid?): Observable<Soumission[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url;
    if(lotUuid) {
      url += '/' + lotUuid;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListSoumissionnaires(marcheUuid?): Observable<Soumission[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url;
    if(marcheUuid) {
      url += '/' + marcheUuid;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}`).pipe(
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

  getDeleteOption(id: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${id}/delete/option`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  generateBordereau(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/dmc/' + this.namespace + '/'  + userKey;

    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
}
