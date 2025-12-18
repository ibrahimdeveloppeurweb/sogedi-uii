import { Injectable } from "@angular/core";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class DashboardDmcService {

  private url = 'secure/extra/dashboard/dmc';

  constructor(private api: ApiService) {
  }

  getData(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
          obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    )
  }
}
