
import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DIRECTION, truncated } from '@core/helpers/functions';
import { Globals } from '@core/helpers/globals';
import { Projet } from '@core/models/projet/projet';
import { Agent } from '@core/models/rh/agent';
import { Departement } from '@core/models/setting/departement';
import { Direction } from '@core/models/setting/direction';
import { DashboardProjetService } from '@core/services/dashboard/dash-projet.service';
import { FilterService } from '@core/services/other/filter.service';
import { SavedDataService } from '@core/services/other/saved-data.service';
import { AgentService } from '@core/services/rh/agent.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { GlobalComponent } from 'src/app/global-component';




@Component({
  selector: 'app-projet-directeur',
  templateUrl: './projet-directeur.component.html',
  styleUrl: './projet-directeur.component.scss'
})
export class ProjetDirecteurComponent  implements OnInit {
  @Input() dashboardG: boolean = true;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;
  currentType: string = "Tableau de bord";
  currentTitle: string = "Tableau de bord";
  prcAcheve = 0;
  prcEncours = 0;
  prcAttente = 0;
  prcSuspendu = 0;
  pieStatusVal1 = 0;
  pieStatusVal2 = 0;
  pieRetardVal1 = 0;
  pieRetardVal2 = 0;
  pieDecompteVal1 = 0;
  pieDecompteVal2 = 0;
  pie: any;
  user: any;
  agent: any;
  widget: any;
  filter: any;
  rawData: any;
  listing: any;
  listingData: any;
  userSession = Globals.user;
  env = environment.production;
  publicUrl = environment.publicUrl;
  dtOptions: any = Globals.dataTable;
  dtz: any[] = [];
  datas: any[] = [];
  agents: Agent[] = [];
  directions: any[] = [];
  chefProjets: any[] = [];
  departements: Departement[] = [];
  directionsData: Direction[] = [];
  direction = DIRECTION;
  typeRow = [
    { label: "TOUT", value: "TOUT" },
    { label: "DIRECTION", value: "DIRECTION" },
    { label: "CHEF PROJET", value: "CHEF_PROJET" }
  ];
  // typeProjetRow = [
  //   { key: "TOUS", value: "TOUS" },
  //   { key: "VOIRIES", value: "VOIRIES" },
  //   { key: "RENFORCEMENT", value: "RENFORCEMENT" },
  //   { key: "ROUTES NEUVES", value: "ROUTES_NEUVES" }
  // ];
  typeProjetRow = [
    { value: "Réhabilitation route en terre", key: "REHABILITATION_TERRE" },
    { value: "Réhabilitation route revêtue", key: "REHABILITATION_REVERTU" },
    { value: "Infrastructures socio-culturelles", key: "SOCIO_CULTURELLE" },
    { value: "Programme d'Entretien Routier", key: "ENTRETIEN" },
    { value: "Travaux de point à temps", key: "POINT_TEMPS" },
    { value: "Travaux de reprofilage léger", key: "REPROFILAGE_LEGER" },
    { value: "Travaux de reprofilage lourd", key: "REPROFILAGE_LOURD" },
    { value: "Travaux d'ouvrage d'Art", key: "ART" },
    // { value: "Travaux d'urgence", key: "URGENCE" },
    { value: "Travaux neufs", key: "NEUF" },
    { value: "Travaux de bitumage", key: "BITUMAGE" },
    { value: "Travaux neufs + voiries", key: "NEUF_VOIRIE" },
    { value: "Travaux de renforcement", key: "RENFORCEMENT" },
    { value: "Renforcement + Voiries", key: "RENFORCEMENT_VOIRIE" },
    { value: "Voirie urbaine", key: "VOIRIE" },
    { value: "Aménagement paysagé", key: "AMENAGEMENT" },
    { value: "Autres projets", key: "AUTRE" },
  ];
  etatRow = [
    { key: "TOUS", value: "TOUS" },
    { key: "EN COURS", value: "EN_COURS" },
    { key: "ACHEVÉS", value: "ACHEVES" },
    { key: "A VENIR", value: "A_VENIR" },
    { key: "SUSPENDU", value: "SUSPENDU" }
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
    type: "TOUT",
    uuid: null
  }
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
 

 
  fakeStatistiqueprojet = [
    {
      projet: "Bitumage du tronçon DIVO - GUITRY - CÖTIERE",
      entreprise: "PFO AFRICA",
      missionC: "BNETD",
      jeuneEmploye: { homme: 0, femme: 0, total: 0},
      jeuneEmployeIvoirien: { homme: 0, femme: 0, total: 0},
      vienxEmploye: { homme: 0, femme: 0, total: 0},
      vienxEmployeIvoirien: { homme: 0, femme: 0, total: 0},
      totalEmplois: { homme: 0, femme: 0, total: 0},
      totalEmploisIvoirien: { homme: 0, femme: 0, total: 0}
    },
    {
      projet: "Travaux de Construction de la Route de Tiapoum dans le département d’Aboisso ",
      entreprise: "NSE",
      missionC: "BNETD",
      jeuneEmploye: { homme: 0, femme: 0, total: 0},
      jeuneEmployeIvoirien: { homme: 0, femme: 0, total: 0},
      vienxEmploye: { homme: 0, femme: 0, total: 0},
      vienxEmployeIvoirien: { homme: 0, femme: 0, total: 0},
      totalEmplois: { homme: 0, femme: 0, total: 0},
      totalEmploisIvoirien: { homme: 0, femme: 0, total: 0}
    },
  ]
  agentId:any
 tauxWidgets: any[] = [];
truncated = truncated;

