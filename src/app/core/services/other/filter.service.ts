import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { map, catchError, retry } from "rxjs/operators";
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { TokenStorageService } from '../extra/token-storage.service';

@Injectable({
  providedIn: 'root'
})
export class FilterService {
  user: any;
  public type: string = "";
  public filter: any;
  public result: any;
  private url = "secure/filter";
  private urlD = "secure/extra/dashboard";
  private urlFolder = "secure/extra/filter";


  constructor(
    private api: ApiService,
    private auth: TokenStorageService,
  ) {
    this.user = this.auth.getDataToken() ? this.auth.getDataToken() : null;
  }

  search(data: any, namespace: string, uuid: string): Observable<any> {
    // if (!navigator.onLine) {
    //   NoInternetHelper.internet()
    //   return Observable.create(obs => {
    //     obs.next();
    //     obs.complete();
    //   });
    // }
    this.filter = data
    let url = this.url;
    url += (uuid) ? '/' + namespace + '/' + uuid : '/' + namespace + '/null';
    return this.api._post(`${url}`, data).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }
  
  searchFolderByUser(data: any, namespace: string, uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    this.filter = data
    let url = this.urlFolder;
    url += (uuid) ? '/' + namespace + '/' + uuid : '/' + namespace + '/null';
    return this.api._post(`${url}`, data).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }

  dashboard(data: any, namespace: string, uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    let url = this.urlD;
    url += (uuid) ? '/' + namespace + '/' + uuid : '/' + namespace + '/null';
    return this.api._post(`${url}`, data).pipe(
      retry(1), 
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }
}
