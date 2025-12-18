import { Injectable } from '@angular/core';
import { ParametreGeneral } from '@core/models/setting/parametre-general';
import { ApiService, ApiUrlService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class SlideService {
  parametre: ParametreGeneral;
  public edit: boolean = false;
  public type: string = '';
  private url = 'secure/setting/slide';

  constructor(private api: ApiService, private apiPublic: ApiUrlService) {
  }

  setParametreGeneral(parametre: ParametreGeneral) {
    this.parametre = parametre;
  }

  getParametreGeneral(): ParametreGeneral {
    return this.parametre;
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
    return this.create(data);
  }

  create(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: FormData): Observable<any> {
    data.append('_method', 'PATCH');
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }


    return this.apiPublic._get(`insecure/setting/slide`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  
}
