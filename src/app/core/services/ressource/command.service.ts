import { Injectable } from '@angular/core';
import { Command } from '@core/models/ressource/command';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CommandService {

  command: Command;
  public type: string = "";
  private url: string = "";
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  setCommand(command: Command) {
    this.command = command;
  }

  getCommand(): Command {
    return this.command;
  }

  add(data: Command): Observable<any> {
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

  create(data: Command): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Command): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Command[]> {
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

  show(uuid: string): Observable<Command> {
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

  delete(id: string): Observable<Command> {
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
  getCommandList(){
    return [
      {
        uuid: "CMD009",
        id: 1,
        code: "commad009",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        fournisseur: "Protic",
        etat: 1,
        date: new Date,
        montant: 10000,
        projet: 'Construction',
      },
      {
        uuid: "CMD008",
        id: 1,
        code: "commad008",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        fournisseur: "Protic",
        etat: 2,
        date: new Date,
        montant: 10000,
        projet: 'Construction'
      },
      {
        uuid: "CMD008",
        id: 1,
        code: "commad008",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Diarra seydou",
        update: "Diarra seydou",
        fournisseur: "Protic",
        etat: 1,
        date: new Date,
        montant: 10000,
        projet: 'Construction'
      }
    ]
  }
}
