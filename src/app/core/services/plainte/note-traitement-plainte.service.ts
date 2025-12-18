import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoteTraitementPlainte } from '@core/models/plainte/note-traitement-plainte';

@Injectable({
  providedIn: 'root'
})
export class NoteTraitementPlainteService {

  noteTraitementPlainte: NoteTraitementPlainte;
  file: any
  public uuid:any = ''
  public type: string
  public espace: string
  private namespace = "NotePlainte";
  private url = "secure/plainte/note";
  public edit: boolean = false;

  constructor(private api: ApiService) { }

  setPlainte(noteTraitementPlainte: NoteTraitementPlainte) {
    this.noteTraitementPlainte = noteTraitementPlainte;
  }

  getPlainte(): NoteTraitementPlainte {
    return this.noteTraitementPlainte;
  }

  add(data: any): Observable<any> {
    if (data.uuid) {
      return this.update(data);
    } else {
      return this.create(data);
    }
  }

  create(data: any): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: FormData): Observable<any> {
    const uuid = JSON.parse(data.get("data").toString()).uuid;
    return this.api._patch(`${this.url}/${uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }



  index(plainteUuid=null): Observable<any[]> {
    return this.api._get(`${this.url}/`, {
      plainteUuid: plainteUuid
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListMessage(plainte: string, plaignant: string = ''): Observable<any[]> {
    return this.api._get(`${this.url}/message`, { plainte: plainte, plaignant: plaignant }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<any> {
    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }




}
