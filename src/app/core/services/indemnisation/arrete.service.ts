import { Injectable } from "@angular/core";
import { Arrete } from "@core/models/indemnisation/arrete";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";
import { environment } from "@env/environment";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";

@Injectable({
  providedIn: "root"
})
export class ArreteService {
  arrete: Arrete;
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = "secure/indemnisation/arretes";
  private namespace = "indemnisation/arretes";

  constructor(private api: ApiService) {}

  setArrete(arrete: Arrete) {
    this.arrete = arrete;
  }

  getArrete(): Arrete {
    return this.arrete;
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

  addDossier(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get("data").toString()).arrete;
    return this.api._post(`${this.url}/${uuid}/dossier/add`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  addSigned(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get("data").toString()).arrete;
    return this.api._post(`${this.url}/${uuid}/signed`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(par?: string, bien?: string, pap?: string): Observable<Arrete[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }

    return this.api
      ._get(`${this.url}`, {
        parUuid: par,
        bienUuid: bien,
        papUuid: pap
      })
      .pipe(
        map((response: any) => response),
        catchError((error: any) => throwError(error))
      );
  }

  show(uuid: string): Observable<Arrete> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`).pipe(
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

  deleteDossier(uuid): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }

    return this.api._delete(`${this.url}/${uuid}/dossier/delete`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printer(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return;
    }

    let url = "printer/" + this.namespace + "/" + userKey;
    if (type === "LISTE") {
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
          "/ARRETE/null/null/null/null/null/null/null/null/null/null/10/null";
      }
    }
    if (type === "SHOW") {
      url = data ? url + "/" + data : url;
    }
    window.open(`${this.urlBase}/${url}`, "_blank");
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

  soumettre(uuid: string): Observable<any> {
    return this.api._post(`${this.url}/${uuid}/soumettre`, null).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  printSigned(file): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return;
    }

    let url = file.fullPath

    window.open(`${this.urlBase}/${url}`, "_blank");
  }
}
