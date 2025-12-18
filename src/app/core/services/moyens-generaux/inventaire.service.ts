import { Injectable } from '@angular/core';
import { environment } from '@env/environment';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Absence } from '@core/models/rh/absence';
import { Inventaire } from '@core/models/moyens-generaux/inventaire';

@Injectable({
  providedIn: 'root'
})
export class InventaireService {

  inventaire: Inventaire;
  public edit: boolean = false;
  public planifie: boolean = true;
  private urlBase = environment.publicUrl;
  public type: string = '';
  private url = 'secure/moyens/generaux/inventaire';
  private namespace = "inventaire";

  constructor(private api: ApiService) {
  }

  setInventaire(inventaire: Inventaire) {
    this.inventaire = inventaire;
  }

  getInventaire(): Inventaire {
    return this.inventaire;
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

  index(): Observable<Inventaire[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getListCollaborateur(agent?:string): Observable<Inventaire[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/collaborateur`, {
      agent: agent
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Inventaire> {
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

  getDelete(id: string): Observable<Absence> {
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

  getPrinter(type: string,  userKey: string, data: any): void {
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
        url += '/CONGES/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  getExport( userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/rh/nventaire/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/CONGE/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  import(data){
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }
    var url = 'private/import/agency'
    return this.api._post(`${url}/tenant`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }
  
  // ========== NOUVELLES MÉTHODES POUR LA MISE À JOUR DES STOCKS ==========
  
  /**
   * Confirme un inventaire et met à jour automatiquement les stocks
   * @param inventaireData Données de l'inventaire avec les stocks
   * @returns Observable avec le résultat
   */
  finaliserInventaire(uuid: string): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    // Envoyer les données complètes au backend qui se chargera de :
    // 1. Enregistrer l'inventaire
    // 2. Mettre à jour les stocks automatiquement
    return this.api._post(`${this.url}/${uuid}/finaliser`, uuid).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
    
  }

  /**
   * Met à jour la quantité d'un stock spécifique
   * @param entrepotId ID de l'entrepôt
   * @param ressourceUuid UUID de la ressource
   * @param nouvelleQuantite Nouvelle quantité
   * @param motif Motif de la modification
   * @returns Observable avec le résultat
   */
  updateStockQuantite(entrepotId: string, ressourceUuid: string, nouvelleQuantite: number, motif: string = 'INVENTAIRE'): Observable<any> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next();
        obs.complete();
      });
    }

    const updateData = {
      quantite: nouvelleQuantite,
      motif: motif,
      updatedAt: new Date().toISOString(),
      lastInventoryDate: new Date().toISOString()
    };
    
    return this.api._put(`secure/moyens/generaux/stock/${entrepotId}/${ressourceUuid}/update-quantite`, updateData).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  
  
}