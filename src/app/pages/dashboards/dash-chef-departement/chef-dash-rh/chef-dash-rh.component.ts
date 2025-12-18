
import { Component, Input, OnInit } from '@angular/core';
import { Agent } from '@core/models/rh/agent';
import { Departement } from '@core/models/setting/departement';
import { Direction } from '@core/models/setting/direction';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { ServiceService } from '@core/services/setting/service.service';
import { FormField } from '@shared/components/search/search.component';

@Component({
  selector: 'app-chef-dash-rh',
  templateUrl: './chef-dash-rh.component.html',
  styleUrl: './chef-dash-rh.component.scss'
})
export class ChefDashRhComponent  implements OnInit {
  @Input() data: any;
  @Input() dashboardG: boolean = true;
  filterCollapsed: boolean = false;

  // Breadcrumb items
  breadCrumbItems: Array<{}> = [
    { label: 'Dashboards', active: true },
    { label: 'RH', active: true }
  ];

  // Charts data
  genderChart: any;
  contractChart: any;
  
  // Counter options
  option = {
    startVal: 0,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };

  // Statistics variables
  homme = 0;
  femme = 0;
  cdd = 0;
  cdi = 0;
  stageE = 0;
  stageP = 0;
  consultant = 0;
  preE = 0;
  appui = 0;
  
  // Data arrays
  agentA: Agent[] = [];
  agentE: Agent[] = [];
  
  // Filter and form variables
  filter: any;
  type: string = 'TOUT';
  widget: any;
  visible: boolean = false;
  
