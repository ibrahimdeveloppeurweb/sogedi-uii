import { Component, OnInit } from '@angular/core';
import { AlerteZone, AlerteZoneDashboard, AlerteZoneFilters } from '@core/models/alerte-zone/alerte-zone';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { FilterService } from '@core/services/other/filter.service';
import { FormField } from '@shared/components/search/search.component';

@Component({
  selector: 'app-alerte-zone-dashboard',
  templateUrl: './alerte-zone-dashboard.component.html',
  styleUrl: './alerte-zone-dashboard.component.scss'
})
export class AlerteZoneDashboardComponent implements OnInit {

  // Filter and form variables
  filter: any;
  type: string = 'ALERTE';
  widget: any;

  dashboardData: AlerteZoneDashboard;

  visible: boolean = false;

  zones = [];
  entreprises = [];
  niveauxGravite = [];
  etatsAlerte = [];

  // Data arrays
  alertes: AlerteZone[] = [];
  alertesActives: AlerteZone[] = [];
  alertesUrgentes: AlerteZone[] = [];

  option = {
    startVal: 0,
    useEasing: true,
    duration: 2,
    decimalPlaces: 0,
  };

  // Default filter event
  event = {
    zoneUuid: null,
    entrepriseUuid: null,
    niveauGravite: null,
    etat: null,
    dateDebut: null,
    dateFin: null,
    count: 50,
    type: "ALERTE",
    uuid: null
  };

  // Form configuration
  userTitle = 'Crée le';
  etatTitle = 'État';
  niveauTitle = 'Niveau de gravité';
  zoneTitle: string = "Zone industrielle";
  entrepriseTitle: string = "Entreprise";
  autreTitle = 'Période';
  label = true;
  autre = true;

  // Dropdown options
  countRow = [
    { key: "0", value: "Tout" },
    { key: "10", value: "10" },
    { key: "25", value: "25" },
    { key: "50", value: "50" },
    { key: "100", value: "100" },
    { key: "200", value: "200" }
  ];

  etatRow = [
    { label: 'EN COURS', value: 'En cours' },
    { label: 'EN ATTENTE', value: 'En attente' },
    { label: 'TRAITÉ', value: 'Traité' }
  ];

  niveauGraviteRow = [
    { label: 'MINEUR', value: 'Mineur' },
    { label: 'MODÉRÉ', value: 'Modéré' },
    { label: 'GRAVE', value: 'Grave' },
    { label: 'CRITIQUE', value: 'Critique' }
  ];

  periodeRow = [
    { label: 'AUJOURD\'HUI', value: 'jour' },
    { label: 'CETTE SEMAINE', value: 'semaine' },
    { label: 'CE MOIS', value: 'mois' },
    { label: 'CETTE ANNÉE', value: 'annee' }
  ];

  constructor(
    private filterService: FilterService,
    private alerteZoneService: AlerteZoneService
  ) {
  }

  ngOnInit(): void {
    // Chargement des données de filtre au chargement de la page
    this.getFilterData();
    // Appel de la méthode onFilter pour charger les informations au chargement de la page
    this.onFilter(this.event);
  }

