import { Injectable } from "@angular/core";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";
import { environment } from "@env/environment";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { Plaignant } from "@core/models/plainte/plaignant";

@Injectable({
  providedIn: "root"
})
export class PlaignantService {
  plaignant: Plaignant;
  public edit = false;
  public type = "";
  public profile = false;
  private urlBase = environment.publicUrl;
  private url = "secure/plainte/plaignant";
  private namespace = "plaignant";

  constructor(private api: ApiService) {}

  setPlaignant(plaignant: Plaignant) {
    this.plaignant = plaignant;
  }

  getPlaignant(): Plaignant {
    return this.plaignant;
  }

  add(data: FormData): Observable<any> {
    const form = JSON.parse(data.get("data").toString());
    if (!navigator.onLine) {
      NoInternetHelper.internet();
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
    const uuid = JSON.parse(data.get("data").toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  unLooked(data): Observable<any> {
    return this.api._post(`unlock`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  reset(data: any): Observable<any> {
    return this.api._post(`${this.url}/reset/password`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  editPasword(data: any): Observable<any> {
    return this.api._post(`${this.url}/edit/password`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Plaignant[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }

    return this.api._get(`${this.url}/`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
    // console.log(map);
  }

  show(uuid: string): Observable<Plaignant> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`, null).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }

  delete(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }

    return this.api._delete(`${this.url}/${uuid}/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printer(type: string,  userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'printer/' + this.namespace + '/'  + userKey;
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
        url += '/PLAIGNANT/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return;
    }

    let url = "export/plainte/plaignant/" + userKey;
    if (data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if (k !== "uuid") {
            url += "/" + data[k];
          }
        }
      }
    } else {
      url +=
        "/PLAINGNANT/null/null/null/null/null/null/null/null/null/null/null/10/null";
    }
    window.open(`${this.urlBase}/${url}`);
  }
  getGenerer() {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    let url = this.urlBase + "/generate/plainte/plaignant";
    window.open(`${url}`);
  }

  import(data) {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    let url = "secure/import/security";
    return this.api._post(`${url}/user`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  // getLockedUsers() {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet();
  //     return Observable.create(obs => {
  //       obs.next(), obs.complete();
  //     });
  //   }
  //
  //   return this.api._get(`${this.sessionUrl}/locked`).pipe(
  //     map((response: any) => response),
  //     catchError((error: any) => throwError(error))
  //   );
  // }

  // securitySessionList(type) {
  //   if (!navigator.onLine) {
  //     NoInternetHelper.internet();
  //     return Observable.create(obs => {
  //       obs.next(), obs.complete();
  //     });
  //   }
  //
  //   return this.api._get(`${this.sessionUrl}?type=${type}`).pipe(
  //     map((response: any) => response),
  //     catchError((error: any) => throwError(error))
  //   );
  // }
}
