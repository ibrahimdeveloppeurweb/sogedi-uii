import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { Marche } from '@core/models/dmc/marche';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Condition } from 'devextreme/core/element';
import { environment } from '@env/environment';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class MarcheService {
  marche: Marche;
  public type: string = "";
  private url: string = "secure/dmc/marche";
  public edit: boolean = false;
  fileName: string;
  file: any
  dateRepectionType: string
  private urlBase = environment.publicUrl;
  private namespace = "marche";

  option: any

  constructor(
      private api: ApiService,
      private http: HttpClient
  ) {}

  setMarche(marche: Marche) {
    this.marche = marche;
  }

  getMarche(): Marche {
    return this.marche;
  }

  setOption(option: any) {
    this.option = option;
  }

  getOption(): any {
    return this.marche;
  }

  setDateReceptionType(type) {
    this.dateRepectionType = type;
  }

  getDateReceptionType(): string {
    return this.dateRepectionType;
  }

  setFileName(name: string) {
    this.fileName = name;
  }

  getFileName(): string {
    return this.fileName;
  }

  setFile(file) {
    this.file = file;
  }

  getFile() {
    return this.file;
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

  publierAO(uuid) {
    return this.api._post(`${this.url}/${uuid}/publier`, null).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(groupeUuid?: string, mode?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      groupeUuid: groupeUuid,
      mode: mode
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  genererLots(marche?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url;

    url += '/generer/lots/' + marche;

    return this.api._get(`${url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Marche> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  delete(id: string): Observable<Marche> {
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

  printer(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/'  + userKey;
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
        url += '/OFRRE/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/dmc/marche/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/OFFRE/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }
}
