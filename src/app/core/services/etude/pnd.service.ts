import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { Pnd } from '@core/models/projet/pnd';
import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class PndService {
  pnd: Pnd;
  public type: string = "";
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = 'secure/projet/pnd';
  private namespace = "pnd";

  constructor(private api: ApiService) {
  }

  setPnd( pnd: Pnd) {
    this.pnd = pnd;
  }

  getPnd(): Pnd {
    return this.pnd;
  }

  add(data: Pnd): Observable<any> {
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

  create(data: Pnd): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Pnd): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Pnd[]> {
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

  show(uuid: string): Observable<Pnd> {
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

  delete(id: string): Observable<Pnd> {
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
        url += '/PND/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export( userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }
    let url = 'export/etude/pnd/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/PND/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getPndList() {
    return [
      {
        id: 1,
        type: "ETUDE",
        numero: "PND001",
        libelle: "Plan national de developpement 1",
        anBudgetaire: "2022",
        budget: 450000000000,
        proramme: "Programe 1",
        priorite: "URGENTE",
        anDebut: "2020",
        anFin: "2025",
        duree: "5",
        createdAt: "12/12/2022 12:12:12",
        updatedAt: "",
        create: "Kouassi ghislain",
        update: "",
        projet: {
          id: 1,
          numero: "PR001",
          libelle: "Projet 1",
          priorite: "URGENTE",
          budget: 76800000000,
          dateDebut: "12/12/2022",
          dateFin: "12/12/2022",
          status: "terminer",
          createdAt: "10/10/2022",
          updatedAt: "10/10/2022",
          create: "admin",
          update: "admin",
        },
        optionPnd: [
          { id: 1, numero: "Projet 1", programme: "Programme 1", lineaire: 1, budget: 123780000, financement: "ESPECE", priorite: "URGENTE", date: "12/12/2022 12:12:02" },
          { id: 2, numero: "Projet 2", programme: "Programme 2", lineaire: 2, budget: 123780000, financement: "CHEQUE", priorite: "MOINS URGENTE", date: "12/12/2022 12:12:02" },
          { id: 3, numero: "Projet 3", programme: "Programme 3", lineaire: 3, budget: 123780000, financement: "ESPECE", priorite: "NORMALE", date: "12/12/2022 12:12:02" },
        ],
      },
      {
        id: 2,
        numero: "PND002",
        type: "EXECUTION",
        libelle: "Plan national de developpement 2",
        anBudgetaire: "2020",
        budget: 41000000000,
        proramme: "Programe 2",
        priorite: "MOINS URGENTE",
        anDebut: "2020",
        anFin: "2025",
        duree: "5",
        createdAt: "12/12/2022 07:09:09",
        updatedAt: "",
        create: "Kouassi ghislain",
        update: "",
        projet: {
          id: 2,
          numero: "PR001",
          libelle: "Projet 2",
          priorite: "URGENTE",
          budget: 76800000000,
          dateDebut: "12/12/2022",
          dateFin: "12/12/2022",
          status: "terminer",
          createdAt: "10/10/2022",
          updatedAt: "10/10/2022",
          create: "admin",
          update: "admin",
        },
        optionPnd: [
          { id: 1, numero: "Projet 1", programme: "Programme 1", lineaire: 1, budget: 123780000, financement: "ESPECE", priorite: "URGENTE", date: "12/12/2022 12:12:02" },
          { id: 2, numero: "Projet 2", programme: "Programme 2", lineaire: 2, budget: 123780000, financement: "CHEQUE", priorite: "MOINS URGENTE", date: "12/12/2022 12:12:02" },
          { id: 3, numero: "Projet 3", programme: "Programme 3", lineaire: 3, budget: 123780000, financement: "ESPECE", priorite: "NORMALE", date: "12/12/2022 12:12:02" },
        ],
      },
      {
        id: 3,
        numero: "PND003",
        type: "ETUDE",
        libelle: "Plan national de developpement 3",
        anBudgetaire: "2021",
        budget: 2560000000,
        proramme: "Programe 56",
        priorite: "NORMALE",
        anDebut: "2020",
        anFin: "2025",
        duree: "5",
        createdAt: "12/12/2022 12:12:09",
        updatedAt: "",
        create: "Kouassi ghislain",
        update: "",
        projet: {
          id: 3,
          numero: "PR003",
          libelle: "Projet 1",
          priorite: "URGENTE",
          budget: 76800000000,
          dateDebut: "12/12/2022",
          dateFin: "12/12/2022",
          status: "terminer",
          createdAt: "10/10/2022",
          updatedAt: "10/10/2022",
          create: "admin",
          update: "admin",
        },
        optionPnd: [
          { id: 1, numero: "Projet 1", programme: "Programme 1", lineaire: 1, budget: 123780000, financement: "ESPECE", priorite: "URGENTE", date: "12/12/2022 12:12:02" },
          { id: 2, numero: "Projet 2", programme: "Programme 2", lineaire: 2, budget: 123780000, financement: "CHEQUE", priorite: "MOINS URGENTE", date: "12/12/2022 12:12:02" },
          { id: 3, numero: "Projet 3", programme: "Programme 3", lineaire: 3, budget: 123780000, financement: "ESPECE", priorite: "NORMALE", date: "12/12/2022 12:12:02" },
        ],
      },
    ]
  }
}
