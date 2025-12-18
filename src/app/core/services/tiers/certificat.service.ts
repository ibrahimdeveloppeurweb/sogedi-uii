import { Injectable } from '@angular/core';
import { Certificat } from '@core/models/tiers/certificat';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CertificatService {

  certificat: Certificat;
  public type: string = "";
  private url: string = "secure/tiers/certificat";
  public edit: boolean = false;
  private namespace: string = "";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setCertificat(certificat: Certificat) {
    this.certificat = certificat;
  }

  getCertificat(): Certificat {
    return this.certificat;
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

  index(tiers, commande): Observable<Certificat[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      tiers: tiers,
      commande: commande
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Certificat> {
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

  delete(id: string): Observable<Certificat> {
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

  getPrinterShow(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/tiers/certificat/'  + userKey;
    url = (data) ? url +'/' + data : url;
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
}
