import { Component, Input, OnInit } from '@angular/core';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { FilterService } from '@core/services/other/filter.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { FormField } from '@shared/components/search/search.component';

@Component({
  selector: 'app-parc-dashboard',
  templateUrl: './parc-dashboard.component.html',
  styleUrl: './parc-dashboard.component.scss'
})
export class ParcDashboardComponent implements OnInit {
  filterCollapsed: boolean = false;
  // Filter and form variables
  filter: any;
  type: string = 'VEHICULE';
  widget: any;

  dashboardData: any;

  visible: boolean = false;
 @Input() dashboardG: boolean = true;

  services = [];
  dtz: any[] = [];
  directions: any[] = [];
  chefProjets: any[] = [];
  // departements: Departement[] = [];
  // directionsData: Direction[] = [];

  // Data arrays
  vehicules: Vehicule[] = [];
  // agentE: Agent[] = [];
  

  option = {
    startVal: 0,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };


  // Default filter event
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
    ordre: "ASC",
    type: "VEHICULE",
    uuid: null
  };

  // Form configuration
  userTitle = 'Crée le';
  etatTitle = 'Etat';
  categorieTitle = 'Categorie';
  nameTitle: string = "Agent";
  labelTitle: string = "Direction";
  autreTitle = 'Service';
  label = true;
  autre = true;

  // Dropdown options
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

  etatRow = [
    { label: 'INACTIF', value: 'INACTIF' },
    { label: 'ACTIF', value: 'ACTIF' },
    { label: 'EXPIRER', value: 'EXPIRER' },
  ];

  etatRowVehicule = [
    { label: 'INDISPONIBLE', value: 'INDISPONIBLE' },
    { label: 'DISPONIBLE', value: 'DISPONIBLE' },
    { label: 'OCCUPE', value: 'OCCUPE' },
    { label: 'MISSION', value: 'MISSION' },
    { label: 'REFORME', value: 'REFORME' },
    { label: 'PANNE', value: 'PANNE' }
  ];

  dispoRowChauffeur = [
    { label: 'INDISPONIBLE', value: 'INDISPONIBLE' },
    { label: 'DISPONIBLE', value: 'DISPONIBLE' },
    { label: 'MISSION', value: 'MISSION' }
  ];

  categorieRow = [
    { label: 'PLANIFIEE', value: 'PLANIFIE' },
    { label: 'Non planifié', value: 'SPONTANEE' }
  ];

  constructor(
    private filterService: FilterService,  
    private vehiculeService: VehiculeService,
    // private directionService: DirectionService,
    // private departementService: DepartementService,
  ) {
    // Commentaire : Appel de la méthode onFilter pour charger les informations au chargement de la page
  }

  ngOnInit(): void {
    // Commentaire : Chargement des données de filtre au chargement de la page
    this.getFilterData();
    // Commentaire : Appel de la méthode onFilter pour charger les informations au chargement de la page
    this.onFilter(this.event);
  }

  /**
   * Get filter data from services
   */
  getFilterData() {
    // Commentaire : Chargement des données des directions (désactivé)
    // this.directionService.index(null).subscribe(res => {
    //   this.directionsData = res;
    //   this.directions = [];
    //   for (const key in res) {
    //     this.directions.push({
    //       key: this.directionsData[key].id,
    //       value: this.directionsData[key].libelle
    //     });
    //   }
    // });

    // Commentaire : Chargement des véhicules au chargement de la page
    this.vehiculeService.index(null, null, null, null, null, null, null, null).subscribe(data => {
      this.vehicules = [];
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          this.vehicules.push(data[key]);
        }
      }
    });

    // Commentaire : Chargement des départements (désactivé)
    // this.departementService.getDtz(null, null).subscribe(res => {
    //   this.departements = res;
    //   this.dtz = [];
    //   for (const key in this.departements) {
    //     this.dtz.push({
    //       key: this.departements[key].id,
    //       value: this.departements[key].libelle
    //     });
    //   }
    // });

    // Commentaire : Chargement des services (désactivé)
    // this.serviceService.index(null, null, null).subscribe(data => {
    //   this.services = [];           
    //   for (const key in data) {
    //     this.services.push({
    //       key: data[key].id,
    //       value: data[key].libelle
    //     });
    //   }
    // });
  }

  typeRow = [
    // { label: 'TOUT', value: 'TOUT' },
    { label: 'VEHICULE', value: 'VEHICULE' },
    { label: 'ASSURANCE', value: 'ASSURANCE' },
    { label: 'VISITE', value: 'VISITE' },
    { label: 'VIDANGE', value: 'VIDANGE' },
    { label: 'CHAUFFEUR', value: 'CHAUFFEUR' },
  ];

  /**
   * Handle filter events
   */
  onFilter($event: any) {
    this.type = $event.type;
    // this.resetData();
    
    // Commentaire : Appel du service pour charger les informations du dashboard au chargement de la page
    this.filterService.dashboard($event, "parc", null).subscribe(res => {
      if (res) {
        this.widget = res;
        // this.updateCharts(this.widget.vehicule);
        // this.addVehiculePieChartData(this.dashboardData.vehicule)
        // this.addVehiculeBarChartDate(this.dashboardData.vehicule.tout)
        // this.addConsoBarChartDate(this.dashboardData.consommation.tout)
      }
      // Commentaire : Gestion du filtrage spécifique selon le type sélectionné
      switch(this.type) {
        // case 'TOUT':
        //   // All data is already loaded
        //   break;
        case 'VEHICULE':
          // vehicule specific logic
          break;
        case 'ASSURANCE':
          // assurance specific logic
          break;
        case 'VISITE':
          // visite specific logic
          break;
        case 'VIDANGE':
          // vidange specific logic
          break;
        case 'CHAUFFEUR':
          // chauffeur specific logic
          break;
      }
      console.log("data widget:",this.widget);
    });
  }

  /**
   * Handle type change events
   */
  onChangeLoad($event: string) {
    this.type = $event;
    
    // Update form configuration based on type
    switch($event) {
      // case 'TOUT':
      //   this.configureFormForAll();
      //   break;
      case 'VEHICULE':
        this.configureFormForVehicule();
        break;
      case 'ASSURANCE':
        this.configureFormForAssurance();
        break;
      case 'VISITE':
        this.configureFormForVisite();
        break;
      case 'VIDANGE':
        this.configureFormForVidange();
        break;
      case 'CHAUFFEUR':
          this.configureFormForCauffeur();
        break;
      default:
        this.configureFormForVehicule();
        break;
    }
  }

   /**
   * Configure form for 'VEHICULE' type
   */
   private configureFormForVehicule() {
    this.nameTitle = 'Vehicule';
    this.labelTitle = 'Immatriculation';
    this.autreTitle = 'parc';
    this.label = true;
    this.autre = true;
    this.visible = true;

    this.etatRowVehicule = [
      { label: 'INDISPONIBLE', value: 'INDISPONIBLE' },
      { label: 'DISPONIBLE', value: 'DISPONIBLE' },
      { label: 'OCCUPE', value: 'OCCUPE' },
      { label: 'MISSION', value: 'MISSION' },
      { label: 'REFORME', value: 'REFORME' },
      { label: 'PANNE', value: 'PANNE' }
    ];
  }

  /**
   * Configure form for 'ASSURANCE' type
   */
  private configureFormForAssurance() {
    this.nameTitle = 'Assurance';
    this.etatTitle = 'Etat';
    // this.categorieTitle = 'Categorie';
    // this.labelTitle = 'Direction';
    // this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'INACTIF', value: 'INACTIF' },
      { label: 'ACTIF', value: 'ACTIF' },
      { label: 'EXPIRER', value: 'EXPIRER' },
    ];
  }

  /**
   * Configure form for 'VISITE' type
   */
  private configureFormForVisite() {
    this.nameTitle = 'Vsite';
    // this.etatTitle = 'Etat';
    // this.categorieTitle = 'Categorie';
    // this.labelTitle = 'Direction';
    // this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'INACTIF', value: 'INACTIF' },
      { label: 'ACTIF', value: 'ACTIF' },
      { label: 'EXPIRER', value: 'EXPIRER' },
    ];
  }

  /**
   * Configure form for 'VIDANGE' type
   */
  private configureFormForVidange() {
    this.nameTitle = 'Vidange';
    // this.etatTitle = 'Etat';
    // this.categorieTitle = 'Categorie';
    // this.labelTitle = 'Direction';
    // this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'INACTIF', value: 'INACTIF' },
      { label: 'ACTIF', value: 'ACTIF' },
      { label: 'EXPIRER', value: 'EXPIRER' },
    ];
  }

  /**
   * Configure form for 'CHAUFEUR' type
   */
  private configureFormForCauffeur() {
    this.nameTitle = 'chauffeur';
    // this.etatTitle = 'Etat';
    // this.categorieTitle = 'Categorie';
    // this.labelTitle = 'Direction';
    // this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'INACTIF', value: 'INACTIF' },
      { label: 'ACTIF', value: 'ACTIF' },
      { label: 'EXPIRER', value: 'EXPIRER' },
    ];
  }

  /**
   * Reset all data variables
   */
  private resetData() {
    // this.agentA = [];
    // this.agentE = [];
    // this.homme = 0;
    // this.femme = 0;
    // this.cdd = 0;
    // this.cdi = 0;
    // this.stageE = 0;
    // this.stageP = 0;
    // this.consultant = 0;
    // this.preE = 0;
    // this.appui = 0;
  }

  /**
   * Update statistics from API response
   */
  private updateStatistics(res: any) {
    if (res.widget) {
      // this.homme = res.widget.agent?.mas || 0;
      // this.femme = res.widget.agent?.fem || 0;
      // this.cdd = res.widget.contrat?.cdd || 0;
      // this.cdi = res.widget.contrat?.cdi || 0;
      // this.stageE = res.widget.contrat?.stageE || 0;
      // this.stageP = res.widget.contrat?.stageP || 0;
      // this.consultant = res.widget.contrat?.consultant || 0;
      // this.preE = res.widget.contrat?.preemploi || 0;
      // this.appui = res.widget.contrat?.appui || 0;
      this.vehicules = res.widget.vehicule?.vehicule || 0;
    }
    
    if (res.listing) {
      // this.agentA = res.listing.agentA || [];
      // this.agentE = res.listing.agentE || [];
      this.vehicules = res.listing.vehicule || [];
    }
  }

  // public vehiculeBarChartLabels: Label[] = [];

  /**
   * Update chart data
   */
  private updateCharts() {
    // Update gender chart
    // this.genderChart = {
    //   ...this.genderChart,
    //   series: [this.homme, this.femme]
    // };

    // // Update contract chart
    // this.contractChart = {
    //   ...this.contractChart,
    //   series: [this.cdi, this.cdd, this.stageE, this.stageP, this.consultant, this.preE, this.appui]
    // };
    // this.vehiculeBarChartLabels.length = 0
    // this.vehiculesAchetesData.length = 0
    // for (const key in data) {
    //   this.vehiculeBarChartLabels.push(data[key].year)
    //   this.vehiculesAchetesData.push(data[key].total)
    // }
  }
  
  
  // Breadcrumb items
  breadCrumbItems: Array<{}> = [
    { label: 'Dashboards', active: true },
    { label: 'PARC-AUTO', active: true }
  ];

  // Form inputs configuration
  inputs: FormField<string>[] = [
    // new FormField<string>({
    //   controlType: "dropdown",
    //   key: "label",
    //   label: "Direction",
    //   top: true,
    //   options: this.directions,
    //   groups: ["VEHICULE"],
    //   column: 3
    // }),


    // filter of vehicules 
    new FormField<string>({
        controlType: "textbox",
        key: "label",
        label: "Immatriculation",
        groups: ["VEHICULE"],
        column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
        key: "label",
        label: "Parc",
        groups: ["VEHICULE"],
        column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "label",
      label: "Etat",
      top: true,
      options: this.etatRowVehicule.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["VEHICULE"],
      column: 3
    }),
    //fin filtre of vehicule

    //debut filtre of assurance
    new FormField<string>({
      controlType: "dropdown",
      key: "label",
      label: "Etat",
      top: true,
      options: this.etatRow.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["ASSURANCE"],
      column: 3
    }),
    //fin filtre of assurance

    //debut filtre of visite
    new FormField<string>({
      controlType: "dropdown",
      key: "label",
      label: "Etat",
      top: true,
      options: this.etatRow.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["VISITE"],
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: "label",
      label: "Immatriculation du véhicule",
      groups: ["VISITE"],
      column: 3
    }),
    //fin filtre of visite

    //debut filtre of vidange
    new FormField<string>({
      controlType: "dropdown",
      key: "label",
      label: "Etat",
      top: true,
      options: this.etatRow.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["VIDANGE"],
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: "label",
      label: "Immatriculation du véhicule",
      groups: ["VIDANGE"],
      column: 3
    }),
    //fin filtre of vidange

    //debut filtre of chauffeur
    new FormField<string>({
      controlType: "textbox",
      key: "label",
      label: "Matricule du chauffeur",
      groups: ["CHAUFFEUR"],
      column: 3
    }),
    new FormField<string>({
      controlType: "textbox",
      key: "label",
      label: "Nom du chauffeur",
      groups: ["CHAUFFEUR"],
      column: 3
    }),
    new FormField<string>({
      controlType: "dropdown",
      key: "label",
      label: "Disponibilité du chauffeur",
      top: true,
      options: this.dispoRowChauffeur.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["CHAUFFEUR"],
      column: 3
    }),
    //fin filtre of chauffeur

    // new FormField<string>({
    //   controlType: "textbox",
    //   key: 'name',
    //   label: 'Nom et prénoms',
    //   groups: ['ALL'],
    //   top: false,
    //   column: 3
    // }),
    
    // new FormField<string>({
    //   controlType: "dropdown",
    //   key: "autre",
    //   label: "Département",
    //   multiple: false,
    //   options: this.dtz,
    //   groups: ["ALL"],
    //   top: false,
    //   column: 4
    // }),

    // new FormField<string>({
    //   controlType: "dropdown",
    //   key: "designation",
    //   label: "Services",
    //   top: false,
    //   options: this.services,
    //   groups: ["ALL"],
    //   column: 4
    // }),

    new FormField<string>({
      controlType: "textbox",
      key: 'create',
      type: 'create',
      label: 'Crée par',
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
      top: false,
      column: 3
    }),
  ];

  


  
}
