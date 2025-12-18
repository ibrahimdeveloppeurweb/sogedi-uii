import { Injectable } from '@angular/core';
import { Compensation } from '@core/models/indemnisation/compensation';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CompensationService {

  compensation: Compensation;
  file: any
  public edit: boolean = false;
  public uuid: string
  private urlBase = environment.publicUrl;
  private url = 'secure/indemnisation/compensation';
  private exportUrl = '';
  private namespace = "compensation";

  constructor(private api: ApiService) { }

  setCompensation(compensation: Compensation){
    this.compensation = compensation;
  }

  getCompensation(): Compensation {
    return this.compensation;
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

  create(data: FormData): Observable<any> {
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

  soumettre(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre/validation`, data).pipe(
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

  validateCompensationAll(data): Observable<any> {
    return this.api._post(`${this.url}/validate/all`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validateAll(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre/validations`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  paiement(data,uuid): Observable<any> {
    return this.api._post(`${this.url}/${uuid}/payment`, data).pipe(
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

  rejeteAll(data): Observable<any> {
    return this.api._post(`${this.url}/rejete/all`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(indemnisation: string, bien?: string, beneficiare?: string): Observable<Compensation[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`, {
      indemnisation: indemnisation,
      bien: bien,
      beneficiare: beneficiare
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Compensation> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/${uuid}/show`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  delete(id: string): Observable<any> {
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

  getCompensationList(){
    return [
      {
        uuid: "",
        id: 1,
        code: "COMPS-28-092022-2819",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        valorisation: "Valoriation 1",
        libelle: "Compensation 1",
        montant: 23739300,
        date: "09 Octobre 2021",
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.'
      },
      {
        uuid: "",
        id: 2,
        code: "COMPS-28-092022-2198",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        valorisation: "Valoriation 2",
        libelle: "Compensation 2",
        montant: 73739202,
        date: "10 Mai 2021",
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.'
      },
      {
        uuid: "",
        id: 3,
        code: "COMPS-28-092022-3344",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        valorisation: "Valoriation 3",
        libelle: "Compensation 3",
        montant: 37483932,
        date: "10 Février 2021",
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.'
      }
    ]
  }
}
