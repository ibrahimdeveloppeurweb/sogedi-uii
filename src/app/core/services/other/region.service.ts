import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import {catchError, map} from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';
import { Region } from '@core/models/extra/region';

@Injectable({
  providedIn: 'root'
})
export class RegionService {

  region: Region;
  public edit: boolean = false;
  public type = "";
  private url = 'secure/extra/region';

  constructor(private api: ApiService) {
  }

  setRegion(region: Region) {
    this.region = region;
  }

  getRegion(): Region {
    return this.region;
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

  index(district: string): Observable<Region[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url;
    if(district) {
      url += '/' + district;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Region> {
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
}
