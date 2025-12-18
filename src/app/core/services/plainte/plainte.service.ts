import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Plainte } from '@core/models/plainte/plainte';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class PlainteService {

  plainte: Plainte;
  file: any
  public uuid:any = ''
  public type: string
  public espace: string
  private namespace = "plainte";
  private url = "secure/plainte";
  private urlBase = environment.publicUrl;
  public edit: boolean = false;

  constructor(private api: ApiService) { }

  setPlainte(plainte: Plainte) {
    this.plainte = plainte;
  }

  getPlainte(): Plainte {
    return this.plainte;
  }

  add(data: FormData): Observable<any> {
    const form = JSON.parse(data.get('data').toString())

    if (form.uuid) {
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

  update(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get("data").toString()).uuid;
    console.log(uuid);

    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  qualification(data: any): Observable<any> {
    return this.api._post(`${this.url}/qualification`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  cloturer(data: any): Observable<any> {
    return this.api._post(`${this.url}/cloturer`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(plaingnant=null, categorie=null, caracteristique=null, cloturer=null, qualifier=null, assigner=null): Observable<any[]> {
    return this.api._get(`${this.url}/`, {
      assigner: assigner,
      cloturer: cloturer,
      categorie: categorie,
      qualifier: qualifier,
      plaingnant: plaingnant,
      caracteristique: caracteristique
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListMessage(plainte: string, plaignant: string = ''): Observable<any[]> {
    return this.api._get(`${this.url}/message`, { plainte: plainte, plaignant: plaignant }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<any> {
    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }

  validate(data: any): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).plainte;
    return this.api._post(`${this.url}/${uuid}/cloturer`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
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

  reject(data: any): Observable<any> {
    return this.api._post(`${this.url}/${data.plainte}/reject`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }


  printer(budget: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/'  + userKey;
    if(budget === 'LISTE') {
      if(data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if(k !== 'uuid') {
              url += '/' + data[k];
            }
          }
        }
      } else {
        url += '/BUDGET/null/null/null/null/null/null/null/10'
      }
    }

    if(budget === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

}
