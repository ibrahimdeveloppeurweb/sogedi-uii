import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { catchError, map, retry } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { AttachementProjet, OldAttachement } from '@core/models/projet/attachement-projet';

@Injectable({
  providedIn: 'root'
})
export class AttachementProjetService {
  file: any
  public type: string = "";
  public edit: boolean = false;
  attachement: AttachementProjet;
  oldAttachement: OldAttachement;
  private urlBase = environment.publicUrl;
  private url = 'secure/projet/attachement';
  private namespace: string = "attachement";

  constructor(private api: ApiService) {
  }

  setAttachement(attachement: AttachementProjet) {
    this.attachement = attachement;
  }

  getAttachement(): AttachementProjet {
    return this.attachement;
  }

  setOldAttachement(attachement: OldAttachement) {
    this.oldAttachement = attachement;
  }

  getOldAttachement(): OldAttachement {
    return this.oldAttachement;
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
  }

  add(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    console.log('data',data)
    console.log('data.uuid',data.uuid)
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    console.log('uuid',uuid)
    if (uuid) {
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

  generate(data: any) {
    return this.api._post(`${this.url}/${data.uuid}/generate/decompte`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: any): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(projetUuid: string, constat?: string, sousProjetUuid?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      projetUuid: projetUuid,
      constat: constat,
      sousProjetUuid: sousProjetUuid,
    }).pipe(
      retry(1),
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<AttachementProjet> {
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

  printer(type: string, userKey: string, data: any, etat?, attachementUuid?, itineraireUuid?): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/projet/' + this.namespace + '/' + userKey;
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
        url += '/ATTACHEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }

    url = (data) ? url + '/' + data + '?mode='+etat : url + '?mode='+etat;

    if (attachementUuid && attachementUuid !== undefined) url += '&attachementUuid='+attachementUuid;
    if (itineraireUuid && itineraireUuid !== undefined) url += '&itineraireUuid='+itineraireUuid;

    // if (type === 'SHOW') {
    //   url = (data) ? url + '/' + data : url;
    // }else {
    //   url = (data) ? url + '/' + data + '?mode='+etat : url;
    // }
    console.log('url', url);
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
}
