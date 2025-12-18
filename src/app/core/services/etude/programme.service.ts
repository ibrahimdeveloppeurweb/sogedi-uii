import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { environment } from '@env/environment';
import { Programme } from '@core/models/projet/programme';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class ProgrammeService {
  programme: Programme;
  public type: string = "";
  public edit: boolean = false;
  private urlBase = environment.publicUrl;
  private url = 'secure/projet/programme';
  private namespace = "programme";

  constructor(private api: ApiService) {
  }

  setProgramme(programme: Programme) {
    this.programme = programme;
  }

  getProgramme(): Programme {
    return this.programme;
  }

  add(data: Programme): Observable<any> {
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

  create(data: Programme): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Programme): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Programme[]> {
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

  show(uuid: string): Observable<Programme> {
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

  delete(id: string): Observable<Programme> {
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
        url += '/PROGRAMME/null/null/null/null/null/null/null/null/null/null/10/null'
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

    let url = 'export/etude/programme/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/PROGRAMME/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getProgrammeList() {
    return [
      {
        id: 1,
        numero: "PROG001",
        libelle: "Programme 1",
        dateD: "2020",
        dateF: "2025",
        duree: "5",
        status: "VALIDE",
        agent: {
          id: 1,
          nom: "Kouassi ghislain",
        },
        pnd: {
          id: 1,
          libelle: "PND 1",
        },
        projet: [
          {
            id: 1,
            numero: "PR001",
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
          {
            id: 2,
            numero: "PR002",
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
        ],
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum cupiditate magni obcaecati maxime, voluptates nostrum totam? Repellendus incidunt quam, magnam minima mollitia hic. Officiis, dicta vel maxime facere doloribus ipsam. Nobis porro maxime autem, quisquam eum perspiciatis ducimus consectetur optio a quibusdam, aliquam beatae suscipit at recusandae, architecto nostrum tempore adipisci! Repellendus omnis animi ex aliquid accusamus magnam dolore recusandae.",
        createdAt: "12/12/2022 12:12:45",
        updatedAt: "12/12/2022 12:12:45",
        create: "Kouassi ghislain",
        update: "Kouassi ghislain",
      },
      {
        id: 2,
        numero: "PROG002",
        libelle: "Programme 2",
        dateD: "2021",
        dateF: "2025",
        duree: "4",
        status: "EN ATTENTE",
        agent: {
          id: 1,
          nom: "Kouassi ghislain",
        },
        pnd: {
          id: 2,
          libelle: "PND 2",
        },
        projet: [
          {
            id: 1,
            numero: "PR001",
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
        ],
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum cupiditate magni obcaecati maxime, voluptates nostrum totam? Repellendus incidunt quam, magnam minima mollitia hic. Officiis, dicta vel maxime facere doloribus ipsam. Nobis porro maxime autem, quisquam eum perspiciatis ducimus consectetur optio a quibusdam, aliquam beatae suscipit at recusandae, architecto nostrum tempore adipisci! Repellendus omnis animi ex aliquid accusamus magnam dolore recusandae.",
        createdAt: "12/12/2022 09:23:56",
        updatedAt: "12/12/2022 09:23:56",
        create: "Kouassi ghislain",
        update: "Kouassi ghislain",
      },
    ]
  }
}
