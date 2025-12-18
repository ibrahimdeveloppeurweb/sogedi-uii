import { Injectable } from "@angular/core";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";
import { Observable, throwError } from "rxjs";
import { catchError, map } from "rxjs/operators";

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private url = 'secure/dashboard/dashboard';

  constructor(private api: ApiService) {
  }

  parc(data: any): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    return this.api._post(`${this.url}/parc`, data).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    );
  }
}
