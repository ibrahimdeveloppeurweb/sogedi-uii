import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DxDataGridComponent } from 'devextreme-angular';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FilterService } from '@appRoot/service/filter.service';
import { Departement } from '@appRoot/model/setting/departement';
import { ProjetService } from '@appRoot/service/projet/projet.service';
import { DepartementService } from '@appRoot/service/setting/departement.service';
import { FormField } from '@appRoot/theme/shared/components/search/search.component';
@Component({
  selector: 'app-fiche-hebdomadaire',
  templateUrl: './fiche-hebdomadaire.component.html',
  styleUrls: ['./fiche-hebdomadaire.component.scss']
})
export class FicheHebdomadaireComponent implements OnInit {
  user: any;
  datas: any;
  agent: any;
  filter: any;
  agentId:any;
  legends: any;
  widgets: any;
  filterData: any;
  dtz: any[] = [];
  unites: any[] = [];
  listing: any[] = [];
  regions: any[] = [];
  bailleurs: any[] = [];
  programmes: any[] = [];
  listeProjets: any[] = [];
  departements: any[] = [];
  @ViewChild(DxDataGridComponent, { static: false }) dataGrid: DxDataGridComponent;
  typeRow = [
    { label: "TOUT", value: "TOUT" },
  ];
  natureRow = [
    { key: "REHABILITATION_TERRE"  , value: "RÉHABILITATION ROUTE EN TERRE" },
    { key: "REHABILITATION_REVERTU", value: "REHABILITATION ROUTE REVÊTUE" },
    { key: "SOCIO_CULTURELLE"      , value: "INFRASTRUCTURE SOCIO-CULTURELLE" },
    { key: "ENTRETIEN"             , value: "PROGRAMME D'ENTRETIENT ROUTIER" },
    { key: "POINT_TEMPS"           , value: "TRAVAUX DE POINT A TEMPS" },
    { key: "REPROFILAGE_LEGER"     , value: "TRAVAUX DE REPROFILAGE LEGER" },
    { key: "REPROFILAGE_LOURD"     , value: "TRAVAUX DE REPROFILAGE LOURD" },
    { key: "ART"                   , value: "TRAVAUX D'OUVRAGE D'ART" },
    { key: "NEUF"                  , value: "TRAVAUX NEUFS" },
    { key: "BITUMAGE"              , value: "TRAVAUX DE BITUMAGE" },
    { key: "NEUF_VOIRIE"           , value: "TRAVAUX NEUFS + VOIRIES" },
    { key: "RENFORCEMENT"          , value: "TRAVAUX DE RENFORCEMENT" },
    { key: "RENFORCEMENT_VOIRIE"   , value: "RENFORCEMENT + VOIRIES" },
    { key: "VOIRIE"                , value: "VOIRIE URBAINE" },
    { key: "AMENAGEMENT"           , value: "AMÉNAGEMENT PAYSAGÉ" },
    { key: "AUTRE"                 , value: "AUTRES PROJET" },
  ];
  etatRow = [
    { key: "ATTENTE" , value: "ATTENTE" },
    { key: "EN COURS", value: "EN COURS" },
    { key: "TERMINE" , value: "ACHEVÉ" }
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
      key: 'projet',
      type: 'text',
      label: 'Intitulé du projet',
      groups: ['ALL'],
      top: true,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "nature_projet",
      label: "Nature projet",
      top: true,
      multiple: false,
      options: this.natureRow,
      groups: ["ALL"],
      value:null,
      column: 3
    }),

    new FormField<string>({
      controlType: "textbox",
      key: 'annee',
      type: 'month',
      label: 'Année',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'etat',
      label: 'Etat',
      options: this.etatRow,
      groups: ['ALL'],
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
      groups: ["ALL"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "region",
      label: "Region",
      top: false,
      multiple: true,
      options: this.regions,
      groups: ["ALL"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "departement",
      label: "Département",
      multiple: true,
      options: this.departements,
      groups: ["ALL"],
      top: false,
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "unite",
      label: "Unité de cordination",
      top: false,
      options: this.unites,
      groups: ["ALL"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "programme",
      label: "Programme",
      top: false,
      options: this.programmes,
      groups: ["ALL"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "bailleur",
      label: "Bailleur",
      top: false,
      options: this.bailleurs,
      groups: ["ALL"],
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
      controlType: "dropdown",
      key: 'count',
      label: 'Nombre',
      options: this.countRow,
      groups: ['ALL'],
      value: '25',
      top: false,
      column: 3
    }),
  ];
  event = {
    categorie: null,
    code: null,
    count: 25,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    label: null,
    libelle: null,
    autre: null,
    ordre: "ASC",
    type: "TOUT",
    uuid: null
  }

  constructor(
    private formBuild: FormBuilder,
    private modalService: NgbModal,
    private filterService: FilterService,
    private projetService: ProjetService,
    private departementService: DepartementService,
  ) {
    this.getFilterData();
  }

  ngOnInit() {
    this.onFilter(this.event);
    this.getLegend()
  }

  getFilterData() {
    this.user = JSON.parse(localStorage.getItem('sgd_token'));
    this.agentId = this.user.agent ? this.user.agent : null;

    this.projetService.getFilterData().subscribe(data => {      
      this.filterData = data;
      for (const key in this.filterData.programmes) {
        this.programmes.push({
          key: this.filterData.programmes[key].id,
          value: this.filterData.programmes[key].libelle
        });
      }
      for (const key in this.filterData.regions) {
        this.regions.push({
          key: this.filterData.regions[key].id,
          value: this.filterData.regions[key].libelle
        });
      }
      for (const key in this.filterData.dtz) {
        this.dtz.push({
          key: this.filterData.dtz[key].id,
          value: this.filterData.dtz[key].libelle
        });
      }
      for (const key in this.filterData.departements) {
        this.departements.push({
          key: this.filterData.departements[key].id,
          value: this.filterData.departements[key].libelle
        });
      }
      for (const key in this.filterData.unites) {
        this.unites.push({
          key: this.filterData.unites[key].id,
          value: this.filterData.unites[key].libelle
        });
      }
      for (const key in this.filterData.bailleurs) {
        this.bailleurs.push({
          key: this.filterData.bailleurs[key].id,
          value: this.filterData.bailleurs[key].nom
        });
      }
    });
  }

  onFilter($event) {
    this.filter = null;
    this.datas = []
    this.filterService.dashboard($event, 'suivi/fiche_hebdomadaire', this.agentId).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.datas = res;
        this.widgets = res.widgets;
        this.listeProjets = res.projet.listing;
      },
      err => { }
    );
  }
  onChangeLoad(view: boolean, type: string): void {}
  getLegend() {
    this.legends = [
      {
        id: "NOTE",
        title: "Notes",
        tableau: [
          { description: "Si rapport effectué <= 1/4 de rapport à faire (rapport à faire/4)", note: "5", couleur: "#ff0100" },
          { description: "Si rapport effectué <= 1/2 de rapport à faire (rapport à faire/2)", note: "10", couleur: "#f4772e" },
          { description: "Si rapport effectué <= 1/3 de rapport à faire (rapport à faire/3)", note: "15", couleur: "#8ea9db" },
          { description: "Si rapport effectué = rapport à faire", note: "20", couleur: "#03b050" },
        ]
      },
      {
        id: "ECART",
        title: "Ecart",
        tableau: [
          { description: "Si Écart = 0%", couleur: "#03b050" },
          { description: "Si Écart est compris entre 0 et 50%", couleur: "#8ea9db" },
          { description: "Si Écart = 50%", couleur: "#f4b084" },
          { description: "Si Écart est compris entre 50 et 100%", couleur: "#f4772e" },
          { description: "Si Écart = 100%", couleur: "#ff0100" },
        ]
      },
    ]
  }
  getNoteBackgroundColor(data: number) {
    if (data === 0 || data === 5) {
      return "#ff0100"
    } else if(data = 10) {
      return "#f4772e"
    } else if(data = 15) {
      return "#8ea9db"
    } else if(data = 20) {
      return "#03b050"
    }
  }
  getEcartBackgroundColor(data: number) {
    if (data === 0) {
      return "#03b050"
    } else if(data > 0 && data < 50) {
      return "#8ea9db"
    } else if(data = 50) {
      return "#f4b084"
    } else if(data > 50 && data < 100) {
      return "#f4772e"
    } else if(data = 100) {
      return "#ff0100"
    }
  }
  viewLegend(legendModalDialog: any) {
    this.modal(legendModalDialog, "modal-basic-title", "lg", true, "static");
  }
  onPrint(type) {}
  modal(component, type, size, center, backdrop, style?) {
    this.modalService
      .open(component, {
        windowClass: style,
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }
    )
    .result.then(result => {},  reason => { });
  }

}
