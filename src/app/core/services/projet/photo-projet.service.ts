import { Injectable } from "@angular/core";
import { environment } from "@env/environment";
import { Observable , throwError} from "rxjs";
import { catchError, map, retry } from "rxjs/operators";
import { PhotoProjet } from "@core/models/projet/photo-projet";
import { ApiService } from "../extra/api.service";
import { NoInternetHelper } from "src/app/global-component";


@Injectable({
  providedIn: 'root'
})
export class PhotoProjetService {
  photo: PhotoProjet;
  private namespace = "projet";
  private url = "secure/projet/photos";
  public edit: boolean = false;
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setPhotoProjet(photo: PhotoProjet) {
    this.photo = photo;
  }

  getPhotoProjet(): PhotoProjet {
    return this.photo;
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

  index(projet: string): Observable<PhotoProjet[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }
    let url = this.url;

    if(projet) {
      url += '/' + projet;
    } else {
      url += '/' + 'null';
    }

    return this.api._get(`${url}/`).pipe(
      retry(1),
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<PhotoProjet> {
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

  delete(id: string): Observable<PhotoProjet> {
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

}