  // Form configuration
  userTitle = 'Crée le';
  etatTitle = 'Etat';
  categorieTitle = 'Categorie';
  nameTitle: string = "Agent";
  labelTitle: string = "Direction";
  autreTitle = 'Service';
  label = true;
  autre = true;
  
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
    type: "TOUT",
    uuid: null
  };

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

  services = [];
  dtz: any[] = [];
  directions: any[] = [];
  chefProjets: any[] = [];
  departements: Departement[] = [];
  directionsData: Direction[] = [];

  etatRow = [
    { label: 'EN ATTENTE', value: 'ATTENTE' },
    { label: 'VALIDE', value: 'VALIDE' },
    { label: 'EN COURS', value: 'EN COURS' },
    { label: 'REJETE', value: 'REJETE' },
    { label: 'REVISION', value: 'REVISION' },
    { label: 'TERMINER', value: 'TERMINER' }
  ];

  categorieRow = [
    { label: 'PLANIFIEE', value: 'PLANIFIE' },
    { label: 'Non planifié', value: 'SPONTANEE' }
  ];

  typeRow = [
    { label: 'TOUT', value: 'TOUT' },
    { label: 'AGENT', value: 'AGENT' },
    { label: 'CONTRAT', value: 'CONTRAT' },
    { label: 'ABSENCE', value: 'ABSENCE' },
    { label: 'CONGES', value: 'CONGES' },
    { label: 'MISSION', value: 'MISSION' },
  ];

  // Form inputs configuration
  inputs: FormField<string>[] = [
    new FormField<string>({
      controlType: "dropdown",
      key: "label",
      label: "Direction",
      top: true,
      options: this.directions,
      groups: ["ALL"],
      column: 3
    }),

    new FormField<string>({
      controlType: "textbox",
      key: 'name',
      label: 'Nom et prénoms',
      groups: ['ALL'],
      top: false,
      column: 3
    }),
    
    new FormField<string>({
      controlType: "dropdown",
      key: "autre",
      label: "Département",
      multiple: false,
      options: this.dtz,
      groups: ["ALL"],
      top: false,
      column: 4
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "designation",
      label: "Services",
      top: false,
      options: this.services,
      groups: ["ALL"],
      column: 4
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
      top: false,
      column: 3
    }),
  ];
 currentUser: any;
  // direction = D;

  constructor(
    private filterService: FilterService,  
    private serviceService: ServiceService,
    private directionService: DirectionService,
    private departementService: DepartementService,
    private tokenService: TokenStorageService
  ) {
    this.onFilter(this.event);
  }

  ngOnInit() {
    this.getFilterData();
    this.initializeCharts();
  }

  /**
   * Initialize chart configurations
   */
  private initializeCharts() {
    // Gender chart configuration will be set when data is loaded
    this.genderChart = {
      series: [this.homme, this.femme],
      chart: {
        type: 'donut',
        height: 280
      },
      labels: ['Homme', 'Femme'],
      colors: ['#3b82f6', '#ec4899'],
      legend: {
        show: true,
        position: 'bottom',
        horizontalAlign: 'center'
      },
      dataLabels: {
        enabled: true
      },
      plotOptions: {
        pie: {
          donut: {
            size: '65%'
          }
        }
      }
    };

    // Contract chart configuration
    this.contractChart = {
      series: [this.cdi, this.cdd, this.stageE, this.stageP, this.consultant, this.preE, this.appui],
      chart: {
        type: 'pie',
        height: 280
      },
      labels: ['CDI', 'CDD', 'Stage Emploi', 'Stage Pro', 'Consultant', 'Pré-emploi', 'Appui'],
      colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16'],
      legend: {
        show: true,
        position: 'bottom',
        horizontalAlign: 'center'
      },
      dataLabels: {
        enabled: true,
        style: {
          fontSize: '12px'
        }
      }
    };
  }

  /**
   * Get filter data from services
   */
  getFilterData() {
    // Load directions
    this.directionService.index(null).subscribe(res => {
      this.directionsData = res;
      this.directions = [];
      for (const key in res) {
        this.directions.push({
          key: this.directionsData[key].id,
          value: this.directionsData[key].libelle
        });
      }
    });

    // Load departments
    this.departementService.getDtz(null, null).subscribe(res => {
      this.departements = res;
      this.dtz = [];
      for (const key in this.departements) {
        this.dtz.push({
          key: this.departements[key].id,
          value: this.departements[key].libelle
        });
      }
    });

    // Load services
    this.serviceService.index(null, null, null).subscribe(data => {
      this.services = [];           
      for (const key in data) {
        this.services.push({
          key: data[key].id,
          value: data[key].libelle
        });
      }
    });
  }

  /**
   * Handle filter events
   */
  onFilter($event: any) {
    this.type = $event.type;
    this.resetData();
    
    this.filterService.dashboard($event, 'rh', this.currentUser?.agent).subscribe(
      res => {
        this.widget = res.widget;
        this.updateStatistics(res);
        this.updateCharts();
        
        // Handle specific type filtering
        switch(this.type) {
          case 'TOUT':
            // All data is already loaded
            break;
          case 'AGENT':
            // Agent specific logic
            break;
          case 'MISSION':
            // Mission specific logic
            break;
          case 'EXPLICATION':
            // Explanation specific logic
            break;
          case 'CONGES':
            // Leave specific logic
            break;
          case 'ABSENCE':
            // Absence specific logic
            break;
        }
      }, 
      err => {
        console.error('Error loading dashboard data:', err);
      }
    );
  }

  /**
   * Reset all data variables
   */
  private resetData() {
    this.agentA = [];
    this.agentE = [];
    this.homme = 0;
    this.femme = 0;
    this.cdd = 0;
    this.cdi = 0;
    this.stageE = 0;
    this.stageP = 0;
    this.consultant = 0;
    this.preE = 0;
    this.appui = 0;
  }

  /**
   * Update statistics from API response
   */
  private updateStatistics(res: any) {
    if (res.widget) {
      this.homme = res.widget.agent?.mas || 0;
      this.femme = res.widget.agent?.fem || 0;
      this.cdd = res.widget.contrat?.cdd || 0;
      this.cdi = res.widget.contrat?.cdi || 0;
      this.stageE = res.widget.contrat?.stageE || 0;
      this.stageP = res.widget.contrat?.stageP || 0;
      this.consultant = res.widget.contrat?.consultant || 0;
      this.preE = res.widget.contrat?.preemploi || 0;
      this.appui = res.widget.contrat?.appui || 0;
    }
    
    if (res.listing) {
      this.agentA = res.listing.agentA || [];
      this.agentE = res.listing.agentE || [];
    }
  }

  /**
   * Update chart data
   */
  private updateCharts() {
    // Update gender chart
    this.genderChart = {
      ...this.genderChart,
      series: [this.homme, this.femme]
    };

    // Update contract chart
    this.contractChart = {
      ...this.contractChart,
      series: [this.cdi, this.cdd, this.stageE, this.stageP, this.consultant, this.preE, this.appui]
    };
  }

  /**
   * Handle type change events
   */
  onChangeLoad($event: string) {
    this.type = $event;
    
    // Update form configuration based on type
    switch($event) {
      case 'TOUT':
        this.configureFormForAll();
        break;
      case 'AGENT':
        this.configureFormForAgent();
        break;
      case 'MISSION':
        this.configureFormForMission();
        break;
      case 'EXPLICATION':
        this.configureFormForExplanation();
        break;
      case 'ABSENCE':
        this.configureFormForAbsence();
        break;
      default:
        this.configureFormForAll();
        break;
    }
  }

  /**
   * Configure form for 'TOUT' type
   */
  private configureFormForAll() {
    this.etatTitle = 'Etat';
    this.categorieTitle = 'Categorie';
    this.nameTitle = 'Agent';
    this.labelTitle = 'Direction';
    this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'EN ATTENTE', value: 'ATTENTE' },
      { label: 'VALIDE', value: 'VALIDE' },
      { label: 'EN COURS', value: 'EN COURS' },
      { label: 'REJETE', value: 'REJETE' },
      { label: 'REVISION', value: 'REVISION' },
      { label: 'TERMINER', value: 'TERMINER' }
    ];
    
    this.categorieRow = [
      { label: 'PLANIFIEE', value: 'PLANIFIE' },
      { label: 'Non planifié', value: 'SPONTANEE' }
    ];
  }

  /**
   * Configure form for 'AGENT' type
   */
  private configureFormForAgent() {
    this.nameTitle = 'Agent';
    this.labelTitle = 'Direction';
    this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
  }

  /**
   * Configure form for 'MISSION' type
   */
  private configureFormForMission() {
    this.nameTitle = 'Agent';
    this.etatTitle = 'Etat';
    this.categorieTitle = 'Categorie';
    this.labelTitle = 'Direction';
    this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'EN ATTENTE', value: 'ATTENTE' },
      { label: 'VALIDE', value: 'VALIDE' },
      { label: 'EN COURS', value: 'EN COURS' },
      { label: 'REJETE', value: 'REJETE' },
      { label: 'REVISION', value: 'REVISION' },
      { label: 'TERMINER', value: 'TERMINER' }
    ];
    
    this.categorieRow = [
      { label: 'PLANIFIEE', value: 'PLANIFIE' },
      { label: 'Non planifié', value: 'SPONTANEE' }
    ];
  }

  /**
   * Configure form for 'EXPLICATION' type
   */
  private configureFormForExplanation() {
    this.nameTitle = 'Agent';
    this.etatTitle = 'Etat';
    this.categorieTitle = 'Categorie';
    this.labelTitle = 'Direction';
    this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'EN ATTENTE', value: 'ATTENTE' },
      { label: 'VALIDE', value: 'VALIDE' },
      { label: 'EN COURS', value: 'EN COURS' },
      { label: 'REJETE', value: 'REJETE' },
      { label: 'REVISION', value: 'REVISION' },
      { label: 'TERMINER', value: 'TERMINER' }
    ];
    
    this.categorieRow = [
      { label: 'PLANIFIEE', value: 'PLANIFIE' },
      { label: 'Non planifié', value: 'SPONTANEE' }
    ];
  }

  /**
   * Configure form for 'ABSENCE' type
   */
  private configureFormForAbsence() {
    this.nameTitle = 'Agent';
    this.etatTitle = 'Etat';
    this.categorieTitle = 'Categorie';
    this.labelTitle = 'Direction';
    this.autreTitle = 'Service';
    this.label = true;
    this.autre = true;
    this.visible = true;
    
    this.etatRow = [
      { label: 'EN ATTENTE', value: 'ATTENTE' },
      { label: 'VALIDE', value: 'VALIDE' },
      { label: 'EN COURS', value: 'EN COURS' },
      { label: 'REJETE', value: 'REJETE' },
      { label: 'REVISION', value: 'REVISION' },
      { label: 'TERMINER', value: 'TERMINER' }
    ];
    
    this.categorieRow = [
      { label: 'PLANIFIEE', value: 'PLANIFIE' },
      { label: 'Non planifié', value: 'SPONTANEE' }
    ];
  }
}
