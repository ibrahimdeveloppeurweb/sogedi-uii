import { Injectable } from '@angular/core';
// import { Utilisateur } from '@core/models/setting/utilisateur';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { User } from '@core/models/security/user';

@Injectable({
  providedIn: 'root'
})
export class UtilisateurService {
  utilisateur: User;
  public edit: boolean = false;
  public type: string = '';
  public profile: boolean = false;
  private urlBase = environment.publicUrl;
  private sessionUrl = 'secure/extra/dashboard/security';
  private url = 'secure/security/user';
  private namespace = "security";

  constructor(private api: ApiService) {
  }

  setUtilisateur(utilisateur: User) {
    this.utilisateur = utilisateur;
  }

  getUtilisateur(): User {
    return this.utilisateur;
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

  unLooked(data): Observable<any> {
    return this.api._post(`unlock`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  reset(data: any): Observable<any> {
    return this.api._post(`${this.url}/reset/password`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  editPasword(data: any): Observable<any> {
    return this.api._post(`${this.url}/edit/password`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

   index(): Observable<User[]> {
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

   show(uuid: string): Observable<User> {
     if (!navigator.onLine) {
       NoInternetHelper.internet()
       return Observable.create(obs => {
         obs.next(),
         obs.complete()
       });
     }

     return this.api._get(`${this.url}/${uuid}/show`, null).pipe(
       map((response: any) => response),
       catchError((error: any) => throwError(error))
     )
   }

  delete(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${uuid}/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printer(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/user/'  + userKey;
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
        url += '/UTILISATEUR/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/security/user/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/UTILISATEUR/null/null/null/null/null/null/null/null/null/null/10/null'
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
    var url = this.urlBase +  '/generate/security/user'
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
    var url = 'secure/import/security'
    return this.api._post(`${url}/user`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getLockedUsers()
  {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.sessionUrl}/locked`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  securitySessionList(type)
  {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.sessionUrl}?type=${type}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
}
