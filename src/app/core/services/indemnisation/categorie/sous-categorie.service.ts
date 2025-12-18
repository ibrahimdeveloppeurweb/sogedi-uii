import { Injectable } from '@angular/core';
import { SousCategorie } from '@core/models/indemnisation/categorie/sous-categorie';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '@core/services/extra/api.service';

@Injectable({
  providedIn: 'root'
})
export class SousCategorieService {

  sousCategorie: SousCategorie;
  public edit: boolean = false;
  public type: string = '';
  private urlBase = environment.publicUrl;
  private url = 'secure/indemnisation/sousCategorie';
  private namespace = "categorie";

  constructor(private api: ApiService) {
  }

  setSousCategorie(sousCategorie: SousCategorie) {
    this.sousCategorie = sousCategorie;
  }

  getSousCategorie(): SousCategorie {
    return this.sousCategorie;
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

  create(data): Observable<any> {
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

  index(categorie?: string): Observable<SousCategorie[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`,
    {
      categorie: categorie
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<SousCategorie> {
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

  delete(id: string): Observable<SousCategorie> {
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

  // getCategorieList(){
  //   return [
  //     {
  //       uuid: "Catego-001-001",
  //       id: 1,
  //       libelle: "Immeuble par nature",
  //       code: "Catego-001-001",
  //       createdAt: "19/04/2022 12:12:00",
  //       updatedAt: "19/04/2022 12:12:00",
  //       create: "Diarra seydou",
  //       update: "Diarra seydou",
  //     },
  //     {
  //       uuid: "Catego-002-002",
  //       id: 2,
  //       libelle: "Immeuble par destination",
  //       code: "Catego-002-002",
  //       createdAt: "19/04/2022 12:12:00",
  //       updatedAt: "19/04/2022 12:12:00",
  //       create: "Diarra seydou",
  //       update: "Diarra seydou",
  //     }
  //   ]
  // }
}
