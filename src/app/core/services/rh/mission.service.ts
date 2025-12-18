import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, retry } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Mission } from '@core/models/rh/mission';

@Injectable({
  providedIn: 'root'
})
export class MissionService {
  mission: Mission;
  public edit: boolean = false;
  public interface: string = '';  
  private urlBase = environment.publicUrl;
  public type: boolean = false;
  public uuid: string = null;
  public niveau = '';
  private url = 'secure/rh/mission';
  private namespace = "mission";

  constructor(private api: ApiService) {
  }

  setMission(mission: Mission) {
    this.mission = mission;
  }
  getMission(): Mission {
    return this.mission;
  }

  setType(type) {
    this.type = type;
  }
  getType(): boolean {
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

  create(data): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  relance(data: any): Observable<any> {
    return this.api._post(`${this.url}/relance`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }


  rapport(data: FormData): Observable<any> {
    return this.api._post(`${this.url}/rapport`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  annuler(data: any): Observable<any> {
    return this.api._post(`${this.url}/annuler`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  relancer(data: any): Observable<any> {
    return this.api._post(`${this.url}/relancer`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }


  reporter(data: any): Observable<any> {
    return this.api._post(`${this.url}/reporter`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  prolonger(data: any): Observable<any> {
    return this.api._post(`${this.url}/prolonger`, data).pipe(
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
  demande(mission): Observable<any> {
    return this.api._post(`${this.url}/${mission}/demande`, mission).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(agent?, participant?, typeV?, typeM?, vehiculeUuid?, typeC?, chauffeur?, projet?, assignation?, etat?, tresorerie?): Observable<Mission[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      participant: participant,
      agent: agent,
      vehiculeUuid: vehiculeUuid,
      typeM: typeM,
      typeV: typeV,
      typeC: typeC,
      chauffeur: chauffeur,
      projet: projet,
      assignation: assignation,
      etat: etat,
      tresorerie: tresorerie
    }).pipe(
      retry(1), 
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListAassigner(agent?): Observable<Mission[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    let url = this.url;

    if (agent) {
      url += '/vehicule/assignation/' + agent;
    } else {
      url += '/vehicule/assignation/' + 'null';
    }

    return this.api._get(`${url}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Mission> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/show`, { uuid: uuid }).pipe(
      retry(1), 
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  delete(id: string): Observable<Mission> {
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
  validate(data): Observable<any> {
    return this.api._post(`${this.url}/validate`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  //  mis pour les validations des demande de mission
  validate_demande(data: any): Observable<any> {
    return this.api._post(`${this.url}/validate/demande`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  rapportValidate(data): Observable<any> {
    return this.api._post(`${this.url}/validate/rapport`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  rapportRejet(data): Observable<any> {
    return this.api._post(`${this.url}/rejet/rapport`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  demarre(data): Observable<any> {
    return this.api._post(`${this.url}/demarre`, data).pipe(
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
      NoInternetHelper.internet()
      return;
    }
    let url = 'printer/' + this.namespace + '/' + userKey;
    if (type === 'LISTE') {
      if (data && data !== undefined) {
        for (const k in data) {
          if (data.hasOwnProperty(k)) {
            if (k !== 'uuid') {
              url += '/' + data[k];
            }
          }
        }
      } else {
        url += '/MISSION/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if (type === 'SIMPLE' || type === 'DETAILS' || type === 'URGENCE' || type === 'AUTORISATION' || type === 'TRACABILITE' || type === 'RAPPORT') {
      url = (data) ? url + '/' + data + '/' + type : url;
    }

    window.open(`${this.urlBase}/${url}`, '_blank');
  }
  export(data: any, filter: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/mission/valide/' + data.dateD + '/' + data.dateF;
    window.open(`${this.urlBase}/${url}`);
  }
  getGenerer() {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = this.urlBase + '/import/mission/tenant'
    window.open(`${url}`);
  }
  import(data) {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'private/import/agency'
    return this.api._post(`${url}/tenant`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
}
