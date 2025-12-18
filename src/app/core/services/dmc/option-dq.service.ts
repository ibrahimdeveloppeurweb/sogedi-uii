import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { OptionDq } from '@core/models/dmc/option-dq';

@Injectable({
  providedIn: 'root'
})
export class OptionDqService {
  optionDq: OptionDq;
  public type: string = "";
  private url: string = "secure/dmc/lot/option/dq";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  setOtion(optionDq: OptionDq) {
    this.optionDq = optionDq;
  }

  getOption(): OptionDq {
    return this.optionDq;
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

  index(parentUuid = null, sectionUuid = null, lotUuid = null, projetUuid = null, type = null): Observable<OptionDq[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }


    return this.api._get(`${this.url}/${parentUuid}/${sectionUuid}/${lotUuid}/${projetUuid}/${type}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<any> {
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

  delete(id: string): Observable<OptionDq> {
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
}

