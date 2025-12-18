import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';
import { ApiService } from '../extra/api.service';
import { Previsionnel } from '@core/models/sap-mod/previsionnel';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class PrevisionnelService {
  public type: string = "";
  private url: string = "secure/sapmod/prevision";
  previsionnel: Previsionnel;
  public edit: boolean = false;

  constructor(private api: ApiService) {
  }

  setPrevisionnel(previsionnel: Previsionnel) {
    this.previsionnel = previsionnel;
  }

  getPrevisionnel(): Previsionnel {
    return this.previsionnel;
  }

  add(data: Previsionnel): Observable<any> {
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

  create(data: Previsionnel): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Previsionnel): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  index(): Observable<Previsionnel[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Previsionnel> {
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

  delete(id: string): Observable<Previsionnel> {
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
  getPrevisionnelList(){
    return [
      {
        uuid: "facazerty001",
        id: 1,
        type: "GENERAL",
        numero: "PL0012",
        observation: "",
        typeTrimestre: "",
        tauxJanvier: 34,
        tauxFevrier: 34.67,
        tauxMars: 34,
        tauxAvril: 65,
        tauxMai: null,
        tauxJuin: 87,
        tauxJuillet: 87.50,
        tauxAout: null,
        tauxSeptembre: 34,
        tauxOctobre: null,
        tauxNovembre: 34,
        tauxDecembre: 34,
        create: "Kouassi ghialain",
        update: "Kouassi ghialain",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        projet: {
          id: 1,
          libelle: "Projet de test 1",
          dtz: "DTZ Centre-Ouest",
          convention:  {
            id: 1,
            uuid: "CVN001",
            numero: "CVN001",
            date: "12/12/2022",
            cadence: 86,
            etat: "CMOD Approuvé",
            periodicite: "TRIMESTRIELLE",
            typeFaturation: "GLOBAL",
            modeFaturation: "ETAT D'AVANCEMENT",
            ministere: "MINISTERE DDES INFRASTRUCTURES ECONOMIQUES",
            pointFocal: "MINISTERE DDES INFRASTRUCTURES ECONOMIQUES",
            autorite: "MINISTERE DDES INFRASTRUCTURES ECONOMIQUES",
            typeStructure: "ETAT",
            objet: "Convention de maîtrise d'ouvrage déléguée entre le ministère  des  infrastructure economiques et la SOGEDI relative au projet d'amenagement en 2X2 de  la route Abobo - Anyama",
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
            maitreOeuvre: {
              id: 1,
              nom: "Kouassi ghislain"
            },
            marche: {
              id: 1,
              numero: "2022-0-3-0020/02-22"
            },
            projet: {
              id: 1,
              numero: "2022-0-3-0020/02-22",
              libelle: "Projet 1",
            },
            appelOffre: {
              id: 1,
              numero: "2022-0-3-1120/02-22",
              dateOuverture: "12/12/2022",
              dateJugement: "12/12/2022",
            },
            financement: {
              id: 1,
              numero: "2022-0-3-7820/02-22",
            },
            titulaire: {
              id: 1,
              nom: "SOGEDI",
              batiment: "Immeuble SOGEDI",
              quartier: "Platau",
              commune: "COCODY",
              ville: "Abidjan",
              nrc: "CI-ABJ-2001-B-272 682",
              formeJuridique: "Societe d'Etat",
              compteComptable: "030 92 30 E",
              compteBancaire: "CI092 01001 010100000160 89",
              banque: "BNI",
            },
            optionEngagement: [
              {
                id: 1,
                libelle: "Ordonnancement prévu sur CP Année Courante + 1",
                engagementDons: 6700000,
                engagementTresor: 6700000,
                engagementEmprunt: 6700000,
              },
              {
                id: 1,
                libelle: "Ordonnancement prévu sur CP Année Courante + 2",
                engagementDons: 6700000,
                engagementTresor: 6700000,
                engagementEmprunt: 6700000,
              },
              {
                id: 1,
                libelle: "Ordonnancement prévu sur CP Année Courante + 3",
                engagementDons: 6700000,
                engagementTresor: 6700000,
                engagementEmprunt: 6700000,
              },
            ],
            optionSourceFinancement: [
              {
                id: 1,
                bailleur: {id: 1, nom: "TRESOR"},
                emprunts: 6700000,
                dons: 6700000,
                tva: 18,
                montantTva: 45000,
                montantEtat: 45000,
                financeurTva: "ETAT",
              },
              {
                id: 1,
                bailleur: {id: 1, nom: "TRESOR"},
                emprunts: 6700000,
                dons: 6700000,
                tva: 18,
                montantTva: 56000,
                montantEtat: 56000,
                financeurTva: "BAILLEUR",
              },
              {
                id: 1,
                bailleur: {id: 1, nom: "TRESOR"},
                emprunts: 6700000,
                dons: 6700000,
                tva: 18,
                montantTva: 45000,
                montantEtat: 45000,
                financeurTva: "ETAT",
              },
            ],
          },
        },
        planning: {
          uuid: "facazerty001",
          id: 1,
          type: "GENERAL",
          numero: "PL0012",
          fin: "Décembre 2022",
          debut: "Janvier 2020",
          create: "Kouassi ghialain",
          update: "Kouassi ghialain",
          createdAt: "12/12/2021 12:12:00",
          updatedAt: "12/12/2021 12:12:00",
        },
      },
      {
        uuid: "facazerty001",
        id: 1,
        type: "PPP",
        numero: "PL0012",
        observation: "",
        typeTrimestre: "",
        tauxJanvier: null,
        tauxFevrier: 34.67,
        tauxMars: 34,
        tauxAvril: 65,
        tauxMai: 66,
        tauxJuin: 87,
        tauxJuillet: 87.50,
        tauxAout: null,
        tauxSeptembre: 34,
        tauxOctobre: null,
        tauxNovembre: 34,
        tauxDecembre: 34,
        create: "Kouassi ghialain",
        update: "Kouassi ghialain",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        projet: {
          id: 1,
          libelle: "Projet de test 2",
          dtz: "DTZ Nord-Est",
          convention:  {
            id: 1,
            uuid: "CVN001",
            numero: "CVN001",
            date: "12/12/2022",
            cadence: 86,
            etat: "CMOD Non-approuvé",
            periodicite: "TRIMESTRIELLE",
            typeFaturation: "GLOBAL",
            modeFaturation: "ETAT D'AVANCEMENT",
            ministere: "MINISTERE DDES INFRASTRUCTURES ECONOMIQUES",
            pointFocal: "MINISTERE DDES INFRASTRUCTURES ECONOMIQUES",
            autorite: "MINISTERE DDES INFRASTRUCTURES ECONOMIQUES",
            typeStructure: "ETAT",
            objet: "Convention de maîtrise d'ouvrage déléguée entre le ministère  des  infrastructure economiques et la SOGEDI relative au projet d'amenagement en 2X2 de  la route Abobo - Anyama",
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
            maitreOeuvre: {
              id: 1,
              nom: "Kouassi ghislain"
            },
            marche: {
              id: 1,
              numero: "2022-0-3-0020/02-22"
            },
            projet: {
              id: 1,
              numero: "2022-0-3-0020/02-22",
              libelle: "Projet 1",
            },
            appelOffre: {
              id: 1,
              numero: "2022-0-3-1120/02-22",
              dateOuverture: "12/12/2022",
              dateJugement: "12/12/2022",
            },
            financement: {
              id: 1,
              numero: "2022-0-3-7820/02-22",
            },
            titulaire: {
              id: 1,
              nom: "SOGEDI",
              batiment: "Immeuble SOGEDI",
              quartier: "Platau",
              commune: "COCODY",
              ville: "Abidjan",
              nrc: "CI-ABJ-2001-B-272 682",
              formeJuridique: "Societe d'Etat",
              compteComptable: "030 92 30 E",
              compteBancaire: "CI092 01001 010100000160 89",
              banque: "BNI",
            },
            optionEngagement: [
              {
                id: 1,
                libelle: "Ordonnancement prévu sur CP Année Courante + 1",
                engagementDons: 6700000,
                engagementTresor: 6700000,
                engagementEmprunt: 6700000,
              },
              {
                id: 1,
                libelle: "Ordonnancement prévu sur CP Année Courante + 2",
                engagementDons: 6700000,
                engagementTresor: 6700000,
                engagementEmprunt: 6700000,
              },
              {
                id: 1,
                libelle: "Ordonnancement prévu sur CP Année Courante + 3",
                engagementDons: 6700000,
                engagementTresor: 6700000,
                engagementEmprunt: 6700000,
              },
            ],
            optionSourceFinancement: [
              {
                id: 1,
                bailleur: {id: 1, nom: "TRESOR"},
                emprunts: 6700000,
                dons: 6700000,
                tva: 18,
                montantTva: 45000,
                montantEtat: 45000,
                financeurTva: "ETAT",
              },
              {
                id: 1,
                bailleur: {id: 1, nom: "TRESOR"},
                emprunts: 6700000,
                dons: 6700000,
                tva: 18,
                montantTva: 56000,
                montantEtat: 56000,
                financeurTva: "BAILLEUR",
              },
              {
                id: 1,
                bailleur: {id: 1, nom: "TRESOR"},
                emprunts: 6700000,
                dons: 6700000,
                tva: 18,
                montantTva: 45000,
                montantEtat: 45000,
                financeurTva: "ETAT",
              },
            ],
          },
        },
        planning: {
          uuid: "facazerty001",
          id: 1,
          type: "PPP",
          numero: "PL0012",
          fin: "Décembre 2022",
          debut: "Janvier 2021",
          create: "Kouassi ghialain",
          update: "Kouassi ghialain",
          createdAt: "12/12/2021 12:12:00",
          updatedAt: "12/12/2021 12:12:00",
        },
      },
    ]
  }
}
