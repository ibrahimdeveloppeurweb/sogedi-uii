import { Injectable } from '@angular/core';
import { Ressource } from '@core/models/ressource/ressoure';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class RessourceService {

  ressource: Ressource;
  public edit: boolean = false;
  public description: string = ''
  public methode: string = ''
  private urlBase = environment.publicUrl;
  public uuid : string
  public type: string = '';
  private url = 'secure/ressource/ressource';
  private namespace = "ressource";


  constructor(private api: ApiService) {
  }

  setRessource(ressource: Ressource) {
    this.ressource = ressource;
  }

  getRessource(): Ressource {
    return this.ressource;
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

  create(data): Observable<any> {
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

  index(sousFamille?: string, typeRessource?: any, statut?: string, count?: any, codeComptable? :any, menu?:any): Observable<Ressource[]> {

    return this.api._get(`${this.url}/${sousFamille}`, {
      typeRessource: typeRessource,
      statut: statut,
      count: count,
      codeComptable: codeComptable,
      menu: menu,
    }).pipe(
      map((response: any) => { return response }),
      catchError((error: any) => throwError(error))
    );
  }

  validate(uuid: string): Observable<any> {
    const data = {
      uuid: uuid
    }
    return this.api._post(`${this.url}/${uuid}/validate`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getValueDashSingle(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/extra/dashboard/ressource/${uuid}`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }


  getValueDashPrincipe(uuid?: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`secure/extra/dashboard/ressources/${uuid}`).pipe(
      map((response: any) => response.data),
      catchError((error: any) => throwError(error))
    )
  }

  show(uuid: string): Observable<Ressource> {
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

  delete(id: string): Observable<Ressource> {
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
        url += '/RESSOURCE/null/null/null/null/null/null/null/null/null/null/10/null'
        // url += '/RESSOURCE/null/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
    console.log("link",url)
  }
  getRessourceList(){
    return [
      {
        id: 1,
        uuid: "ressource002",
        prix: 1000000,
        taux: 10,
        duree: 20,
        prorata: 'OUI',
        periode: 'JOUR',
        nbComposant: 1,
        description: 'Une petite description',
        codeGestion: 'AZZZJDHJD',
        methode: 'DEGRESSIF',
        coeffMajoration: 3,
        immobilisation: 'CORPORELLE',
        tva: 18,
        type: 'BASE',
        etat: 'HORS_ACHAT',
        unite: 'KG',
        usure: 30,
        libelle: 'Une voiture de type 4x4',
        famille: 'Famille 1',
        stockAlert: 10,
        sousFamille: 'Sous famille 1',
        stockPhysique: 1000,
        compositeItem: [],
        comptableVente: '1011 - Capital souscrit, appelé',
        comptableExport: '1011 - Capital souscrit, appelé',
        comptableAchat: '1011 - Capital souscrit, appelé',
        comptableImport: '1011 - Capital souscrit, appelé',
        evalution: 'FIFO',
        serviceProduit: 'PRODUIT',
      },
      {
        id: 2,
        uuid: "ressource002",
        prix: 1000000,
        taux: 10,
        duree: 20,
        prorata: 'OUI',
        periode: 'JOUR',
        nbComposant: 1,
        description: 'Une petite description',
        codeGestion: 'AZZZJDHJD',
        methode: 'DEGRESSIF',
        coeffMajoration: 3,
        immobilisation: 'CORPORELLE',
        tva: 18,
        type: 'COMPOSITE',
        etat: 'ACHAT',
        unite: 'KG',
        usure: 30,
        libelle: 'Une voiture de type 4x4',
        famille: 'Famille 1',
        stockAlert: 10,
        sousFamille: 'Sous famille 1',
        stockPhysique: 1000,
        compositeItem: [
          {
            desigComposite: 'DEGRESSIF',
            montant: 100000,
            uniteComposite: 'KG',
            etatAchatComposite: 'HORS_ACHAT',
          },
          {
            desigComposite: 'DEGRESSIF',
            montant: 100000,
            uniteComposite: 'KG',
            etatAchatComposite: 'ACHAT',
          },
          {
            desigComposite: 'DEGRESSIF',
            montant: 100000,
            uniteComposite: 'KG',
            etatAchatComposite: 'HORS_ACHAT',
          },
        ],
        comptableVente: '1011 - Capital souscrit, appelé',
        comptableExport: '1011 - Capital souscrit, appelé',
        comptableAchat: '1011 - Capital souscrit, appelé',
        comptableImport: '1011 - Capital souscrit, appelé',
        evalution: 'FIFO',
        serviceProduit: 'PRODUIT',
      },
      {
        id: 3,
        uuid: "ressource002",
        prix: 1000000,
        taux: 10,
        duree: 20,
        prorata: 'OUI',
        periode: 'JOUR',
        nbComposant: 1,
        description: 'Une petite description',
        codeGestion: 'AZZZJDHJD',
        methode: 'DEGRESSIF',
        coeffMajoration: 3,
        immobilisation: 'CORPORELLE',
        tva: 18,
        type: 'BASE',
        etat: 'HORS_ACHAT',
        unite: 'KG',
        usure: 30,
        libelle: 'Une voiture de type 4x4',
        famille: 'Famille 1',
        stockAlert: 10,
        sousFamille: 'Sous famille 1',
        stockPhysique: 1000,
        compositeItem: [],
        comptableVente: '1011 - Capital souscrit, appelé',
        comptableExport: '1011 - Capital souscrit, appelé',
        comptableAchat: '1011 - Capital souscrit, appelé',
        comptableImport: '1011 - Capital souscrit, appelé',
        evalution: 'FIFO',
        serviceProduit: 'SERVICE',
      },
      {
        id: 2,
        uuid: "ressource002",
        prix: 1000000,
        taux: 10,
        duree: 20,
        prorata: 'OUI',
        periode: 'JOUR',
        nbComposant: 1,
        description: 'Une petite description',
        codeGestion: 'AZZZJDHJD',
        methode: 'DEGRESSIF',
        coeffMajoration: 3,
        immobilisation: 'CORPORELLE',
        tva: 18,
        type: 'COMPOSITE',
        etat: 'ACHAT',
        unite: 'KG',
        usure: 30,
        libelle: 'Une voiture de type 4x4',
        famille: 'Famille 1',
        stockAlert: 10,
        sousFamille: 'Sous famille 1',
        stockPhysique: 1000,
        compositeItem: [
          {
            desigComposite: 'DEGRESSIF',
            montant: 100000,
            uniteComposite: 'KG',
            etatAchatComposite: 'HORS_ACHAT',
          },
          {
            desigComposite: 'DEGRESSIF',
            montant: 100000,
            uniteComposite: 'KG',
            etatAchatComposite: 'ACHAT',
          },
          {
            desigComposite: 'DEGRESSIF',
            montant: 100000,
            uniteComposite: 'KG',
            etatAchatComposite: 'HORS_ACHAT',
          },
        ],
        comptableVente: '1011 - Capital souscrit, appelé',
        comptableExport: '1011 - Capital souscrit, appelé',
        comptableAchat: '1011 - Capital souscrit, appelé',
        comptableImport: '1011 - Capital souscrit, appelé',
        evalution: 'FIFO',
        serviceProduit: 'SERVICE',
      },
    ]
  }
}
