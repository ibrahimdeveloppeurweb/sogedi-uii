import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FilterService } from '@appRoot/service/filter.service';
import { Departement } from '@appRoot/model/setting/departement';
import { DepartementService } from '@appRoot/service/setting/departement.service';
import { FormField } from '@appRoot/theme/shared/components/search/search.component';
import { DxDataGridComponent } from 'devextreme-angular';
import { ProjetService } from '@appRoot/service/projet/projet.service';
import { Router } from '@angular/router';
import { ETAT_PROJET, NATURE_TRAVAUX, TYPE_PROJET, MODE_FINANCEMENT } from '@theme/shared/utils/functions';
import { Globals } from '@appRoot/theme/shared/utils/globals';
import { SuiviEvaluationService } from '@appRoot/service/projet/suivi-evaluation.service';

@Component({
  selector: 'app-performance-matricielle',
  templateUrl: './performance-matricielle.component.html',
  styleUrls: ['./performance-matricielle.component.scss']
})
export class PerformanceMatricielleComponent implements OnInit {
  
  @Input() datas: any;
  @Input() filters: any;
  @Input() libelleProjet: any;
  NATURE_TRAVAUX = NATURE_TRAVAUX;
  ETAT_PROJET = ETAT_PROJET;
  MODE_FINANCEMENT = MODE_FINANCEMENT;
  userSession = Globals.user;
  
  page = 1;
  pageSize = 10;
  collectionSize: any;
  searcheForm:FormGroup;
  dtzP: string = null;
  natureP: string = null;
  momProjet: string = null;
  viewFilter: boolean = false;

