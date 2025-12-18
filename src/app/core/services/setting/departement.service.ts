import { Injectable } from '@angular/core';
  import { Observable, throwError } from 'rxjs';
import { environment } from '@env/environment';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Departement } from '@core/models/setting/departement';

@Injectable({
  providedIn: 'root'
})
export class DepartementService {

  departement: Departement;
  public edit: boolean = false;
  public type = "";
  private urlBase = environment.publicUrl;
  private url = 'secure/setting/departement';
  private namespace = "departement";

  constructor(private api: ApiService) {
  }

  setDepartement(departement: Departement) {
    this.departement = departement;
  }

  getDepartement(): Departement {
    return this.departement;
  }

  add(data: any): Observable<any> {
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

  create(data: any): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: any): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(groupe: string, direction: string): Observable<Departement[]> {
    if (!navigator.onLine) {
       NoInternetHelper.internet()
       return Observable.create(obs => {
        obs.next(),
         obs.complete()
       });
    }

    let url = this.url;
    if(groupe) {
      url += '/' + groupe;
    } else {
      url += '/' + 'null';
    }
    if(direction) {
      url += '/' + direction;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getDtz(groupe: string, direction: string): Observable<Departement[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url+'/dtz';
    if(groupe) {
      url += '/' + groupe;
    } else {
      url += '/' + 'null';
    }
    if(direction) {
      url += '/' + direction;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Departement> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/details/departement/${uuid}/show`).pipe(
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
  generateImportModel(){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create((obs:any) => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase +  '/generate/setting/groupe'
    window.open(`${url}`);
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
        url += '/DEPARTEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export( userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    const requiredParams = [
      'type', 'categorie', 'name', 'autre', 'label', 'etat', 
      'dateD', 'dateF', 'designation', 'libelle', 'code', 
      'count', 'user'
    ];

    let url = 'export/setting/departement/' + userKey;
    if (data && data !== undefined) {
      requiredParams.forEach(param => {
        if (data.hasOwnProperty(param)) {
          url += '/' + data[param];  
        } else {
          url += '/null';  
        }
      });
    } else {
      url += '/DEPARTEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  import(data){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'secure/import/setting'
    return this.api._post(`${url}/departement`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getGenerer(){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase +  '/generate/setting/departement'
    window.open(`${url}`);
  }
}
