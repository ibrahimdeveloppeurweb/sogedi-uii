import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { environment } from '@env/environment';
import { catchError, map } from 'rxjs/operators';
import { Projet } from '@core/models/projet/projet';
import { Par } from '@core/models/indemnisation/par';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class ParService {

  public projet: Projet;
  par: Par;
  file: any
  public edit: boolean = false;
  public uuid: string = '';
  public niveau: string
  public libelle: string = ''
  private urlBase = environment.publicUrl;
  private url = 'secure/indemnisation';
  private exportUrl = '';
  private namespace = "indemnisation";
  private ulrDash = 'secure/extra/dashboard/indemnisation/null'

  constructor(private api: ApiService) { }

  setPar(par: Par){
    this.par = par;
  }

  getPar(): Par {
    return this.par;
  }

  setProjet(projet: Projet){
    this.projet = projet;
  }

  getProjet(): Projet {
    return this.projet;
  }

  setFile(file) {
    this.file = file;
  }
  getFile() {
    return this.file;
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

  soumettre(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre/validation`, data).pipe(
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
    return this.api._post(`${this.url}/rejete`, data).pipe(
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

  update(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(projet?: string): Observable<Par[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`, {
      projet: projet
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  // getValueDash(): Observable<any[]> {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet()
  //     return Observable.create(obs => {
  //       obs.next(),
  //       obs.complete()
  //     });
  //   }

  //   return this.api._post(`${this.url}`).pipe(
  //     map((response: any) => response),
  //     catchError((error: any) => throwError(error))
  //   );
  // }

  getValueDash(data): Observable<any> {
    return this.api._post(`${this.ulrDash}`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getValueDashSingle(uuid: string): Observable<Par> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/extra/dashboard/par/${uuid}`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  show(uuid: string): Observable<Par> {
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

  delete(uuid: string): Observable<any> {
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

}

