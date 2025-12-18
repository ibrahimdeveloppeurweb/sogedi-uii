import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { Recouvrement } from '@core/models/sap-mod/recouvrement';
import { NoInternetHelper } from 'src/app/global-component';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class RecouvrementService {
  recouvrement: Recouvrement;
  public type: string = "";
  private urlBase = environment.publicUrl;
  private url = 'secure/sapmod/paiement';
  public edit: boolean = false;
  private namespace: string = "paiement/mod";

  constructor(private api: ApiService) {
  }

  setRecouvrement(recouvrement: Recouvrement) {
    this.recouvrement = recouvrement;
  }

  getRecouvrement(): Recouvrement {
    return this.recouvrement;
  }

  add(data: Recouvrement): Observable<any> {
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

  create(data: Recouvrement): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Recouvrement): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(facture): Observable<Recouvrement[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      facture: facture
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Recouvrement> {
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

  delete(id: string): Observable<Recouvrement> {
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

  getRecouvrements() {
    return [
      {
        uuid: "recou_erty001",
        id: 1,
        etat: "PAYÉ",
        numero: "PA0001",
        date: "12/12/2021",
        paye: 56000000,
        impaye: 564000,
        create: "Kouassi ghialain",
        update: "Kouassi ghialain",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        facture: {
          uuid: "facazerty001",
          id: 1,
          numero: "FACT001",
          libelle: "Facturation test 1",
          montant: 45000000,
          payer: 5000000,
          restant: 40000000,
          valid: "VALIDE",
          etat: "IMPAYER",
          status: "ATTENTE",
          pourcentage: 45,
          createdAt: "12/12/2021 12:12:00",
          updatedAt: "12/12/2021 12:12:00",
          create: "Kouassi ghilain",
          update: "Kouassi ghilain",
        }
      },
      {
        uuid: "recou_erty002",
        id: 1,
        etat: "PAYÉ",
        numero: "PA0002",
        date: "12/12/2021",
        paye: 56000000,
        impaye: 564000,
        create: "Kouassi ghialain",
        update: "Kouassi ghialain",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        facture: {
          uuid: "facazerty001",
          id: 1,
          numero: "FACT001",
          libelle: "Facturation test 1",
          montant: 45000000,
          payer: 5000000,
          restant: 40000000,
          valid: "VALIDE",
          etat: "IMPAYER",
          status: "ATTENTE",
          pourcentage: 45,
          createdAt: "12/12/2021 12:12:00",
          updatedAt: "12/12/2021 12:12:00",
          create: "Kouassi ghilain",
          update: "Kouassi ghilain",
        }
      },
    ]
  };

  getChat() {
    return [
      {
        id: 1,
        sender: {
          nom: "Kouassi ghislain",
          photo: "assets/images/avatars/people-1.jpg",
          poste: "Chef de projet",
        },
        date: "12/02/2022",
        heure: "09:12:44",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia quae assumenda neque error vero ipsa molestias adipisci, sunt illo eius animi ipsum a cum ut ad in eum quisquam ipsam? Temporibus harum placeat eos fugiat debitis id voluptates magni perferendis natus, ipsum perspiciatis at est obcaecati sed explicabo? Nesciunt, autem eligendi molestias debitis ea quidem aliquam magni placeat soluta tempore!",
        file: [
          {id: 1, src: "assets/images/avatars/stock-1.jpg"},
          {id: 1, src: "assets/images/avatars/stock-1.jpg"},
          {id: 1, src: "assets/images/avatars/stock-1.jpg"},
        ]
      },
      {
        id: 2,
        sender: {
          nom: "Maman kader",
          photo: "assets/images/avatars/people-2.jpg",
          poste: "Chef de projet",
        },
        date: "11/12/2022",
        heure: "10:12:44",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia quae assumenda neque error vero ipsa molestias adipisci, sunt illo eius animi ipsum a cum ut ad in eum quisquam ipsam? Temporibus harum placeat eos fugiat debitis id voluptates magni perferendis natus, ipsum perspiciatis at est obcaecati sed explicabo? Nesciunt, autem eligendi molestias debitis ea quidem aliquam magni placeat soluta tempore!",
        file: [
          {id: 1, src: "assets/images/avatars/people-2.jpg"},
          {id: 1, src: "assets/images/avatars/people-1.jpg"},
          {id: 1, src: "assets/images/avatars/people-3.jpg"},
        ]
      },
      {
        id: 3,
        sender: {
          nom: "Diarra seydou",
          photo: "assets/images/avatars/people-3.jpg",
          poste: "Chef de departement",
        },
        date: "01/02/2022",
        heure: "11:00:44",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Mollitia quae assumenda neque error vero ipsa molestias adipisci, sunt illo eius animi ipsum a cum ut ad in eum quisquam ipsam? Temporibus harum placeat eos fugiat debitis id voluptates magni perferendis natus, ipsum perspiciatis at est obcaecati sed explicabo? Nesciunt, autem eligendi molestias debitis ea quidem aliquam magni placeat soluta tempore!",
        file: [
          {id: 1, src: "assets/images/avatars/people-3.jpg"},
          {id: 1, src: "assets/images/avatars/people-2.jpg"},
          {id: 1, src: "assets/images/avatars/people-1.jpg"},
        ]
      },
    ]
  }
}
