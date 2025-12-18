import { Color } from 'ng2-charts';
import { Component, OnInit } from '@angular/core';
import { FilterService } from '@appRoot/service/filter.service';
import { ProjetService } from '@appRoot/service/projet/projet.service';
import { FormField } from '@appRoot/theme/shared/components/search/search.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  filter: any;
  filterData: any;
  dtz = [];
  unites = [];
  regions = [];
  bailleurs = [];
  departements = [];
  searchProgrammes = [];
  type: string = 'PROJET';
  typeRow = [
    { label: 'PROJET', value: 'PROJET' },
  ];
  countRow = [
    { key: "0", value: "Tout" },
    { key: "1", value: "1" },
    { key: "5", value: "5" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];
  inputs: FormField<string>[] = [
    new FormField<string>({
      controlType: "textbox",
      key: 'text',
      type: 'text',
      label: 'Nom du projet',
      groups: ['PROJET'],
      column: 3,
      top: true
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'numero',
      type: 'text',
      label: 'Numéro du projet',
      groups: ['PROJET'],
      column: 3,
      top: true
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "region",
      label: "Region",
      top: true,
      multiple: true,
      options: this.regions,
      groups: ["PROJET"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "departement",
      label: "Département",
      multiple: true,
      options: this.departements,
      groups: ["PROJET"],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "dtz",
      label: "Direction territoriale",
      top: false,
      multiple: true,
      options: this.dtz,
      groups: ["PROJET"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "unite",
      label: "Unité de cordination",
      top: false,
      options: this.unites,
      groups: ["PROJET"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "programme",
      label: "Programme",
      top: false,
      options: this.searchProgrammes,
      groups: ["PROJET"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "bailleur",
      label: "Bailleur",
      top: false,
      options: this.bailleurs,
      groups: ["PROJET"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'nature',
      label: 'Nature',
      options: [
        { key: "REHABILITATION_TERRE", value: "RÉHABILITATION ROUTE EN TERRE" },
        { key: "REHABILITATION_REVERTU", value: "RÉHABILITATION ROUTE REVÊTUE" },
        { key: "SOCIO_CULTURELLE", value: "INFRASTRUCTURE SOCIO-CULTURELLE" },
        { key: "PER", value: "PER" },
        { key: "REPROFILAGE_LEGER", value: "TRAVAUX DE REPROFILAGE LEGER" },
        { key: "REPROFILAGE_LOURD", value: "TRAVAUX DE REPROFILAGE LOURD" },
        { key: "ART", value: "TRAVAUX D'OUVRAGE D'ART" },
        { key: "NEUF", value: "TRAVAUX NEUF" },
        { key: "BITUMAGE", value: "TRAVAUX DE BITUMAGE" },
        { key: "NEUF_VOIRIE", value: "TRAVAUX NEUFS + OUVRAGE D'ART" },
        { key: "RENFORCEMENT", value: "TRAVAUX NEUFS DE RENFORCEMENT" },
        { key: "RENFORCEMENT_VOIRIE", value: "RENFORCEMENT + VOIRIE" },
        { key: "VOIRIE", value: "VOIRIE" },
        { key: "AMENAGEMENT", value: "AMENAGEMENT PAYSAGÉ" }
      ],
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'etat',
      label: 'Etat',
      options: [
        { key: "ATTENTE", value: "ATTENTE" },
        { key: "EN COURS", value: "EN COURS" },
        { key: "TERMINE", value: "ACHEVÉ" },
        { key: "SUSPENDU", value: "SUSPENDU" },
      ],
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateCreation',
      type: 'date',
      label: 'Date de création',
      groups: ['ALL'],
      top: false,
      column: 3
    }),

    new FormField<string>({
      controlType: "textbox",
      key: 'dateD',
      type: 'date',
      label: 'Date de début',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateF',
      type: 'date',
      label: 'Date de fin',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'user',
      type: 'text',
      label: 'Créé par',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'count',
      label: 'Nombre',
      options: this.countRow,
      groups: ['ALL'],
      top: false,
      column: 3
    }),
  ];

  resultats: any[];
  directions: any[];
  coordinations: any[];
  datas = [
    {label: "GRAND ABIDJAN", ref: "DTZ"},
    {label: "SUD", ref: "DTZ"},
    {label: "CENTRE", ref: "DTZ"},
    {label: "NORD", ref: "DTZ"},
    {label: "EST", ref: "DTZ"},
    {label: "OUEST", ref: "DTZ"},
    {label: "SUD OUEST", ref: "DTZ"},

    {label: "PTUA", ref: "COORDINATION"},
    {label: "PRICI / COORDINATION", ref: "COORDINATION"},
    {label: "C2D", ref: "COORDINATION"},
    {label: "PACOGA", ref: "COORDINATION"},
    {label: "UFM", ref: "COORDINATION"},
  ]

  //EVOLUTION DE LA PERFORMANCE GLOBALE DU PORTEFEUILLE DE PROJETS SUR L'ANNEE 2022
  public chartDataset1 = [
    {
      data: [65, 59, 80, 81, 56],
      datalabels: {
        display: false
      },
      label: 'TEP Attendu'
    },
    {
      data: [28, 48, 19, 86, 27],
      datalabels: {
        display: false
      },
      label: 'TEP Réalisé'
    }
  ];
  public chartLabels1 = ['1er Trimestre 2021', '2e Trimestre 2021', '3e Trimestre 2021', '4e Trimestre 2021', '1er Trimestre 2022'];
  public chartColor1: Color[] = [
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#7a7b97',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#7a7b97',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#7a7b97'
    },
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#f4772e',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#f4772e',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#f4772e'
    }
  ];
  public chartOptions1 = {
    layout: {
      padding: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
      }
    },
    scales: {
      yAxes: [{
        ticks: {
          display: true,
          beginAtZero: true
        },
        gridLines: {
          display: true,
          color: '#eeeff8',
          drawBorder: true
        }
      }],
      xAxes: [{
        ticks: {
          display: true,
          beginAtZero: true
        },
        gridLines: {
          display: true,
          color: '#eeeff8',
          drawBorder: true
        }
      }]
    },
    legend: {
      display: true
    },
    responsive: true,
    maintainAspectRatio: false
  };

  //EVOLUTION DES TRAVAUX SELON LES ENTITES DE SUPERVISION
  public chartDataset2 = [
    {
      data: [65, 59, 80, 81],
      datalabels: {
        display: false
      },
      label: 'Coordinations'
    },
    {
      data: [65, 81, 56,59],
      datalabels: {
        display: false
      },
      label: 'Ensemble DTZ'
    },
    {
      data: [28, 48, 19, 86],
      datalabels: {
        display: false
      },
      label: 'Ouvrage  DERO'
    }
  ];
  public chartLabels2 = ['Réalisation a fin mars (TEP 1)', 'Réalisation a fin juin (TEP 2)', 'Réalisation a fin sept (TEP 3)', 'Réalisation a fin dec (TEP 4)'];
  public chartColor2: Color[] = [
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#7a7b97',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#7a7b97',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#7a7b97'
    },
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#4191ff',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#4191ff',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#4191ff'
    },
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#f4772e',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#f4772e',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#f4772e'
    }
  ];
  public chartOptions2 = {
    layout: {
      padding: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
      }
    },
    scales: {
      yAxes: [{
        ticks: {
          display: true,
          beginAtZero: true
        },
        gridLines: {
          display: true,
          color: '#eeeff8',
          drawBorder: true
        }
      }],
      xAxes: [{
        ticks: {
          display: true,
          beginAtZero: true
        },
        gridLines: {
          display: true,
          color: '#eeeff8',
          drawBorder: true
        }
      }]
    },
    legend: {
      display: true
    },
    responsive: true,
    maintainAspectRatio: false
  };

  //SYNTHESE D'EXECUTION
  public chartDataset3 = [
    {
      data: [65, 59, 80, 81, 65, 59, 80, 81,65, 59, 80, 81],
      datalabels: {
        display: false
      },
      label: 'TEP global attendu'
    },
    {
      data: [65, 81, 56, 59, 65, 59, 80, 81, 65, 59, 80, 81],
      datalabels: {
        display: false
      },
      label: 'TEP global réalisé'
    },
    {
      data: [28, 48, 19, 86, 56, 59, 65, 59, 80, 81, 65, 59],
      datalabels: {
        display: false
      },
      label: 'Taux global moyen de consommation'
    }
  ];
  public chartLabels3 = ['Jan', 'Fev', 'M', 'Av','Mai', 'Ju', 'Jllet', 'Aa','Sept', 'Oct', 'Nov', 'Dec'];
  public chartColor3: Color[] = [
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#7a7b97',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#7a7b97',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#7a7b97'
    },
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#4191ff',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#4191ff',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#4191ff'
    },
    {
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderCapStyle: 'round',
      borderDash: [],
      borderWidth: 4,
      borderColor: '#f4772e',
      borderDashOffset: 0.0,
      borderJoinStyle: 'round',
      pointBorderColor: '#f4772e',
      pointBackgroundColor: '#ffffff',
      pointBorderWidth: 3,
      pointHoverRadius: 6,
      pointHoverBorderWidth: 3,
      pointRadius: 4,
      pointHoverBackgroundColor: '#ffffff',
      pointHoverBorderColor: '#f4772e'
    }
  ];
  public chartOptions3 = {
    layout: {
      padding: {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0
      }
    },
    scales: {
      yAxes: [{
        ticks: {
          display: true,
          beginAtZero: true
        },
        gridLines: {
          display: true,
          color: '#eeeff8',
          drawBorder: true
        }
      }],
      xAxes: [{
        ticks: {
          display: true,
          beginAtZero: true
        },
        gridLines: {
          display: true,
          color: '#eeeff8',
          drawBorder: true
        }
      }]
    },
    legend: {
      display: true
    },
    responsive: true,
    maintainAspectRatio: false
  };

  colors: Color[] = [
    {backgroundColor: ['#3d44b1', '#f4772d', '#4285f4']}
  ];
  pieChart = {
    type: 'pie',
    colors: this.colors,
    tepRealise: {datas: [12, 33, 76], labels: ['DTZ', 'COORDINATIONS', 'OUVRAGE']},
    
    projet: {datas: [54, 66, ], labels: ['TEPPA', 'TEPPNA']},
    dtz: {datas: [12, 33, 76], labels: ['TEP attendu', 'TEP réalisé', 'TMCD']},
    ouvrage: {datas: [54, 66, 99], labels: ['TEP attendu', 'TEP réalisé', 'TMCD']},
    coordination: {datas: [34, 98, 31], labels: ['TEP attendu', 'TEP réalisé', 'TMCD']},
    performance: {
      dtz: {datas: [12, 33, 76, 44], labels: ['Montant mobilisé', 'Montant des engagements', 'Taux d,engagement', 'Taux de décaissement']},
      ouvrage: {datas: [54, 66, 99, 11], labels: ['Montant mobilisé', 'Montant des engagements', 'Taux d,engagement', 'Taux de décaissement']},
      coordination: {datas: [34, 98, 31, 5], labels: ['Montant mobilisé', 'Montant des engagements', 'Taux d,engagement', 'Taux de décaissement']},
    }
  };

  constructor(
    private filterService: FilterService,
    private projetService: ProjetService,
  ) {
    this.directions = this.datas.filter( item => item.ref === "DTZ")
    this.coordinations = this.datas.filter( item => item.ref === "COORDINATION")
    this.onGetResultat();
  }

  ngOnInit() {
  }

  onGetResultat() {
    this.resultats = [
      { 
        label: 'TOTAL LINEAIRE AUTOROUTES NEUVES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL LINEAIRE ROUTES NEUVES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL LINEAIRE ROUTES RENFORCEES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL OUVRAGES NEUFS',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'SOUS TOTAL PROJETS D\'OUVRAGES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'SOUS TOTAL OUVRAGES DANS PROJETS DE ROUTES INTERURBAINES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'SOUS TOTAL OUVRAGES DANS PROJETS DE VOIRIES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL OUVRAGES RENFORCES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL VOIRIES NEUVES GRAND ABIDJAN',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'SOUS TOTAL PROJETS DE VOIRIES NEUVES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'SOUS TOTAL VOIRIES NEUVES DANS PROJETS DE ROUTES INTERURBAINES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'SOUS TOTAL VOIRIES NEUVES DANS PROJETS D\'OUVRAGES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL VOIRIES RENFORCEES INTERIEUR',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL EMPLOIS CREES',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL EMPLOIS DETENUS PAR LES IVOIRIENS',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: 'TOTAL MONTANT ENGAGE',
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "TAUX D'ENGAGEMENT GLOBAL (HORS PER)",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "DECOMPTES (XOF)",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "DECOMPTES (%)",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "TOTAL LINEAIRE ROUTES ENTRETENUES (PER)",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "TRAVAUX CONNEXES: AIRES DE  REPOS REPOS",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "TRAVAUX CONNEXES: GARES ROUTIERES REALISEES",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "TRAVAUX CONNEXES: PLATEFORMES DE MARCHES CONSTRUITES",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "TRAVAUX CONNEXES: AUTRES A SPECIFIER SELON LES PROJETS",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      },
      { 
        label: "AUTRES INDICATEURS PERTINENTS (A definir)",
        annneeN_1: {prevu: 13, realise: 5},
        annneeN: {prevu: 13, realise: 5},
        annneeN1: {prevu: 13, realise: 5},
        annneeN2: {prevu: 13, realise: 5},
      }
    ]
  }

  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.filterService.search($event, 'projet', null).subscribe(
      res => {
        this.filter = this.filterService.filter
      }, err => { }
    )
  }
  onChangeLoad($event) {
    this.type = $event
  }
  

}
