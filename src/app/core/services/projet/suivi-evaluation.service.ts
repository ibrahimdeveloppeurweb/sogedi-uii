import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { PoidsProjet, ProjectEvaluation, Projet } from '@core/models/projet/projet';
import { environment } from '@env/environment';
import { HttpClient } from '@angular/common/http';
import { SousProjet } from '@core/models/projet/sous-projet';

@Injectable({
  providedIn: 'root'
})
export class SuiviEvaluationService {
  file: any;
  uuid: any;
  projet: Projet;
  sousProjet: SousProjet;
  public edit: boolean = false;
  private namespace = "projet/suivi/evaluation";
  private url = "secure/projet/suivi/evaluation";
  private urlBase = environment.publicUrl;

  constructor(
    private api: ApiService,
    private http: HttpClient
  ) {
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
  }

  search(data: any, namespace: string, uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    let url = this.url;
    // url += (uuid) ? '/' + namespace + '/' + uuid : '/' + namespace + '/null';
    return this.api._post(`${url}`, data).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }

  getFilterData(): Observable<any> {
    let url = this.urlBase;
    return this.http.get(`${url}/insecure/projet/projet/get/filter/data`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  demarre(data: SousProjet): Observable<any> {
    return this.api._post(`${this.url}/demarre`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<SousProjet> {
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

  /*** Sous Projets ***/
  getSousProjets(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }


  setSousProjet(sousProjet: SousProjet) {
    this.sousProjet = sousProjet;
  }

  getSousProjet(): SousProjet {
    return this.sousProjet;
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

  delete(id: string): Observable<Projet> {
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

  /*** Sous Projets ***/
  printer(type: string, userKey: string, data: any): void {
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
        url += '/PROJET/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/10'
      }
    }
    if (type === 'SHOW') {
      url = (data) ? url + '/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url = 'export/projet/suivi/projet/' + userKey;
    if (data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if (k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/PROJET/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/null/10'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  evaluateProject(data: { projectUuid: string, evaluation: ProjectEvaluation, poids: PoidsProjet }): Observable<any> {
    const formData = new FormData();
    formData.append('data', JSON.stringify(data));
    return this.api._post(`${this.url}/add/evaluation`, formData).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  addOldAttachement(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/add/evaluation`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getPhotos(uuid: string, limit: boolean = true): Observable<any> {
    return this.http.get(`${this.urlBase}/insecure/projet/sousprojet/${uuid}/photos/list?limit=${limit}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  deleteFile(uuid: string): Observable<any> {
    return this.http.post(`${this.urlBase}/file/${uuid}/delete`, null).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  deletePhotos(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${uuid}/photos/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  addDossierPaiement(data: FormData): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._post(`${this.url}/add/dossier/paiement`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  deleteDossierPaiement(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._delete(`${this.url}/${uuid}/dossier/paiement/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
}
