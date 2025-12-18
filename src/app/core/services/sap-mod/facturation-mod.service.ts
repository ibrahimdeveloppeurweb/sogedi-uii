import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import {catchError, map} from 'rxjs/operators';

import { environment } from '@env/environment';
import { ApiService } from '../extra/api.service';
import { FacturationMod } from '@core/models/sap-mod/facturation-mod';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class FacturationModService {
  facturation: FacturationMod;
  public type: string = "";
  private urlBase = environment.publicUrl;
  private url = 'secure/sapmod/facturation';
  public edit: boolean = false;
  private namespace: string = "facturation";

  constructor(private api: ApiService) {
  }

  setFacturation(facturation: FacturationMod) {
    this.facturation = facturation;
  }

  getFacturation(): FacturationMod {
    return this.facturation;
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

  index(convention=null, attachement=null): Observable<FacturationMod[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      convention: convention,
      attachement: attachement
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  getSend(data): Observable<any> {
    return this.api._post(`${this.url}/send`, data).pipe(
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
  
  rejeter(data): Observable<any> {
    return this.api._post(`${this.url}/rejeter`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<FacturationMod> {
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

  delete(id: string): Observable<FacturationMod> {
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
        url += '/FACTURATTION/null/null/null/null/null/null/null/null/null/null/10/null'
      }
    }
    if(type === 'SHOW') {
      url = (data) ? url +'/' + data : url;
    }
    window.open(`${this.urlBase}/${url}`, '_blank');
  }

  export( userKey: string, data: any): void {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return;
    }

    let url = 'export/rh/planning/' + userKey;
    if(data && data !== undefined) {
      for (const k in data) {
        if (data.hasOwnProperty(k)) {
          if(k !== 'uuid') {
            url += '/' + data[k];
          }
        }
      }
    } else {
      url += '/FACTURATION/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getFacturaList(){
    return [
      {
        uuid: "facazerty001",
        id: 1,
        numero: "FACT001",
        type: "ACCOMPTE",
        libelle: "Facturation test 1",
        montant: 45000000,
        payer: 5000000,
        restant: 40000000,
        valid: "VALIDÉ",
        etat: "IMPAYÉ",
        status: "ATTENTE",
        pourcentage: 45,
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        convention: {
          id: 1,
          libelle: "Conention test 1",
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
          dqe: {
            id: 2,
            numero: "DQE002",
            libelle: "DQE002",
            montant: 657650000000,
            createdAt: "12/12/2021 12:12:00",
            updatedAt: "12/12/2021 12:12:00",
            create: "Kouassi ghilain",
            update: "Kouassi ghilain",
            convention: {
              id: 1,
              numero: "CVN001",
              libelle: "Conventio MOD 2",
              projet: {
                id: 1,
                numero: "2022-0-3-0020/02-22",
                libelle: "Projet 2",
              },
            },
            groupOne: [
              {
                id: 1,
                titre: "PREPARATION ET PASSATION DE MARCHE",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 2,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 3,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ],
              },
            ],
          }
        },
        bailleur: {
          id: 1,
          nom: "FER"
        },
      },
      {
        uuid: "facazerty002",
        id: 2,
        type: "ATTACHEMENT",
        numero: "FACT002",
        libelle: "Facturation test 2",
        montant: 2000000,
        payer: 5000000,
        restant: 40000000,
        pourcentage: 40,
        valid: "ATTENTE",
        etat: "PAYÉ",
        status: "TRANSMIS",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        convention: {
          id: 1,
          libelle: "Conention test 2",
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
          dqe: {
            id: 2,
            numero: "DQE002",
            libelle: "DQE002",
            montant: 657650000000,
            createdAt: "12/12/2021 12:12:00",
            updatedAt: "12/12/2021 12:12:00",
            create: "Kouassi ghilain",
            update: "Kouassi ghilain",
            convention: {
              id: 1,
              numero: "CVN001",
              libelle: "Conventio MOD 2",
              projet: {
                id: 1,
                numero: "2022-0-3-0020/02-22",
                libelle: "Projet 2",
              },
            },
            groupOne: [
              {
                id: 1,
                titre: "PREPARATION ET PASSATION DE MARCHE",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 2,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 3,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ],
              },
            ],
          }
        },
        bailleur: {
          id: 1,
          nom: "CSP-C2D/MEER"
        },
      },
      {
        uuid: "facazerty003",
        id: 3,
        type: "ATTACHEMENT",
        numero: "FACT003",
        libelle: "Facturation test 3",
        montant: 45000000,
        payer: 5000000,
        restant: 40000000,
        pourcentage: 45,
        valid: "REJETÉ",
        etat: "ATTENTE",
        status: "TRANSMIS",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        convention: {
          id: 1,
          libelle: "Conention test 3",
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
          dqe: {
            id: 2,
            numero: "DQE002",
            libelle: "DQE002",
            montant: 657650000000,
            createdAt: "12/12/2021 12:12:00",
            updatedAt: "12/12/2021 12:12:00",
            create: "Kouassi ghilain",
            update: "Kouassi ghilain",
            convention: {
              id: 1,
              numero: "CVN001",
              libelle: "Conventio MOD 2",
              projet: {
                id: 1,
                numero: "2022-0-3-0020/02-22",
                libelle: "Projet 2",
              },
            },
            groupOne: [
              {
                id: 1,
                titre: "PREPARATION ET PASSATION DE MARCHE",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 2,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 3,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ],
              },
            ],
          }
        },
        bailleur: {
          id: 1,
          nom: "PTUA"
        },
      },
      {
        uuid: "facazerty002",
        id: 4,
        type: "ACCOMPTE",
        numero: "FACT002",
        libelle: "Facturation test 4",
        montant: 2000000,
        payer: 5000000,
        restant: 40000000,
        pourcentage: 40,
        valid: "REJETÉ",
        etat: "PAYÉ",
        status: "TRANSMIS",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        convention: {
          id: 1,
          libelle: "Conention test 4",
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
          dqe: {
            id: 2,
            numero: "DQE002",
            libelle: "DQE002",
            montant: 657650000000,
            createdAt: "12/12/2021 12:12:00",
            updatedAt: "12/12/2021 12:12:00",
            create: "Kouassi ghilain",
            update: "Kouassi ghilain",
            convention: {
              id: 1,
              numero: "CVN001",
              libelle: "Conventio MOD 2",
              projet: {
                id: 1,
                numero: "2022-0-3-0020/02-22",
                libelle: "Projet 2",
              },
            },
            groupOne: [
              {
                id: 1,
                titre: "PREPARATION ET PASSATION DE MARCHE",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 2,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 3,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ],
              },
            ],
          }
        },
        bailleur: {
          id: 1,
          nom: "MEER"
        },
      },
      {
        uuid: "facazerty005",
        id: 5,
        type: "ACCOMPTE",
        numero: "FACT003",
        libelle: "Facturation test 5",
        montant: 45000000,
        payer: 5000000,
        restant: 40000000,
        pourcentage: 45,
        valid: "VALIDÉ",
        etat: "ATTENTE",
        status: "ATTENTE",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        convention: {
          id: 1,
          libelle: "Conention test 5",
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
          dqe: {
            id: 2,
            numero: "DQE002",
            libelle: "DQE002",
            montant: 657650000000,
            createdAt: "12/12/2021 12:12:00",
            updatedAt: "12/12/2021 12:12:00",
            create: "Kouassi ghilain",
            update: "Kouassi ghilain",
            convention: {
              id: 1,
              numero: "CVN001",
              libelle: "Conventio MOD 2",
              projet: {
                id: 1,
                numero: "2022-0-3-0020/02-22",
                libelle: "Projet 2",
              },
            },
            groupOne: [
              {
                id: 1,
                titre: "PREPARATION ET PASSATION DE MARCHE",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE A',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 2,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ]
              },
              {
                id: 3,
                titre: "PROGICIELS",
                montant: 5695000000,
                groupOneOption: [
                  {
                    id: 1,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 2,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  },
                  {
                    id: 3,
                    designation: "Coordonnateur du projet",
                    qte: 5,
                    prix: 5695000000,
                    unite: 'Année',
                    categorie: 'CATEGORIE C',
                    total: 569588000000,
                  }
                ],
              },
            ],
          }
        },
        bailleur: {
          id: 1,
          nom: "PPCA"
        },
      },
    ]
  }
}