  option = {
    startVal: 0,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };
  status7: any = {
      series: [70],       
      chart: {
          type: 'radialBar',
          width: 70,        // ✅ augmenté
          height: 70,       // ✅ augmenté
          sparkline: {
              enabled: true  // tu peux désactiver si besoin
          }
      },
      plotOptions: {
          radialBar: {
              hollow: {
                  margin: 0,
                  size: '70%', // ✅ plus large pour l'anneau
              },
              track: {
                  margin: 1
              },
              dataLabels: {
                  show: true,
                  name: {
                      show: false, // masquer le nom
                  },
                  value: {
                      show: true,
                      fontSize: '14px', // ✅ plus grand pour être lisible
                      fontWeight: 600,
                      color: '#111',
                      offsetY: 0,       // ✅ centré verticalement
                      formatter: function (val: string) {
                          return val + '%'; // ex: 70%
                      }
                  }
              }
          }
      },
      colors: ["#25a0e2"]
};
currency = GlobalComponent.currency;


  constructor(
    private toastr: ToastrService,
    private modalService: NgbModal,
    private agentService: AgentService,
    private filterService: FilterService,
    private directionService: DirectionService,
    private departementService: DepartementService,
    private dashboardProjetService: DashboardProjetService,
    private savedDataService: SavedDataService,
    private formBuilder: FormBuilder,
    
  ) {
    this.user = JSON.parse(localStorage.getItem('token-agr-data'));
    this.agentId = this.user?.agent ? this.user?.agent : null;

    this.agentService.index(null, null, null, true).subscribe( res => {
      this.agents = res;
      for (const key in this.agents) {
        this.chefProjets.push({
          key: this.agents[key].id,
          value: this.agents[key].nom
        });
      }
    });
    this.directionService.index(null).subscribe( res => {
      this.directionsData = res;
      for (const key in this.directionsData) {
        this.directions.push({
          key: this.directionsData[key].id,
          value: this.direction(this.directionsData[key].libelle)
        });
      }
    });
    this.departementService.getDtz(null, null).subscribe( res => {
      this.departements = res;
      for (const key in this.departements) {
        this.dtz.push({
          key: this.departements[key].id,
          value: this.departements[key].libelle
        });
      }
    });
     this.initFilterForm();
    this.onFilter();
  }

