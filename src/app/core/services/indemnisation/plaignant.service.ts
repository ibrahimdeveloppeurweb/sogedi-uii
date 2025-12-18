import { Injectable } from '@angular/core';
import { Beneficiaire } from '@core/models/indemnisation/beneficiaire';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Plaignant } from '@core/models/plainte/plaignant';

@Injectable({
  providedIn: 'root'
})
export class PlaignantService {

  plaignant: Plaignant;
  file: any
  public edit: boolean = false;
  public type: string = ''
  private urlBase = environment.publicUrl;
  private url = 'secure/plainte/plaignant';
  private exportUrl = '';
  private namespace = "plaignant"

  constructor(private api: ApiService) { }

  setPlaignant(plaignant: Plaignant){
    this.plaignant = plaignant;
  }

  getPlaignant(): Plaignant {
    return this.plaignant;
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
  }

  add(data: any): Observable<any> {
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
    // if (data.uuid) {
    //   return this.update(data);
    // } else {
    //   return this.create(data);
    // }
  }

  create(data: any): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  signature(data: any): Observable<any> {
    return this.api._post(`${this.url}/signature`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  // update(data: FormData): Observable<any> {
    update(data: any): Observable<any> {
    // const uuid = JSON.parse(data.get('data').toString()).uuid;
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  soumettre(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre/validation`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validate(uuid): Observable<any> {
    return this.api._post(`${this.url}/${uuid}/validate`, uuid).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  rejete(data): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/reject`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(indemnisation: string, bien?: string): Observable<Plaignant[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`, {
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );

    return this.api._get(`${this.url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getOccupants(bien: string): Observable<any[]> {
    console.log('bin', bien)
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/occupation/`, {
      bien: bien
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Plaignant> {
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
