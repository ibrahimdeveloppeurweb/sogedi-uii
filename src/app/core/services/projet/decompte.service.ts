import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { catchError, map, retry } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Decompte, OldDecompte } from '@core/models/projet/decompte';
import { DecompteZero } from '@core/models/projet/decompte-zero';

@Injectable({
  providedIn: 'root'
})
export class DecompteService {
  decompte: Decompte;
  oldDecompte: OldDecompte;
  decompteZero: DecompteZero;
  public type: string = "";
  public details = [];

  public edit: boolean = false;
  private url = 'secure/projet/decompte';
  private namespace = "projet/decompte";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setDecompte(decompte: Decompte) {
    this.decompte = decompte;
  }

  setDetails(details) {
    this.details = details;
  }

  setOldDecompte(decompte: OldDecompte) {
    this.oldDecompte = decompte;
  }

  setDecompteZero(decompteZero: DecompteZero) {
    this.decompteZero = decompteZero;
  }

  getDecompte(): Decompte {
    return this.decompte;
  }

  getDetails() {
    return this.details;
  }

  getOldDecompte(): OldDecompte {
    return this.oldDecompte;
  }

  getDecompteZero(): DecompteZero {
    return this.decompteZero;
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

  genererDecompteZero(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/generer/decomptezero`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  justificatif(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/justificatif`, data).pipe(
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

  sendToValidate(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validate(data): Observable<any> {
    return this.api._post(`${this.url}/validate`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  rejete(data): Observable<any> {
    return this.api._post(`${this.url}/reject`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(projetUuid?: string,devisQuantitatifId? : string, sousProjetUuid?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      projetUuid: projetUuid,
      devisQuantitatif: devisQuantitatifId,
      sousProjetUuid: sousProjetUuid
    }).pipe(
      retry(1),
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Decompte> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/show`, {
      uuid: uuid
    }).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  delete(uuid: string): Observable<Decompte> {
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
  printer(type: string, userKey: string, data: any, printType?: string): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/' + userKey;
    if (type === 'LISTE') {
      if (data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if (k !== 'uuid') {
              url += '/' + data[k];
            }
          }
        }
      } else {
        url += '/DECOMPTE/null/null/null/null/null/null/null/null/null/null/ASC/10/null';
      }
    }
    if (type === 'SHOW') {
      url = (data) ? url + '/' + data : url + '/' + (printType) ? printType : 'landscape';
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/projet/decompte/' + userKey;
    if (data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if (k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/DECOMPTE/null/null/null/null/null/null/null/null/null/null/ASC/10/null';
    }
    window.open(`${this.urlBase}/${url}`);
  }
  import(data) {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'secure/import/projet'
    return this.api._post(`${url}/decompte`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  getGenerer() {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase + '/generate/projet/decompte'
    window.open(`${url}`);
  }
}
