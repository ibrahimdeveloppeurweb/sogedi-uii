import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from '@env/environment';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { Direction } from '@core/models/setting/direction';
import { NoInternetHelper } from 'src/app/global-component';



@Injectable({
  providedIn: 'root'
})
export class DirectionService {

  direction: Direction;
  public edit: boolean = false;
  public type = "";
  private urlBase = environment.publicUrl;
  private url = 'secure/setting/direction';
  private namespace = "direction";

  constructor(private api: ApiService) {
  }

  setDirection(direction: Direction) {
    this.direction = direction;
  }

  getDirection(): Direction {
    return this.direction;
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

  index(groupe: string): Observable<Direction[]> {
    // if (!navigator.onLine) {
    //   NoInternetHelper.internet()
    //   return Observable.create(obs => {
    //     obs.next(),
    //     obs.complete()
    //   });
    // }
    let url = this.url;
    if(groupe) {
      url += '/' + groupe;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Direction> {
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
        url += '/DIRECTION/null/null/null/null/null/null/null/null/null/null/10/null'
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

    let url = 'export/setting/direction/' + userKey;
    const requiredParams = [
      'type', 'categorie', 'name', 'autre', 'label', 'etat', 
      'dateD', 'dateF', 'designation', 'libelle', 'code', 
      'count', 'user'
    ];

    if (data && data !== undefined) {
      requiredParams.forEach(k => {
        if (data.hasOwnProperty(k)) {
          url += '/' + data[k];
        } else {
          url += '/null';  
        }
      });
    } else {
      url += '/DIRECTION/null/null/null/null/null/null/null/null/null/null/10/null'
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
    return this.api._post(`${url}/direction`, data).pipe(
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
    var url = this.urlBase +  '/generate/setting/direction'
    window.open(`${url}`);
  }
  generateImportModel(){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create((obs:any) => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase +  '/generate/setting/direction'
    window.open(`${url}`);
  }
}
