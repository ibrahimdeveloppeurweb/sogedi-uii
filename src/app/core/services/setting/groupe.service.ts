import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import {catchError, map} from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { Groupe } from '@core/models/setting/groupe';



@Injectable({
  providedIn: 'root'
})
export class GroupeService {

  groupe: Groupe;
  public edit: boolean = false;
  public type = "";
  private urlBase = environment.publicUrl;
  private url = 'secure/setting/groupe';
  private namespace = "groupe";

  constructor(private api: ApiService) {
  }

  setGroupe(groupe: Groupe) {
    this.groupe = groupe;
  }

  getGroupe(): Groupe {
    return this.groupe;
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

  index(): Observable<Groupe[]> {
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

  show(uuid: string): Observable<Groupe> {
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
        url += '/GROUPE/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  // exporte( userKey: string, data: any): void {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet()
  //     return;
  //   }

  //   let url = 'export/setting/groupe/' + userKey;
  //   if(data && data !== undefined) {
  //     for (const k in data) {
  //       if (data.hasOwnProperty(k)) {
  //         if(k !== 'uuid') {
  //           url += '/' + data[k];
  //         }
  //       }
  //     }
  //   } else {
  //     url += '/GROUPE/null/null/null/null/null/null/null/null/null/null/10/null'
  //   }
  //   window.open(`${this.urlBase}/${url}`);
  // }

  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/setting/groupe/' + userKey;

    const requiredParams = [
      'type', 'categorie', 'name', 'autre', 'label', 'etat', 
      'dateD', 'dateF', 'designation', 'libelle', 'code', 
      'count', 'user'
    ];

    if (data && data !== undefined) {
      requiredParams.forEach(param => {
        if (data.hasOwnProperty(param)) {
          url += '/' + data[param];  
        } else {
          url += '/null';  
        }
      });
    } else {
      url += '/GROUPE/null/null/null/null/null/null/null/null/null/null/10/null'
    }

    window.open(`${this.urlBase}/${url}`);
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


  import(data){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'secure/import/setting'
    return this.api._post(`${url}/groupe`, data).pipe(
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
    var url = this.urlBase +  '/generate/setting/groupe'
    window.open(`${url}`);
  }
}
