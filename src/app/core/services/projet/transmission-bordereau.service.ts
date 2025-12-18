import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

import { environment } from '@env/environment';
import { HttpClient } from '@angular/common/http';
import { TransmissionBordereau } from '@core/models/projet/transmission-bordereau';
import { BordereauEnvoi } from '@core/models/projet/bordereau-envoi';

@Injectable({
  providedIn: 'root'
})
export class TransmissionBordereauService {
  file: any
  uuid: any
  transmission: TransmissionBordereau;
  public edit: boolean = false;
  public editSousProjet: boolean = false;
  private namespace = "transmission";
  private url = "secure/projet/transmission";
  private transmissionUrl = "secure/projet/bordereau";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) { }

  setTransmission(bordereau: TransmissionBordereau) {
    this.transmission = bordereau;
  }

  getTransmission(): TransmissionBordereau {
    return this.transmission;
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

  index(projet?: string): Observable<TransmissionBordereau[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }
    return this.api._get(`${this.url}/`, {
      projet: projet
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<TransmissionBordereau> {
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

  share(data: BordereauEnvoi): Observable<any> {
    let body = {
      bordereau: data
    }
    return this.api._post(`${this.transmissionUrl}/transmission-bordereau`, body).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
}
