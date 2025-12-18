import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map, retry} from 'rxjs/operators';

import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';
import { Dqe } from '@core/models/projet/dqe';

@Injectable({
  providedIn: 'root'
})
export class PlanningExecutionService {
  dqe: Dqe;
  private url = 'secure/projet/planning';
  private namespace = "";
  public edit: boolean = false;
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setDqe(dqe: Dqe) {
    this.dqe = dqe;
  }

  getDqe(): Dqe {
    return this.dqe;
  }

  add(data: any): Observable<any> {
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

  create(data: any): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  save(data: any): Observable<any> {
    return this.api._post(`${this.url}/save`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: any): Observable<any> {
    const uuid = JSON.parse(data.get('data').toString()).uuid;
    return this.api._post(`${this.url}/${uuid}/edit`, data).pipe(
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
  soumettre(data): Observable<any> {
    return this.api._post(`${this.url}/soumettre`, data).pipe(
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

  index(lotUuid?, projetUuid?): Observable<Dqe[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    let url = this.url
    if (lotUuid) {
      url += '/' + lotUuid
    } else {
      url += '/' + projetUuid
    }

    return this.api._get(`${url}`).pipe(
      retry(1),
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Dqe> {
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
        url += '/PROJET/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  getLitDqe(): any[]{
    return [
      {
        id: 1,
        uuid: "PR001ffdrtqbvhç_n",
        numero: "PR001",
        libelle: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
        indicateur: 98,
        evolutionP: 67,
        evolutionF: 10,
        coutEstimatif: 76800000000,
        dateD: "12/12/2022",
        dateF: "12/12/2025",
        typeProgramme: "Programme bailleur",
        structure: "STRUCTURE",
        groupe: "GROUPE",
        direction: "DIRECTION",
        departement: "DEPARTEMENT",
        cmodQ: "OUI",
        itineraireD: "DALOA",
        itineraireF: "ABIDJAN",
        pays: "Côte d'ivoire",
        status: "TERMINE",
        createdAt: "10/10/2022 12:12:09",
        updatedAt: "10/10/2022 12:12:09",
        create: "admin",
        update: "admin",
        avenant: {
          id: 1,
          montant: 10000564
        },
        pnd: {
          id: 1,
          type: "ETUDE",
          numero: "PND001",
          libelle: "Plan national de developpement 1",
          anneeB: "2022",
          budget: 450000000000,
          proramme: "Programe 1",
          priorite: "URGENTE",
          anneeD: "2020",
          anneeF: "2025",
          duree: "5",
          createdAt: "12/12/2022 12:12:12",
          updatedAt: "",
          create: "Kouassi ghislain",
          update: "",
          dqe: {
            id: 1,
            numero: "PR001",
            libelle: "Dqe 1",
            priorite: "URGENTE",
            budget: 76800000000,
            dateDebut: "12/12/2022",
            dateFin: "12/12/2022",
            status: "terminer",
            createdAt: "10/10/2022",
            updatedAt: "10/10/2022",
            create: "admin",
            update: "admin",
          },
          optionPnd: [
            { id: 1, numero: "Dqe 1", programme: "Programme 1", lineaire: 1, budget: 123780000, financement: "ESPECE", priorite: "URGENTE", date: "12/12/2022 12:12:02" },
            { id: 2, numero: "Dqe 2", programme: "Programme 2", lineaire: 2, budget: 123780000, financement: "CHEQUE", priorite: "MOINS URGENTE", date: "12/12/2022 12:12:02" },
            { id: 3, numero: "Dqe 3", programme: "Programme 3", lineaire: 3, budget: 123780000, financement: "ESPECE", priorite: "NORMALE", date: "12/12/2022 12:12:02" },
          ],
        },
        bailleur: {
          id: 1,
          nom: "KOUASSI GHIISLAIN"
        },
        programme: {
          id: 1,
          numero: "PROG001",
          libelle: "Programme 1",
          anDebut: "2020",
          anFin: "2025",
          duree: "5",
          status: "VALIDE",
        },
        maitreOuvrage: {
          id: 1,
          nom: "KOUASSI GHIISLAIN"
        },
        maitreOuvrageD: {
          id: 1,
          nom: "SOGEDI"
        },
        convention: {
          id: 1,
          uuid: "CVN001",
          numero: "CVN001",
          date: "12/12/2022",
          cadence: 86,
          periodicite: "TRIMESTRIELLE",
          typeFaturation: "GLOBAL",
          modeFaturation: "ETAT D'AVANCEMENT",
          ministere: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          pointFocal: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          autorite: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          typeStructure: "ETAT",
          objet: "Convention de maîtrise d'ouvrage déléguée entre le ministère  des  infrastructure economiques et la SOGEDI relative au dqe d'amenagement en 2X2 de  la route Abobo - Anyama",
          totalEmprunts: 4600000000,
          totalDons: 4600000000,
          tva: 18,
          montantTVA: 4600000000,
          montantTTC: 4600000000,
          montant: 4600000000,
          cautionnement: "NEANT",
          imputation: 4600000000,
          createdAt: "12/12/2022 12:12:45",
          updatedAt: "12/12/2022 12:12:45",
          create: "Kouassi ghislain",
          update: "Kouassi ghislain",
        },
        sousDqe: [],
        membres: [
          { id: 1, agent: {id: 1, nom: "Kouassi ghislain"}, contact: "0788990099", fonction: "Informaticien", entite: "MISSION DE CONTROLE", type: "INTERNE", groupement: "NON", groupEntite: ["SICOGI", "COLAS", "SOGEDI", "SOGEASATOM"]},
          { id: 2, agent: {id: 2, nom: "Konanmark"}, contact: "0788990099", fonction: "DRH", entite: "ENTREPRISE DES TRAVAUX", type: "EXTERNE", groupement: "OUI", groupEntite: ["SICOGI", "COLAS", "SOGEDI", "SOGEASATOM"]},
        ],
        appelOffre: [
          {
            id: 1,
            numero: "AO0001",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "AOO (Appel d'Offres National Ouvert)",
            status: "TERMINE",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          },
          {
            id: 2,
            numero: "AO0002",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "AOI (Appel d'Offres International Ouvert)",
            status: "EN COURS",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          },
          {
            id: 3,
            numero: "AO0003",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "PSL (Procédure Simplifiée à compétition Limitée",
            status: "ANNULE",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          }
        ]
      },
      {
        id: 2,
        uuid: "PR001ffdrtqbvhç_n",
        numero: "PR001",
        libelle: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
        indicateur: 98,
        evolutionP: 65,
        evolutionF: 22,
        coutEstimatif: 76800000000,
        dateD: "12/12/2022",
        dateF: "12/12/2025",
        typeProgramme: "Programme bailleur",
        structure: "STRUCTURE",
        groupe: "GROUPE",
        direction: "DIRECTION",
        departement: "DEPARTEMENT",
        cmodQ: "OUI",
        itineraireD: "DALOA",
        itineraireF: "ABIDJAN",
        pays: "Côte d'ivoire",
        status: "TRAVAUX AUX ARRET",
        createdAt: "10/10/2022 12:12:09",
        updatedAt: "10/10/2022 12:12:09",
        create: "admin",
        update: "admin",
        avenant: {
          id: 1,
          montant: 10000564
        },
        pnd: {
          id: 1,
          type: "ETUDE",
          numero: "PND001",
          libelle: "Plan national de developpement 1",
          anneeB: "2022",
          budget: 450000000000,
          proramme: "Programe 1",
          priorite: "URGENTE",
          anneeD: "2020",
          anneeF: "2025",
          duree: "5",
          createdAt: "12/12/2022 12:12:12",
          updatedAt: "",
          create: "Kouassi ghislain",
          update: "",
          dqe: {
            id: 1,
            numero: "PR001",
            libelle: "Dqe 1",
            priorite: "URGENTE",
            budget: 76800000000,
            dateDebut: "12/12/2022",
            dateFin: "12/12/2022",
            status: "terminer",
            createdAt: "10/10/2022",
            updatedAt: "10/10/2022",
            create: "admin",
            update: "admin",
          },
          optionPnd: [
            { id: 1, numero: "Dqe 1", programme: "Programme 1", lineaire: 1, budget: 123780000, financement: "ESPECE", priorite: "URGENTE", date: "12/12/2022 12:12:02" },
            { id: 2, numero: "Dqe 2", programme: "Programme 2", lineaire: 2, budget: 123780000, financement: "CHEQUE", priorite: "MOINS URGENTE", date: "12/12/2022 12:12:02" },
            { id: 3, numero: "Dqe 3", programme: "Programme 3", lineaire: 3, budget: 123780000, financement: "ESPECE", priorite: "NORMALE", date: "12/12/2022 12:12:02" },
          ],
        },
        bailleur: {
          id: 1,
          nom: "KOUASSI GHIISLAIN"
        },
        programme: {
          id: 1,
          numero: "PROG001",
          libelle: "Programme 1",
          anDebut: "2020",
          anFin: "2025",
          duree: "5",
          status: "VALIDE",
        },
        maitreOuvrage: {
          id: 1,
          nom: "KOUASSI GHIISLAIN"
        },
        maitreOuvrageD: {
          id: 1,
          nom: "SOGEDI"
        },
        convention: {
          id: 1,
          uuid: "CVN001",
          numero: "CVN001",
          date: "12/12/2022",
          cadence: 86,
          periodicite: "TRIMESTRIELLE",
          typeFaturation: "GLOBAL",
          modeFaturation: "ETAT D'AVANCEMENT",
          ministere: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          pointFocal: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          autorite: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          typeStructure: "ETAT",
          objet: "Convention de maîtrise d'ouvrage déléguée entre le ministère  des  infrastructure economiques et la SOGEDI relative au dqe d'amenagement en 2X2 de  la route Abobo - Anyama",
          totalEmprunts: 4600000000,
          totalDons: 4600000000,
          tva: 18,
          montantTVA: 4600000000,
          montantTTC: 4600000000,
          montant: 4600000000,
          cautionnement: "NEANT",
          imputation: 4600000000,
          createdAt: "12/12/2022 12:12:45",
          updatedAt: "12/12/2022 12:12:45",
          create: "Kouassi ghislain",
          update: "Kouassi ghislain",
        },
        sousDqe: [],
        membres: [
          { id: 1, agent: {id: 1, nom: "Kouassi ghislain"}, contact: "0788990099", fonction: "Informaticien", entite: "MISSION DE CONTROLE", type: "INTERNE", groupement: "NON", groupEntite: ["SICOGI", "COLAS", "SOGEDI", "SOGEASATOM"]},
          { id: 2, agent: {id: 2, nom: "Konanmark"}, contact: "0788990099", fonction: "DRH", entite: "ENTREPRISE DES TRAVAUX", type: "EXTERNE", groupement: "OUI", groupEntite: ["SICOGI", "COLAS", "SOGEDI", "SOGEASATOM"]},
        ],
        appelOffre: [
          {
            id: 1,
            numero: "AO0002.1",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "AOO (Appel d'Offres National Ouvert)",
            status: "TERMINE",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          },
          {
            id: 2,
            numero: "AO0002.1",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "AOI (Appel d'Offres International Ouvert)",
            status: "EN COURS",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          },
          {
            id: 3,
            numero: "AO0002.2",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "PSL (Procédure Simplifiée à compétition Limitée",
            status: "ANNULE",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          }
        ]
      },
      {
        id: 3,
        uuid: "PR001ffdrtqbvhç_n",
        numero: "PR003",
        libelle: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
        indicateur: 98,
        evolutionP: 77,
        evolutionF: 39,
        coutEstimatif: 76800000000,
        dateD: "12/12/2022",
        dateF: "12/12/2025",
        typeProgramme: "Programme bailleur",
        structure: "STRUCTURE",
        groupe: "GROUPE",
        direction: "DIRECTION",
        departement: "DEPARTEMENT",
        cmodQ: "OUI",
        itineraireD: "DALOA",
        itineraireF: "ABIDJAN",
        pays: "Côte d'ivoire",
        status: "REALISATION EN COURS",
        createdAt: "10/10/2022 12:12:09",
        updatedAt: "10/10/2022 12:12:09",
        create: "admin",
        update: "admin",
        avenant: {
          id: 1,
          montant: 10000564
        },
        pnd: {
          id: 1,
          type: "ETUDE",
          numero: "PND001",
          libelle: "Plan national de developpement 1",
          anneeB: "2022",
          budget: 450000000000,
          proramme: "Programe 1",
          priorite: "URGENTE",
          anneeD: "2020",
          anneeF: "2025",
          duree: "5",
          createdAt: "12/12/2022 12:12:12",
          updatedAt: "",
          create: "Kouassi ghislain",
          update: "",
          dqe: {
            id: 1,
            numero: "PR001",
            libelle: "Dqe 1",
            priorite: "URGENTE",
            budget: 76800000000,
            dateDebut: "12/12/2022",
            dateFin: "12/12/2022",
            status: "terminer",
            createdAt: "10/10/2022",
            updatedAt: "10/10/2022",
            create: "admin",
            update: "admin",
          },
          optionPnd: [
            { id: 1, numero: "Dqe 1", programme: "Programme 1", lineaire: 1, budget: 123780000, financement: "ESPECE", priorite: "URGENTE", date: "12/12/2022 12:12:02" },
            { id: 2, numero: "Dqe 2", programme: "Programme 2", lineaire: 2, budget: 123780000, financement: "CHEQUE", priorite: "MOINS URGENTE", date: "12/12/2022 12:12:02" },
            { id: 3, numero: "Dqe 3", programme: "Programme 3", lineaire: 3, budget: 123780000, financement: "ESPECE", priorite: "NORMALE", date: "12/12/2022 12:12:02" },
          ],
        },
        bailleur: {
          id: 1,
          nom: "KOUASSI GHIISLAIN"
        },
        programme: {
          id: 1,
          numero: "PROG001",
          libelle: "Programme 1",
          anDebut: "2020",
          anFin: "2025",
          duree: "5",
          status: "VALIDE",
        },
        maitreOuvrage: {
          id: 1,
          nom: "KOUASSI GHIISLAIN"
        },
        maitreOuvrageD: {
          id: 1,
          nom: "SOGEDI"
        },
        convention: {
          id: 1,
          uuid: "CVN001",
          numero: "CVN001",
          date: "12/12/2022",
          cadence: 86,
          periodicite: "TRIMESTRIELLE",
          typeFaturation: "GLOBAL",
          modeFaturation: "ETAT D'AVANCEMENT",
          ministere: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          pointFocal: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          autorite: "MINISTERE DES INFRASTRUCTURES ECONOMIQUES",
          typeStructure: "ETAT",
          objet: "Convention de maîtrise d'ouvrage déléguée entre le ministère  des  infrastructure economiques et la SOGEDI relative au dqe d'amenagement en 2X2 de  la route Abobo - Anyama",
          totalEmprunts: 4600000000,
          totalDons: 4600000000,
          tva: 18,
          montantTVA: 4600000000,
          montantTTC: 4600000000,
          montant: 4600000000,
          cautionnement: "NEANT",
          imputation: 4600000000,
          createdAt: "12/12/2022 12:12:45",
          updatedAt: "12/12/2022 12:12:45",
          create: "Kouassi ghislain",
          update: "Kouassi ghislain",
        },
        sousDqe: [],
        membres: [
          { id: 1, agent: {id: 1, nom: "Kouassi ghislain"}, contact: "0788990099", fonction: "Informaticien", entite: "MISSION DE CONTROLE", type: "INTERNE", groupement: "NON", groupEntite: ["SICOGI", "COLAS", "SOGEDI", "SOGEASATOM"]},
          { id: 2, agent: {id: 2, nom: "Konanmark"}, contact: "0788990099", fonction: "DRH", entite: "ENTREPRISE DES TRAVAUX", type: "EXTERNE", groupement: "OUI", groupEntite: ["SICOGI", "COLAS", "SOGEDI", "SOGEASATOM"]},
        ],
        appelOffre: [
          {
            id: 1,
            numero: "AO0002.1",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "AOO (Appel d'Offres National Ouvert)",
            status: "TERMINE",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          },
          {
            id: 2,
            numero: "AO0002.1",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "AOI (Appel d'Offres International Ouvert)",
            status: "EN COURS",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          },
          {
            id: 3,
            numero: "AO0002.1",
            titre: "Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression Le Lorem Ipsum est simplement du faux texte employé dans la composition et la mise en page avant impression",
            part: "Le Lorem Ipsum est simplement",
            mode: "PSL (Procédure Simplifiée à compétition Limitée",
            status: "ANNULE",
            dateDebut: "12/10/2022",
            dateFin: "12/12/2022"
          }
        ]
      },
    ]
  }
}
