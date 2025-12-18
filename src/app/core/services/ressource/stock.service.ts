import { Injectable } from '@angular/core';
import { Stock } from '@core/models/ressource/stock';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class StockService {
  stock: Stock;
  public type: string = "";
  private url: string = "secure/ressource/stock";
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private namespace = "stock";

  constructor(private api: ApiService) {
  }

  setStock(stock: Stock) {
    this.stock = stock;
  }

  getStock(): Stock {
    return this.stock;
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

  index(ressourceUuid?:string, entrepotM?: string): Observable<Stock[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      ressourceUuid: ressourceUuid,
      entrepotM: entrepotM
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Stock> {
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

  delete(id: string): Observable<Stock> {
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


  printer(type: string,  userKey: string, data: any, ressource: any): void {    
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url
    if(type === 'LISTE'){
      url = 'printer/' + this.namespace + '/'  + userKey + '/' + ressource;
    }else if(type === 'SHOW'){
      url = 'printer/' + this.namespace + '/'  + userKey;
    }
    if(type === 'LISTE') {
      if(data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if(k !== 'uuid') {
              url += '/' + data[k];
            }
          }
        }
      } else {
        url += '/STOCK/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }
  
  getStockList(){
    return [
      {
        uuid: "entrepot001",
        id: 1,
        code: "entrepot00001",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        entrepot: "Mistral",
        qtePiece: 10000,
        valeur: 1000000,
        ville: "Abidjan",
        commune: "Abobo",
        quartier: "N\'dotré",
        type: "Production",
        responsableEntrepot: "seydou",
        responsableValidEntre: "seydou",
        unite: "PCS"
      },
      {
        uuid: "entrepot002",
        id: 1,
        code: "entrepot00002",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        entrepot: "Nina",
        qtePiece: 9000,
        valeur: 29000000,
        ville: "Abidjan",
        commune: "Cocody",
        quartier: "Angré",
        type: "Distribution",
        responsableEntrepot: "seydou",
        responsableValidEntre: "seydou",
        unite: "PCS"
      },
      {
        uuid: "entrepot003",
        id: 1,
        code: "entrepot00003",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        entrepot: "Le soleil",
        qtePiece: 100000,
        valeur: 39000000,
        ville: "Abidjan",
        commune: "Anyama",
        quartier: "Anyama",
        type: "Terminal",
        responsableEntrepot: "seydou",
        responsableValidEntre: "seydou",
        unite: "PCS"
      }
     
    ]
  }
}
