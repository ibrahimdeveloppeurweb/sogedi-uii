import { Injectable } from '@angular/core';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class OccupationService {

  occupation: any;
  file: any
  public edit: boolean = false;
  public uuid: string = '';
  private urlBase = environment.publicUrl;
  private url = 'secure/indemnisation/occupation';
  private exportUrl = '';
  private namespace = "occupation";

  constructor(private api: ApiService) { }

  setany(occupation: any){
    this.occupation = occupation;
  }

  getany(): any {
    return this.occupation;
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

  rejete(data): Observable<any> {
    return this.api._post(`${this.url}/rejete`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(bien?: string, pap?: string): Observable<any[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}`, {
      bien: bien,
      pap: pap
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<any> {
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

  getanyList(){
    return [
      {
        uuid: "",
        id: 1,
        code: "BIEN-28-092022-3700",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        indemnisation: 'Indemnisation 1',
        libelle: "Batiment etage R+6",
        ilot: 2230,
        lot: 230,
        categories: "Categorie 1",
        sousCategories: "SousCategorie 1",
        superficie: 300,
        superficieInter: 100,
        tauxIntersec: 40,
        ville: "Abidjan",
        commune: "Abobo",
        quartier: "Anador",
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.'
      }, 
      {
        uuid: "",
        id: 2,
        code: "BIEN-03-102022-3700",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        indemnisation: 'Indemnisation 2',
        libelle: "Duplex 6 pièces",
        ilot: 2330,
        lot: 384,
        categories: "Categorie 2",
        sousCategories: "SousCategorie 2",
        superficie: 250,
        superficieInter: 120,
        tauxIntersec: 60,
        ville: "Abidjan",
        commune: "Yopougon",
        quartier: "Siporex",
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.'
      }, 
      {
        uuid: "",
        id: 2,
        code: "BIEN-03-102022-7883",
        createdAt: "19/04/2022 12:12:00",
        updatedAt: "19/04/2022 12:12:00",
        create: "Test test",
        update: "Test test",
        indemnisation: 'Indemnisation 3',
        libelle: "Villa basse 6 pièces",
        ilot: 2330,
        lot: 384,
        categories: "Categorie 3",
        sousCategories: "SousCategorie 3",
        superficie: 458,
        superficieInter: 289,
        tauxIntersec: 20,
        ville: "Abidjan",
        commune: "Adjamé",
        quartier: "forum",
        description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.'
      }
    ]
  }
}