  ngOnInit() {
    this.getBreadCrumbItems(this.currentType);
  }


initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['TOUT'],
      code: [null],
      name: [null],
      autre:[null],
      categorie: [null],
      label: [null],
      uuid: [null],
      designation: [null],
      libelle: [null],
      etat: [null], 
      dateD: [null],
      dateF: [null],
      max: [null],
      min: [null],
      create: [null],
      chef_projet: [null],
      direction: [null],
      ordre: ["ASC"],
      count: [10]
    })
  }

     onFilter() {
    const $event = this.filterForm.getRawValue();
    this.filter = null
    this.datas = []
     this.filterService.dashboard($event,'projet/directeur',  this.agentId).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.datas = res;
        this.pie = res.pie;
        this.widget = res.widget;
        this.listing = res.listing;
        this.getDashbordDatas(this.widget)
        // Pourcentage
        this.prcAcheve = this.widget.acheve.prc.toFixed(0);
        this.prcEncours = this.widget.encours.prc.toFixed(0);
        this.prcAttente = this.widget.attente.prc.toFixed(0);
        this.prcSuspendu = this.widget.suspendu.prc.toFixed(0);

        // Montant
        this.pieStatusVal1 = this.pie.status.datas[0].toLocaleString();
        this.pieStatusVal2 = this.pie.status.datas[1].toLocaleString();
        this.pieRetardVal1 =  this.pie.retard.datas[0].toLocaleString();
        this.pieRetardVal2 =  this.pie.retard.datas[1].toLocaleString();
        this.pieDecompteVal1 =  this.pie.decompte.datas[0].toLocaleString();
        this.pieDecompteVal2 =  this.pie.decompte.datas[1].toLocaleString();
        return this.datas;
      },
      err => { }
    );
 
  }

  getBreadCrumbItems(type) {
    let title = 'PROJET';

    this.breadCrumbItems = [
      { label: 'Tableau de bord', active: true },
      { label: title, active: true }
    ];
  }

  getDashbordDatas(projet) {
      // Taux d'execution
      this.tauxWidgets = [
        {
          id: 'tauxPReel',
          title: "Taux d'exécution physique",
          value: projet?.tauxP ?? 0,
          description: "Le taux est calculé en faisant la moyenne pondérée des taux du dernier constat validé ou du dernier rapport hebdomadaire. Si le constat est plus récent que le rapport, le taux du constat est utilisé plutôt que celui du rapport."
        },
        {
          id: 'tauxFReel',
          title: "Taux d'exécution financier",
          value: projet?.tauxF ?? 0,
        },
        {
          id: 'tauxVE',
          title: "Vitesse d'exécution",
          value: projet?.vitesseE ?? 0,
        },
        {
          id: 'tauxCD',
          title: "Taux de consommation de délai",
          value: projet?.tauxCD ?? 0,
        }
      ];
    
    }
    onWidgetClick(widgetId:string) {
    console.log("widgetId => ", widgetId)
  }

  getChartDynamiqColor(value) {
    let color = '#7a7b97'
    // return '#179faa'
    if(value >= 0 && value <= 24) {
      color = '#f83245'
    } else if(value >= 25 && value <= 49) {
      color = '#f4772e'
    } else if(value >= 50 && value <= 64) {
      color = '#179faa'
    } else if(value >= 65 && value <= 99) {
      color = '#4191ff'
    } else if(value === 100) {
      color = '#2dcb73'
    }

    return color;
  }


  onChangeLoad(view: boolean, type: string): void {}
  show(data) {
    // this.dashboardProjetService.getData(data).subscribe( res => {this.listingData = res})
    this.savedDataService.setData(data)
    //this.modal(DashModalComponent, 'modal-basic-title', 'xl', true, 'static', "md-full-screen");
  }
  print(row) { }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

   get f() { return this.filterForm.controls; }
}

