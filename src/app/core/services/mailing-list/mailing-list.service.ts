import { Injectable } from '@angular/core';
import { MailingList } from '@core/models/setting/mailing-list';
import { ApiService } from '../extra/api.service';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';


@Injectable({
  providedIn: 'root'
})
export class MailingListService {

  mailingList: MailingList;

  private url = "secure/setting/mailinglist";
  public edit: boolean = false;

  constructor(private api: ApiService) { }

  setmailingList(mailingList: MailingList) {
    this.mailingList = mailingList;
  }

  getmailingList(): MailingList {
    return this.mailingList;
  }

  index(departement: string): Observable<any[]> {
    return this.api._get(`${this.url}/`, { departement: departement }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<any> {
    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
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

  update(data): Observable<any> {
    return this.api._patch(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  addAgent(data: any): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/agent`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  removeAgent(data: any): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/remove`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  delete(data: any): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/delete`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

}
