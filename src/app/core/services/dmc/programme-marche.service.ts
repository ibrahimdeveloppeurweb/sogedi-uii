import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ProgrammeMarche } from '@core/models/dmc/programme-marche';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class ProgrammeMarcheService {
  progamme: ProgrammeMarche;
  public type: string = "";
  private url: string = "";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  setProgrammeMarche(progamme: ProgrammeMarche) {
    this.progamme = progamme;
  }

  getProgrammeMarche(): ProgrammeMarche {
    return this.progamme;
  }

  add(data: ProgrammeMarche): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    if (data.uuid) {
      return this.update(data);
    } else {
      return this.create(data);
    }
  }

  create(data: ProgrammeMarche): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: ProgrammeMarche): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<ProgrammeMarche[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<ProgrammeMarche> {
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

  delete(id: string): Observable<ProgrammeMarche> {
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
  getListProgrammeMarche(){
    return [
      {
        id: 1,
        numero: "PR001",
        annee: '2022',
        libelle: 'PLAN DE PASSATION ',
        etat: 'EN COURS',
        pnd: 'PND002'  
      },{
        id: 2,
        numero: "PR002",
        annee: '2021',
        libelle: 'PLAN DE PASSATION',
        etat: 'VALIDER',
        pnd: 'PND002'  
      },{
        id: 3,
        numero: "PR003",
        annee: '2020',
        libelle: 'PLAN DE PASSATION ANNEE 2020',
        etat: 'VALIDER',
        pnd: 'PND002' 
      }
    ]
  }
}

