import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map, retry} from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Vehicule } from '@core/models/parc-auto/vehicule';

@Injectable({
  providedIn: 'root'
})
export class VehiculeService {
  vehicule: Vehicule;
  file: any;
  public edit: boolean = false;
  public type: boolean = false;
  public uuid: string = null;
  private urlBase = environment.publicUrl;
  private url = 'secure/parc/vehicule';
  private namespace = "vehicule";

  constructor(private api: ApiService) {
  }

  setVehicule(vehicule: Vehicule) {
    this.vehicule = vehicule;
  }

  getVehicule(): Vehicule {
    return this.vehicule;
  }

  setType(type) {
    this.type = type;
  }
  getType(): boolean {
    return this.type;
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

  assign(data: FormData, type): Observable<any> {
    const form = JSON.parse(data.get('data').toString())
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    let lien = type.toLowerCase();
    return this.api._post(`${this.url}/assigne/${lien}`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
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
  index(parcUuid?, agentVehiculeUuid?, chauffeurUuid?,type?, missionUuid?, immatriculation?, absence?, menu?): Observable<Vehicule[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }
    return this.api._get(`${this.url}/`, {
      parcUuid: parcUuid,
      agentVehiculeUuid:agentVehiculeUuid,
      chauffeurUuid: chauffeurUuid,
      type: type,
      missionUuid: missionUuid,
      immatriculation: immatriculation,
      absence: absence,
      menu:menu
    }
    ).pipe(
      retry(1),       
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(id: string): Observable<Vehicule> {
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
  
  show(uuid: string): Observable<Vehicule> {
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

  printer(type: string, userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url = 'printer/' + this.namespace + '/' + userKey;
    if(type === 'LISTE') {
      if(data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if(k !== 'uuid') {
              url += '/' + (data[k] != '' ? data[k] : null) ;
            }
          }
        }
      } else {
        url += '/VEHICULE/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export(userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/parc/vehicule/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid' && k !== 'ordre') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/VEHICULE/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getGenerer(){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase + '/import/parc/tenant'
    window.open(`${url}`);
  }
  
  import(data){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'secure/import/parc'
    return this.api._post(`${url}/vehicule`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  dashboard(): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    let url = 'secure/extra/dashboard/vehciule/null';
    let data =''
    return this.api._post(`${url}`, data).pipe(
      retry(1),       
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }
}
