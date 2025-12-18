import { Injectable } from '@angular/core';
import { Stationnement } from '@core/models/parc-auto/stationnement';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class StationnementService {
  stationnement: Stationnement
  file : any;
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = 'secure/parc/stationnement';
  private namespace = "stationnement";

  constructor(private api: ApiService) {
  }

  setStationnement(stationnement: Stationnement) {
    this.stationnement =  stationnement;
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
  }

  getStationnement(): Stationnement {
    return this.stationnement;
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


  index(vehiculeUuid: any = "null"): Observable<Stationnement[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${vehiculeUuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Stationnement> {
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

  // printer(type: string, userKey: string, data: any): void {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet()
  //     return;
  //   }
  //   let url = 'printer/' + this.namespace + '/' + userKey;
  //   if(type === 'LISTE') {
  //     if(data && data !== undefined) {
  //       for (const k in data) {
  //         if (data.hasOwnProperty(k)) {
  //           if(k !== 'uuid') {
  //             // url += '/' + data[k];
  //             url += '/' + (data[k] !== undefined && data[k] !== '' ? data[k] : null);
  //           }
  //         }
  //       }
  //     } else {
  //       url += '/STATIONNEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
  //     }
  //   }
  //   if(type === 'SHOW') {
  //     url = (data) ? url +'/' + data : url;
  //   }
  //   console.log("données retourné: ",data);
  //   window.open(`${this.urlBase}/${url}`, '_blank');
  // }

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
              // url += '/' + data[k];
              url += '/' + (data[k] !== undefined && data[k] !== '' ? data[k] : null);
            }
          }
        }
      } else {
        url += '/STATIONNEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
    console.log("link vidange",url);
  }

  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/parc/stationnement/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/ASSURANCE/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getGenerer(){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase +  '/generate/parc/stationnement'
    window.open(`${url}`);
  }

  import(data){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'secure/import/parc'
    return this.api._post(`${url}/stationnement`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(id: string): Observable<Stationnement> {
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
