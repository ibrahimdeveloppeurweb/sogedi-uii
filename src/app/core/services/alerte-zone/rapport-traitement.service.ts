import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { RapportTraitement, RapportTraitementPayload } from '@core/models/alerte-zone/rapport-traitement';
import { environment } from '@env/environment';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class RapportTraitementService {
  file: any;
  uuid: any;
  private url = 'secure/extra/rapport-traitement';
  private urlBase = environment.publicUrl;
  private namespace = "rapport-traitement";
  public edit: boolean = false;
  rapportTraitement: RapportTraitement;

  constructor(private api: ApiService) { }

  setRapportTraitement(rapportTraitement: RapportTraitement) {
    this.rapportTraitement = rapportTraitement;
  }

  getRapportTraitement(): RapportTraitement {
    return this.rapportTraitement;
  }

  setFile(file) {
    this.file = file;
  }

  getFile() {
    return this.file;
  }

  index(filters?: any): Observable<RapportTraitement[]> {
    return this.api._get(`${this.url}/`, filters).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<RapportTraitement> {
    return this.api._get(`${this.url}/show`, { uuid: uuid }).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }

  create(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(uuid: string, data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString());
    return this.api._post(`${this.url}/${uuid}/edit`, form).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(uuid: string): Observable<any> {
    return this.api._delete(`${this.url}/${uuid}/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printer(type: string, userKey: string, data?: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return;
    }
    let url = `printer/${this.namespace}/${userKey}`;
    if (type === 'SHOW') {
      url = (data) ? url + '/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export(userKey: string, filters?: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return;
    }
    let url = `export/extra/rapport-traitement/${userKey}`;
    // Add filters to URL if needed
    window.open(`${this.urlBase}/${url}`);
  }
}
