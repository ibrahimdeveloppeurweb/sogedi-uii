import { Injectable } from "@angular/core";
import { Observable, throwError } from "rxjs";
import { catchError, map, retry } from "rxjs/operators";
import { environment } from "@env/environment";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";
import { Constat, OldConstat } from "@core/models/projet/constat";
import { OptionConstat } from "@core/models/projet/option-constat";
@Injectable({
  providedIn: "root"
})
export class ConstatService {
  getProjet(): import("../../models/projet/projet").Projet {
    throw new Error("Method not implemented.");
  }
  constat: Constat;
  oldConstat!: OldConstat;
  constatMois: ConstatMois[];
  optionConstat: OptionConstat;
  public uuid = "";
  public edit: boolean = false;
  private namespace = "constat";
  public type: string = "CONSTAT";
  private url = "secure/tiers/constat";
  private urlBase = environment.publicUrl;
  constructor(private api: ApiService) {
    this.constatMois = []
  }
  setConstat(constat: Constat) {
    this.constat = constat;
  }
  getConstat(): Constat {
    return this.constat;
  }
  setOldConstat(constat: OldConstat) {
    console.log("setOldConstat called");
    console.log(constat);
    this.oldConstat = constat;
  }
  getOldConstat(): OldConstat {
    return this.oldConstat;
  }
  getConstatMois(): ConstatMois[] {
    return this.constatMois;
  }
  addConstatMois(constatMois: ConstatMois) {
    this.constatMois.push(constatMois)
  }
  setOptionConstat(optionConstat: OptionConstat) {
    this.optionConstat = optionConstat;
  }
  getOptionConstat(): OptionConstat {
    return this.optionConstat;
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
  index(lotUuid = null, periode = null, sousProjetUuid = null, projet = null): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }
    return this.api
      ._get(`${this.url}/`, {
        projet: projet,
        periode: periode,
        lotUuid: lotUuid,
        sousProjetUuid: sousProjetUuid
      })
      .pipe(
        retry(1),
        map((response: any) => response),
        catchError((error: any) => throwError(error))
      );
  }
  show(uuid: string): Observable<Constat> {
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
  delete(uuid: string): Observable<Constat> {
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
  getSoumettre(data): Observable<any> {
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
          "/CONSTAT/null/null/null/null/null/null/null/null/null/null/10/null";
      }
    }
    if (type === "SHOW") {
      url = data ? url + "/" + data : url;
    }
    window.open(`${this.urlBase}/${url}`, "_blank");
  }

  getOldList(lotUuid = null, periode = null): Observable<OldConstat[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet();
      return Observable.create(obs => {
        obs.next(), obs.complete();
      });
    }
    return this.api
      ._get(`${this.url}`, {
        periode: periode,
        lotUuid: lotUuid
      })
      .pipe(
        map((response: any) => response),
        catchError((error: any) => throwError(error))
      );
  }
}
export interface ConstatMois {
  mois: any,
  constat: Constat
}
