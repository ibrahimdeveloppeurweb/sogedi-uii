import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Budget } from '@core/models/budget/budget';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {
  budget: Budget;
  type: string = ''
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = 'secure/budget';
  private namespace = "budget";

  constructor(private api: ApiService) {
  }

  setBudget(budget: Budget) {
    this.budget = budget;
  }

  getBudget(): Budget {
    return this.budget;
  }

  setType(type: string) {
    this.type = type;
  }

  getType(): String {
    return this.type;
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

  notifier(uuid?, formData?) {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.api._post(`${this.url}/${uuid}/diffuser`, formData).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  transformBudget(data) {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    return this.api._post(`${this.url}/${data.uuid}/transform`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  create(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  transformeEx(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/exercice`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  
  update(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    console.log('uuid',uuid)
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(user?:string, type?:string, statut?:string, menu?:string): Observable<Budget[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`, {
      user: user,
      type: type,
      statut: statut,
      menu: menu
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Budget> {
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

  getSingleOption(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/option/show`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }

  dupliquer(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/dupliquer`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }


  validate(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/validate`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  reject(data): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    const uuid = data.uuid;
    return this.api._post(`${this.url}/${uuid}/reject`, data).pipe(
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

  export( userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/rh/agent/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/LIGNE/null/null/null/null/null/null/null/DESC/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }
}
