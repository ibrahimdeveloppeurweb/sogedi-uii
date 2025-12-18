import { Injectable } from '@angular/core';
import {Observable, throwError} from 'rxjs';
import { environment } from '@env/environment';
import {catchError, map} from 'rxjs/operators';
import { Attachement } from '@core/models/sap-mod/attachement';
import { ApiService } from '../extra/api.service';
import { NoInternetHelper } from 'src/app/global-component';

@Injectable({
  providedIn: 'root'
})
export class AttachementService {
  attachement:Attachement;
  public type: string = "";
  private url = 'secure/sapmod/attachement';
  public edit: boolean = false;
  private namespace: string = "Sapmod";
  private urlBase = environment.publicUrl;

  constructor(private api: ApiService) {
  }

  setAttachement(attachement:Attachement) {
    this.attachement = attachement;
  }

  getAttachement(): Attachement {
    return this.attachement;
  }

  add(data: Attachement): Observable<any> {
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

  create(data: Attachement): Observable<any> {
    return this.api._post(`${this.url}/new`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  update(data: Attachement): Observable<any> {
    return this.api._post(`${this.url}/${data.uuid}/edit`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  send(data): Observable<any> {
    return this.api._post(`${this.url}/send`, data).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  validate(data): Observable<any> {
    return this.api._post(`${this.url}/valide`, data).pipe(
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
  
  index(convention: string): Observable<Attachement[]> {
    if (!navigator.onLine) {
      NoInternetHelper.internet()
      return Observable.create(obs => {
        obs.next(),
        obs.complete()
      });
    }

    return this.api._get(`${this.url}/`, {
      convention:convention
    }).pipe(
      map((response: any) => response),
      catchError((error: any) => throwError(error))
    );
  }

  show(uuid: string): Observable<Attachement> {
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

  delete(id: string): Observable<Attachement> {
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
        url += '/ATTACHEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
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
      url += '/ATTACHEMENT/null/null/null/null/null/null/null/null/null/null/10/null'
    }
    window.open(`${this.urlBase}/${url}`);
  }

  getAttachements() {
    return [
      {
        uuid: "attachazerty00-001",
        id: 1,
        numero: "ATT001",
        date: "12/12/2022",
        etat: "FACTURÉ",
        status: "VALIDÉ",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        options: [
          {
            id: 1,
            uuid: "",
            mois: "Janvier",
            annee: "2020",
            montant: 45600000,
            quantite: 12,
            semestre: "Premier sémèstre",
            trimestre: 'Premier trimèstre'
          },
          {
            id: 2,
            uuid: "",
            mois: "Février",
            annee: "2020",
            montant: 100000000,
            quantite: 43,
            semestre: "Deuxième sémèstre",
            trimestre: 'Premier trimèstre'
          },
          {
            id: 3,
            uuid: "",
            mois: "Octobre",
            annee: "2020",
            montant: 1230000,
            quantite: 89,
            semestre: "Premier sémèstre",
            trimestre: 'Deuxième trimèstre'
          }
        ],
        dqe: {
          id: 1,
          numero: "DQE001",
          libelle: "DQE001",
          montant: 569588000000,
          createdAt: "12/12/2021 12:12:00",
          updatedAt: "12/12/2021 12:12:00",
          create: "Kouassi ghilain",
          update: "Kouassi ghilain",
          convention: {
            id: 1,
            numero: "CVN001",
            libelle: "Conventio MOD 1",
            periodicite: "MENSUELLE",
            projet: {
              id: 1,
              numero: "2022-0-3-0020/02-22",
              libelle: "Projet 1",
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
                  prix: 56000,
                  unite: 'Année',
                  total: 10000000,
                },
                {
                  id: 2,
                  designation: "Ingenieur ouvrage d'art routier",
                  qte: 8,
                  prix: 7000000,
                  unite: 'Homme, mois',
                  total: 121212000,
                },
                {
                  id: 3,
                  designation: "Expert en passation de marché",
                  qte: 5,
                  prix: 1200000,
                  unite: 'Mois',
                  total: 900000,
                }
              ],
              groupTwoo: [
                {
                  id: 1,
                  titre: "Titre 1",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre test 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 2000000000,
                          unite: 'Hommes, mois',
                          total: 2000900,
                        },
                        {
                          id: 2,
                          designation: "Assistance a l'expert",
                          qte: 5,
                          prix: 7889000,
                          unite: 'Hommes, mois',
                          total: 100000889,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Hommes, mois',
                          total: 2000900,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
                {
                  id: 2,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
              ],
            },
            {
              id: 1,
              titre: "PROGICIELS",
              montant: 5695000000,
              groupOneOption: [
                {
                  id: 1,
                  designation: "Formation et accompagnement",
                  qte: 5,
                  prix: 70000000,
                  unite: 'Forfait',
                  total: 569588000000,
                },
                {
                  id: 2,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 70000000,
                  unite: 'Forfait',
                  total: 569588000000,
                },
                {
                  id: 3,
                  designation: "Formation et accompagnement",
                  qte: 5,
                  prix: 70000000,
                  unite: 'Forfait',
                  total: 569588000000,
                }
              ],
              groupTwoo: [
                {
                  id: 1,
                  titre: "PGI: Progiciel des gestion integré",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Acquisition PGI",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Formation et accompagnement",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
                {
                  id: 2,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
              ],
            },
          ],
        },
      },
      {
        uuid: "attachazerty00-002",
        id: 2,
        numero: "ATT002",
        etat: "NON",
        status: "ATTENTE",
        createdAt: "12/12/2021 12:12:00",
        updatedAt: "12/12/2021 12:12:00",
        create: "Kouassi ghilain",
        update: "Kouassi ghilain",
        options: [
          {
            id: 1,
            uuid: "",
            mois: "Janvier",
            annee: "2020",
            montant: 45600000,
            quantite: 12,
            semestre: "Premier sémèstre",
            trimestre: 'Premier trimèstre'
          },
          {
            id: 2,
            uuid: "",
            mois: "Mars",
            annee: "2020",
            montant: 100000000,
            quantite: 43,
            semestre: "Deuxième sémèstre",
            trimestre: 'Premier trimèstre'
          },
          {
            id: 3,
            uuid: "",
            mois: "Mai",
            annee: "2020",
            montant: 1230000,
            quantite: 89,
            semestre: "Premier sémèstre",
            trimestre: 'Deuxième trimèstre'
          }
        ],
        dqe: {
          id: 1,
          numero: "DQE001",
          libelle: "DQE001",
          montant: 657650000000,
          createdAt: "12/12/2021 12:12:00",
          updatedAt: "12/12/2021 12:12:00",
          create: "Kouassi ghilain",
          update: "Kouassi ghilain",
          convention: {
            id: 1,
            numero: "CVN001",
            libelle: "Conventio MOD 2",
            periodicite: "TRIMESTRIELLE",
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
                  total: 569588000000,
                },
                {
                  id: 2,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 5695000000,
                  unite: 'Année',
                  total: 569588000000,
                },
                {
                  id: 3,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 5695000000,
                  unite: 'Année',
                  total: 569588000000,
                }
              ],
              groupTwoo: [
                {
                  id: 1,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
                {
                  id: 2,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
              ],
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
                  total: 569588000000,
                },
                {
                  id: 2,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 5695000000,
                  unite: 'Année',
                  total: 569588000000,
                },
                {
                  id: 3,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 5695000000,
                  unite: 'Année',
                  total: 569588000000,
                }
              ],
              groupTwoo: [
                {
                  id: 1,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
                {
                  id: 2,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
              ],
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
                  total: 569588000000,
                },
                {
                  id: 2,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 5695000000,
                  unite: 'Année',
                  total: 569588000000,
                },
                {
                  id: 3,
                  designation: "Coordonnateur du projet",
                  qte: 5,
                  prix: 5695000000,
                  unite: 'Année',
                  total: 569588000000,
                }
              ],
              groupTwoo: [
                {
                  id: 1,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
                {
                  id: 2,
                  titre: "Titre 2",
                  sousTitre: "Sous titre 1",
                  unSousTitre: "OUI",
                  montant: 5695000000,
                  groupTwooOption: [
                    {
                      id: 1,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 2,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    },
                    {
                      id: 3,
                      designation: "Coordonnateur du projet",
                      qte: 5,
                      prix: 5695000000,
                      unite: 'Année',
                      total: 569588000000,
                    }
                  ],
                  groupThree: [
                    {
                      id: 1,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    },
                    {
                      id: 2,
                      titre: "Titre 2",
                      montant: 5695000000,
                      unSousTitre: "OUI",
                      groupThreeOption: [
                        {
                          id: 1,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 2,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        },
                        {
                          id: 3,
                          designation: "Coordonnateur du projet",
                          qte: 5,
                          prix: 5695000000,
                          unite: 'Année',
                          total: 569588000000,
                        }
                      ],
                    }
                  ]
                },
              ],
            },
          ],
        }
      },
    ]
  }
}