  // NE PAS SUPPRIMER
  user: any;
  // datas: any;
  agent: any;
  filter: any;
  details:any = 'Liste des 10 derniers projets';
  agentId:any;
  legends: any;
  listing: any[] = [];
  listingAll: any[] = [];
  natureRow = [
    { key: "REHABILITATION_TERRE", value: "RÉHABILITATION ROUTE EN TERRE" },
    { key: "REHABILITATION_REVERTU", value: "REHABILITATION ROUTE REVÊTUE" },
    { key: "SOCIO_CULTURELLE", value: "INFRASTRUCTURE SOCIO-CULTURELLE" },
    { key: "ENTRETIEN", value: "PROGRAMME D'ENTRETIENT ROUTIER" },
    { key: "POINT_TEMPS", value: "TRAVAUX DE POINT A TEMPS" },
    { key: "REPROFILAGE_LEGER", value: "TRAVAUX DE REPROFILAGE LEGER" },
    { key: "REPROFILAGE_LOURD", value: "TRAVAUX DE REPROFILAGE LOURD" },
    { key: "ART", value: "TRAVAUX D'OUVRAGE D'ART" },
    { key: "NEUF", value: "TRAVAUX NEUFS" },
    { key: "BITUMAGE", value: "TRAVAUX DE BITUMAGE" },
    { key: "NEUF_VOIRIE", value: "TRAVAUX NEUFS + VOIRIES" },
    { key: "RENFORCEMENT", value: "TRAVAUX DE RENFORCEMENT" },
    { key: "RENFORCEMENT_VOIRIE", value: "RENFORCEMENT + VOIRIES" },
    { key: "VOIRIE", value: "VOIRIE URBAINE" },
    { key: "AMENAGEMENT", value: "AMÉNAGEMENT PAYSAGÉ" },
    { key: "AUTRE", value: "AUTRES PROJET" },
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
  dtz: any[] = [];
  departements: Departement[] = [];
  typeRow = [
    { label: "TOUT", value: "TOUT" },
    { label: "DTZ", value: "DTZ" },
    { label: "NATURE PROJET", value: "NATURE_PROJET" }
  ];
  event = {
    categorie: null,
    code: null,
    count: 10,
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
    type: "DTZ",
    uuid: null
  }
  inputs: FormField<string>[] = [
    new FormField<string>({
      controlType: "textbox",
      key: 'projet',
      type: 'text',
      label: 'Nom projet',
      groups: ['ALL'],
      top: true,
      column: 4
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "dtz",
      label: "Direction territoriale",
      top: true,
      multiple: false,
      options: this.dtz,
      groups: ["DTZ"],
      value:null,
      column: 4
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "nature_projet",
      label: "Nature projet",
      top: true,
      multiple: false,
      options: this.natureRow,
      groups: ["NATURE_PROJET", "DTZ"],
      column: 4
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateD',
      type: 'date',
      label: 'Date de début',
      groups: ['ALL'],
      top: false,
      column: 4
    }),
    new FormField<string>({
      controlType: "textbox",
      key: 'dateF',
      type: 'date',
      label: 'Date de fin',
      groups: ['ALL'],
      top: false,
      column: 4
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: 'count',
      label: 'Nombre',
      options: this.countRow,
      groups: ['ALL'],
      top: false,
      column: 4
    }),
  ];

    // Instance
    @ViewChild(DxDataGridComponent, { static: false }) dataGrid: DxDataGridComponent;


  constructor(
    private router: Router,
    private formBuild: FormBuilder,
    private modalService: NgbModal,
    private filterService: FilterService,
    private projetService: ProjetService,
    private suiviService : SuiviEvaluationService,
    private departementService: DepartementService,
  ) {
    console.log('dtata',this.datas)
    console.log('filters',this.filters)
  }

  ngOnInit() {    
    console.log('alors',this.datas)
    this.searcheForm = this.formBuild.group({
      dtzP: [null],
      natureP: [null],
      momProjet: [null],
    })
  }

  onFilter($event) {
    this.filter = null;
    this.datas = []
    this.filterService.dashboard($event, 'performance_matricielle', this.agentId).subscribe(
      res => {        
        this.filter = this.filterService.filter;
        console.log('this.filterService.filter', this.filterService.filter);
        console.log('dd', res);
        this.datas = res;
        this.listing = res.listing;
        if ($event.count === 0) {
          this.listingAll = res.tableau;
        }
        return this.datas;
      },
      err => { }
    );
  }

  show(row) {
    this.projetService.setProjet(row);
    this.router.navigate(['/admin/projet/lot-execution/show/' + row.uuid]);
  }
  showFilter(type:boolean) {
    this.viewFilter = type
  }
  print(datas, type) {
    let data = []
     datas.forEach(element => {
            data.push(element.uuid)
    });  
    if(type === 'PDF') {
      this.suiviService.getPrinter('LISTE_SUIVI', this.userSession.uuid, data);
    }else {
      console.log('filters',this.filters)
      this.suiviService.getExport(this.userSession.uuid, this.filters);
    }
  }
  
  onChangeLoad(view: boolean, type: string): void {}
  public getAlertEcartColor(value: number): Color.LIGHT_RED | Color.LIGHT_YELLOW | Color.LIGHT_GREEN {
    if (value > 15) return Color.LIGHT_RED;
    if (value > 5 && value <= 15) return Color.LIGHT_YELLOW;
    if (value <= 5) return Color.LIGHT_GREEN;
  }

  public getEcartColor(value: number): Color.LIGHT_RED | Color.LIGHT_YELLOW | Color.LIGHT_GREEN {
    if (value > -5) return Color.LIGHT_GREEN;
    if (value > -10 && value < -5) return Color.LIGHT_YELLOW;
    if (value < -10) return Color.LIGHT_RED;
  }

  public getAlertDescription(value: number): AlertDescription {
    if (value > 15) return AlertDescription.INAPPROPRIE;
    if (value > 5 && value <= 15) return AlertDescription.ACCEPTABLE;
    if (value <= 5) return AlertDescription.OPTIMISATION;
  }

  public getAlertDescriptionColor(value: number): Color.RED | Color.YELLOW | Color.GREEN {
    if (value > 15) return Color.RED;
    if (value > 5 && value <= 15) return Color.YELLOW;
    if (value <= 5) return Color.GREEN;
  }

  openLegendModal(modalDialog: any) {
    this.modal(modalDialog, "modal-basic-title", "lg", true, "static");
  }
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

enum Color {
  RED = '#dc2626',
  RED_2 = '#ff0100',
  GREEN = '#16a34a',
  YELLOW = '#eab308',
  ORANGE = '#f4772e',
  DARK_BLUE= '#305496',
  LIGHT_BLUE= '#8ea9db',
  LIGHT_RED = '#ef4444',
  LIGHT_ORANGE= '#f4b084',
  LIGHT_GREEN = '#22c55e',
  LIGHT_YELLOW = '#facc15',
  SECOND_GREEN = '#03b050',
  SECOND_YELLOW = '#ffc000',
  SECOND_LIGHT_GREEN = '#92d051'
}

enum AlertDescription {
  OPTIMISATION = 'Optimisation du délai',
  ACCEPTABLE = 'Consommation de Délai acceptable',
  INAPPROPRIE = 'Consommaion de Délai (CD) Inapproprié',
}