  /**
   * Get filter data from services
   */
  getFilterData() {
    // Chargement des données de filtrage
    this.alerteZoneService.getFilterData().subscribe(data => {
      if (data.zones) {
        this.zones = data.zones.map(zone => ({
          key: zone.uuid,
          value: zone.libelle
        }));
      }

      if (data.entreprises) {
        this.entreprises = data.entreprises.map(entreprise => ({
          key: entreprise.uuid,
          value: entreprise.raison_sociale
        }));
      }
    });

    // Chargement des alertes au chargement de la page
    this.alerteZoneService.index().subscribe(data => {
      this.alertes = [];
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          this.alertes.push(data[key]);
        }
      }
    });

    // Chargement des alertes actives
    this.alerteZoneService.getAlertesActives().subscribe(data => {
      this.alertesActives = data;
    });

    // Chargement des alertes urgentes
    // this.alerteZoneService.getAlertesUrgentes().subscribe(data => {
    //   this.alertesUrgentes = data;
    // });
  }

  typeRow = [
    { label: 'ALERTE', value: 'ALERTE' },
    { label: 'ACTIVES', value: 'ACTIVES' },
    { label: 'URGENCES', value: 'URGENCES' },
    { label: 'CARTE', value: 'CARTE' },
    { label: 'STATISTIQUES', value: 'STATISTIQUES' }
  ];

  /**
   * Handle filter events
   */
  onFilter($event: any) {
    this.type = $event.type;
    
    // Appel du service pour charger les informations du dashboard
    this.alerteZoneService.getDashboard().subscribe(res => {
      if (res) {
        console.log("data widget:", res);
        this.widget = res;
        this.dashboardData = res;
      }
      
      // Gestion du filtrage spécifique selon le type sélectionné
      switch(this.type) {
        case 'ALERTE':
          this.loadAllAlertes($event);
          break;
        case 'ACTIVES':
          this.loadAlertesActives();
          break;
        case 'URGENCES':
          this.loadAlertesUrgences();
          break;
        case 'CARTE':
          this.loadCarteData();
          break;
        case 'STATISTIQUES':
          this.loadStatistiques();
          break;
      }
      console.log("data widget:", this.widget);
    });
  }

  /**
   * Load all alertes with filters
   */
  private loadAllAlertes(filters: any) {
    const alerteFilters: AlerteZoneFilters = {
      zoneUuid: filters.zoneUuid,
      entrepriseUuid: filters.entrepriseUuid,
      niveauGravite: filters.niveauGravite,
      etat: filters.etat,
      dateDebut: filters.dateDebut,
      dateFin: filters.dateFin,
      limit: filters.count || 50
    };

    this.alerteZoneService.index(alerteFilters).subscribe(data => {
      this.alertes = data;
    });
  }

  /**
   * Load active alertes
   */
  private loadAlertesActives() {
    this.alerteZoneService.getAlertesActives().subscribe(data => {
      this.alertesActives = data;
    });
  }

  /**
   * Load urgent alertes
   */
  private loadAlertesUrgences() {
    this.alerteZoneService.getAlertesUrgences().subscribe(data => {
      this.alertesUrgentes = data;
    });
  }

  /**
   * Load carte data
   */
  private loadCarteData() {
    this.alerteZoneService.getMarkersCarte().subscribe(data => {
      // Implement map logic here
      console.log('Markers pour carte:', data);
    });
  }

  /**
   * Load statistiques
   */
  private loadStatistiques() {
    this.alerteZoneService.getStatistiques().subscribe(data => {
      // Implement statistics logic here
      console.log('Statistiques:', data);
    });
  }

  /**
   * Handle type change events
   */
  onChangeLoad($event: string) {
    this.type = $event;
    
    // Update form configuration based on type
    switch($event) {
      case 'ALERTE':
        this.configureFormForAlerte();
        break;
      case 'ACTIVES':
        this.configureFormForActives();
        break;
      case 'URGENCES':
        this.configureFormForUrgences();
        break;
      case 'CARTE':
        this.configureFormForCarte();
        break;
      case 'STATISTIQUES':
        this.configureFormForStatistiques();
        break;
      default:
        this.configureFormForAlerte();
        break;
    }
  }

  /**
   * Configure form for 'ALERTE' type
   */
  private configureFormForAlerte() {
    this.zoneTitle = 'Zone industrielle';
    this.entrepriseTitle = 'Entreprise';
    this.etatTitle = 'État';
    this.niveauTitle = 'Niveau de gravité';
    this.label = true;
    this.autre = true;
    this.visible = true;
  }

  /**
   * Configure form for 'ACTIVES' type
   */
  private configureFormForActives() {
    this.zoneTitle = 'Zone industrielle';
    this.entrepriseTitle = 'Entreprise';
    this.niveauTitle = 'Niveau de gravité';
    this.label = true;
    this.autre = true;
    this.visible = true;

    this.etatRow = [
      { label: 'EN COURS', value: 'En cours' },
      { label: 'EN ATTENTE', value: 'En attente' }
    ];
  }

  /**
   * Configure form for 'URGENCES' type
   */
  private configureFormForUrgences() {
    this.zoneTitle = 'Zone industrielle';
    this.entrepriseTitle = 'Entreprise';
    this.label = true;
    this.autre = true;
    this.visible = true;

    this.niveauGraviteRow = [
      { label: 'GRAVE', value: 'Grave' },
      { label: 'CRITIQUE', value: 'Critique' }
    ];
  }

  /**
   * Configure form for 'CARTE' type
   */
  private configureFormForCarte() {
    this.zoneTitle = 'Zone industrielle';
    this.niveauTitle = 'Niveau de gravité';
    this.label = true;
    this.autre = false;
    this.visible = true;
  }

  /**
   * Configure form for 'STATISTIQUES' type
   */
  private configureFormForStatistiques() {
    this.autreTitle = 'Période';
    this.label = false;
    this.autre = true;
    this.visible = true;
  }

  /**
   * Reset all data variables
   */
  private resetData() {
    this.alertes = [];
    this.alertesActives = [];
    this.alertesUrgentes = [];
  }

  /**
   * Update statistics from API response
   */
  private updateStatistics(res: any) {
    if (res.data) {
      this.dashboardData = res.data;
    }
  }

  /**
   * Get niveau gravite color
   */
  getNiveauGraviteColor(niveau: string): string {
    const colors = {
      'Mineur': '#28a745',
      'Modéré': '#ffc107',
      'Grave': '#fd7e14',
      'Critique': '#dc3545'
    };
    return colors[niveau] || '#6c757d';
  }

  /**
   * Get etat color
   */
  getEtatColor(etat: string): string {
    const colors = {
      'En cours': '#007bff',
      'En attente': '#6c757d',
      'Traité': '#28a745'
    };
    return colors[etat] || '#6c757d';
  }

  /**
   * Format time ago
   */
  getTempsEcoule(dateCreation: string): string {
    if (!dateCreation) return '';
    
    const now = new Date();
    const creation = new Date(dateCreation);
    const diffMs = now.getTime() - creation.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffMinutes < 1) {
      return 'À l\'instant';
    } else if (diffMinutes < 60) {
      return `Il y a ${diffMinutes} min`;
    } else if (diffMinutes < 1440) { // 24h
      const hours = Math.floor(diffMinutes / 60);
      return `Il y a ${hours}h`;
    } else {
      const days = Math.floor(diffMinutes / 1440);
      return `Il y a ${days}j`;
    }
  }

  /**
   * Actions on alerts
   */
  marquerEnCours(uuid: string) {
    this.alerteZoneService.marquerEnCours(uuid).subscribe(
      response => {
        console.log('Alerte marquée en cours:', response);
        this.onFilter(this.event); // Refresh data
      },
      error => {
        console.error('Erreur:', error);
      }
    );
  }

  traiterAlerte(uuid: string) {
    this.alerteZoneService.traiter(uuid).subscribe(
      response => {
        console.log('Alerte traitée:', response);
        this.onFilter(this.event); // Refresh data
      },
      error => {
        console.error('Erreur:', error);
      }
    );
  }

  escaladerAlerte(uuid: string) {
    this.alerteZoneService.escalader(uuid, 'Escalade vers direction SOGEDI').subscribe(
      response => {
        console.log('Alerte escaladée:', response);
        this.onFilter(this.event); // Refresh data
      },
      error => {
        console.error('Erreur:', error);
      }
    );
  }

  // Breadcrumb items
  breadCrumbItems: Array<{}> = [
    { label: 'Dashboards', active: true },
    { label: 'ALERTES SOGEDI', active: true }
  ];

  // Form inputs configuration
  inputs: FormField<string>[] = [
    // Filtres pour ALERTE
    new FormField<string>({
      controlType: "dropdown",
      key: "zoneUuid",
      label: "Zone industrielle",
      top: true,
      options: this.zones,
      groups: ["ALERTE", "ACTIVES", "URGENCES", "CARTE"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "entrepriseUuid",
      label: "Entreprise",
      top: true,
      options: this.entreprises,
      groups: ["ALERTE", "ACTIVES", "URGENCES"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "niveauGravite",
      label: "Niveau de gravité",
      top: true,
      options: this.niveauGraviteRow.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["ALERTE", "ACTIVES", "URGENCES", "CARTE"],
      column: 3
    }),

    new FormField<string>({
      controlType: "dropdown",
      key: "etat",
      label: "État",
      top: true,
      options: this.etatRow.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["ALERTE"],
      column: 3
    }),

    // Filtre période pour STATISTIQUES
    new FormField<string>({
      controlType: "dropdown",
      key: "periode",
      label: "Période",
      top: true,
      options: this.periodeRow.map(({ label, value }) => ({ key: value, value: label })),
      groups: ["STATISTIQUES"],
      column: 3
    }),

    // Filtres communs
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
      key: 'dateDebut',
      type: 'date',
      label: 'Date de début',
      groups: ['ALL'],
      top: false,
      column: 3
    }),

    new FormField<string>({
      controlType: "textbox",
      key: 'dateFin',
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