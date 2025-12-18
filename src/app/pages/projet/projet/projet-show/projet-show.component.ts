import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import Swal from 'sweetalert2';
import { NgbModal, NgbOffcanvas } from '@ng-bootstrap/ng-bootstrap';

import { Projet } from '@core/models/projet/projet';
import { GlobalComponent } from 'src/app/global-component';
import { MembreService } from '@core/services/projet/membre.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DIRECTION, ETAT_PROJET, NATURE_TRAVAUX, truncated, TYPE_PROJET } from '@core/helpers/functions';
import { MembreProjetAddComponent } from '@pages/projet/membre-projet/membre-projet-add/membre-projet-add.component';
import { from, of } from 'rxjs';
import { concatMap, delay, mergeMap } from "rxjs/operators";
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { Mission } from '@core/models/rh/mission';
import { MissionService } from '@core/services/rh/mission.service';
import { DecompteZero } from '@core/models/projet/decompte-zero';
import { DecompteService } from '@core/services/projet/decompte.service';
import { DecompteZeroAddComponent } from '@pages/projet/decompte/decompte-zero-add/decompte-zero-add.component';
import { ExtraConfigService } from '@core/helpers/extra.service';
import { ProjectNature } from '@core/enums/project.enum';

@Component({
  selector: 'app-projet-show',
  templateUrl: './projet-show.component.html',
  styleUrl: './projet-show.component.scss'
})
export class ProjetShowComponent implements OnInit {
  projet: Projet;
  contrats: ContratMarche[] = [];
  missions: Mission[] = [];
  decompteszero: DecompteZero[] = [];
  membreInterns: any[] = [];
  isLoading: boolean = false;
  isCompated: boolean = false;
  breadCrumbItems!: Array<{}>;
  theming = GlobalComponent.theming;
  currency = GlobalComponent.currency;
  selectedTabs: string = 'DASHBOARD';

  truncated = truncated;
  DIRECTION = DIRECTION;
  TYPE_PROJET = TYPE_PROJET;
  ETAT_PROJET = ETAT_PROJET;
  NATURE_TRAVAUX = NATURE_TRAVAUX;
  

  datas = [];
  mapData = [];
  travelMode = google.maps.TravelMode.DRIVING;
  zoom: number = 13;
  center: google.maps.LatLngLiteral = { lat: 5.348, lng: -4.008 }; // centre par défaut
  directionsService = new google.maps.DirectionsService();
  markerOptions = {
    origin: {
      draggable: false,
      title: 'DEPART',
      label: { color: 'white', text: 'D' }
    },
    destination: {
      draggable: false,
      label: { color: 'white', text: 'F' }
    }
  };

  tauxWidgets: any[] = [];
  firstWidgets: any[] = [];
  rapportWidgets: any[] = [];
  travauxWidgets: any[] = [];
  incidentWigets: any[] = [];
  impactSoccialWigets: any[] = [];
  reunionVisiteAccidentAvenantWigets: any[] = [];

  totalJeuneE = 0;
  totalVieuxE = 0;
  totalEmplois = 0;
  totalJeuneI = 0;
  totalJeuneNI = 0;
  totalVieuxI = 0;
  totalVieuxNI = 0;
  totalOuvrier = 0;
  totalEmploisI = 0;
  totalEmploisNI = 0;
  totalEmploisDirect = 0;
  totalEmploisIndirect = 0;
  totalEmploisFemininI = 0;
  totalEmploisMasculinI = 0;
  totalEmploisFemininNI = 0;
  totalEmploisMasculinNI = 0;
  nbrJeuneIvoirienEmployeH = 0;
  nbrVieuxIvoirienEmployeH = 0;
  nbrJeuneIvoirienEmployeF = 0;
  nbrVieuxIvoirienEmployeF = 0;
  nbrJeuneNonIvoirienEmployeF = 0;
  nbrVieuxNonIvoirienEmployeF = 0;
  nbrJeuneNonIvoirienEmployeH = 0;
  nbrVieuxNonIvoirienEmployeH = 0;
  arrayNationauxFeminin = [];
  arrayNationauxMasculin = [];
  arrayNonNationauxFeminin = [];
  arrayNonNationauxMasculin = [];


  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private membreService: MembreService,
    private contratService: ContratMarcheService,
    private decompteService: DecompteService,
    private projetService: ProjetService,
    private offcanvasService: NgbOffcanvas,
    private missionService: MissionService,
    private uploadService: FolderUploadService,
    private extraConfigService: ExtraConfigService,
  ) {}

  ngOnInit(): void {
    this.getProjet();
    this.getDashbordDatas();
    this.getBreadCrumbItems();
    this.getContrat();
    this.getMission();
    this.getdecompteZero();

    this.extraConfigService.compactMenu$.subscribe((compact: boolean) => {
      this.isCompated = compact;
    });
  }

  goBack() {
    this.location.back()
  }

  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Projets', active: true },
      { label: 'Détails', active: true }
    ];
  }

  onSelectTab($event) {
    this.selectedTabs = $event;
  }

  onGetTabMenus() {
    return [
      { id: 'DASHBOARD', label: "Tableau de bord", icon: 'ri-pie-chart-line', itemCount: 0 },
      { id: 'PRESENTATION', label: "Présentation du projet", icon: 'ri-file-list-3-line', itemCount: 0 },
      { id: 'CHANTIER', label: "Préparation chantiers", icon: 'ri-layout-grid-fill mr-1', itemCount: 0},
      { id: 'SUIVI', label: "Suivi contrôle technique", icon: 'ph-presentation-chart', itemCount: 0 },
      { id: 'CONTRAT', label: 'Contrats', icon: 'ri-file-copy-2-line', itemCount: 0},
      { id: 'ATTACHEMENT', label: 'Attachement', icon: 'ri-file-list-3-line', itemCount: 0},
      { id: 'DECOMPTE', label: 'Décomptes', icon: 'ri-bill-line', itemCount: 0},
      { id: 'DECOMPTE_Z', label: 'Décomptes Zero', icon: 'ri-bill-fill', itemCount: 0},
      { id: 'DOSSIER', label: 'Dossiers Paiement', icon: 'ri-folder-4-line', itemCount: 0},
      { id: 'EVALUATION', label: 'Evaluation', icon: 'ri-star-line', itemCount: 0, disabled: this.canEvaluate(this.projet)},
      { id: 'OS', label: 'Ordres de services', icon: 'ri-information-line', itemCount: 0},
      { id: 'IMPACT', label: 'Impact social', icon: 'ri-file-list-3-line', itemCount: 0},
      { id: 'MISSION', label: 'Missions', icon: 'ri-file-list-3-line', itemCount: 0},
      { id: 'DOCUMENT', label: 'Documents', icon: 'ri-folders-line', itemCount: 0},


      // { id: 'DASHBOARD', label: "Tableau de bord", icon: 'ri-pie-chart-line', itemCount: 0 },
      // { id: 'PRESENTATION', label: "Présentation du projet", icon: 'ri-file-list-3-line', itemCount: 0 },
      // { id: 'CHANTIER', label: "Préparation chantiers", icon: 'ri-layout-grid-fill mr-1', itemCount: 0},
      // { id: 'SUIVI', label: "Suivi contrôle technique", icon: 'ph-presentation-chart', itemCount: 0 },
      // { id: 'CONTRAT', label: 'Contrats', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'RISQUE', label: 'Risques', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'ATTACHEMENT', label: 'Attachement', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'DECOMPTE', label: 'Décomptes', icon: 'ri-bill-line me-1', itemCount: 0},
      // { id: 'DECOMPTE_Z', label: 'Décomptes Zero', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'CAUTION', label: 'Cautions', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'ACCCORD', label: 'Accord de financement', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'DOSSIER', label: 'Dossiers Paiement', icon: 'ri-folder-4-line', itemCount: 0},
      // { id: 'EVALUATION', label: 'Evaluation', icon: 'ri-star-line', itemCount: 0, disabled: this.canEvaluate(this.projet)},
      // { id: 'HISTORIQUE', label: "Historique taux d'execution physique", icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'OS', label: 'Ordres de services', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'IMPACT', label: 'Impact social', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'MISSION', label: 'Missions', icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'BORDEREAU', label: "Bordereau d'envoi de document", icon: 'ri-file-list-3-line', itemCount: 0},
      // { id: 'DOC', label: 'Documents', icon: 'ri-file-list-3-line', itemCount: 0},
    ]
  }

  getProjet() {
    this.isLoading = true;
    this.projetService.show(this.route.snapshot.params['id']).subscribe((res:any) => {
      if(res) {
        this.projet = res.data;
        this.isLoading = false;
        this.getDashbordDatas(this.projet);
        this.projetService.setProjet(this.projet);
        this.onLoadTraceProjet(this.projet);

        this.membreInterns = this.projet.membres.filter(item => item.type === "INTERNE");
      }
    }, (error) => {this.isLoading = false;}, 
    () => {this.isLoading = false;})
  }

  canEvaluate(projet: Projet) {
    return projet ? projet?.nouveau == "NON" && projet?.type == "ROUTE" &&
      Object.values(ProjectNature).indexOf(
        projet.nature as ProjectNature
      ) >= 0
      : false
    ;
  }

  getContrat() {
    this.contrats = [];
    this.isLoading = true;
    this.contratService.index().subscribe((res)=>
    {
      if(res) {
        this.contrats = res;
        console.log(res)
        this.isLoading = false;
      } 
    }, error => { }); 
  }

  getMission() {
    this.missions= [];
    this.isLoading = true;
    this.missionService.index().subscribe((res)=>
      { 
        if(res) {
          this.missions= res;
          console.log(res)
          this.isLoading= false;
        }
      }
    )
  }

  getdecompteZero() {
    this.decompteszero= [];
    this.isLoading = true;
    this.decompteService.index().subscribe((res)=>
      { 
        if(res) {
          this.decompteszero= res;
          console.log(res)
          this.isLoading= false;
        }
      }
    )
  }
  
  onLoadTraceProjet(projet: any) {
    projet.traces.forEach(item => {
      item.options.forEach(row => {
        const data = {
          origin: { lat: row.departLat, lng: row.departLng },
          destination: { lat: row.arriveLat, lng: row.arriveLng },
          lieuDepart: row.depart,
          lieuArrive: row.arrive,
          distance: row.distance,
          directions: null, // sera rempli après appel API Directions
          renderOptions: {
            suppressMarkers: true,
            polylineOptions: {
              strokeColor:
                projet.categorie === 'TERRE'
                  ? '#fd7e14'
                  : projet.categorie === 'BITUME'
                  ? '#ffc107'
                  : projet.categorie === 'ART'
                  ? '#6c757d'
                  : projet.categorie === 'VOIRIE'
                  ? '#17a2b8'
                  : '#20c997'
            }
          }
        };
        this.datas.push(data);
      });
    });
    this.getLoadRoutes();
  }

  getLoadRoutes() {
    of(this.datas)
      .pipe(
        mergeMap(x => from(x)),
        concatMap(x =>
          of(x).pipe(delay(500)) // délai pour charger progressivement
        )
      )
      .subscribe(res => {
        this.directionsService.route(
          {
            origin: res.origin,
            destination: res.destination,
            travelMode: this.travelMode
          },
          (result, status) => {
            if (status === google.maps.DirectionsStatus.OK) {
              res.directions = result;
              this.mapData.push(res);
            } else {
              console.error('Directions request failed due to ', status);
            }
          }
        );
      });
  }

  getDashbordDatas(projet?:Projet) {
    let rapportB: number = 0;
    let rapportA: number = 0;
    let rapportN: number = 0;
    let rapportV: number = 0;

    let reunionNbre: number = 0;
    let reunionEc: number = 0;
    let reunionTe: number = 0;
    let visiteNbre: number = 0;
    let visiteEc: number = 0;
    let visiteTe: number = 0;
    let nbrPvReunion: number = 0;
    let nbrPvVisite: number = 0;

    rapportB = projet?.rapports.filter(item => { return item.typeEnregistrement === 'BROUILLON' }).length;
    rapportA = projet?.rapports.filter(item => { return item.typeEnregistrement === 'TERMINE' }).length;
    rapportN = projet?.rapports.filter(item => { return item.validate === 'BROUILLON' }).length;
    rapportV = projet?.rapports.filter(item => { return item.etatCourant && item.etatCourant.etat === 'VALIDE' }).length;

    reunionNbre = projet?.reunions.length;
    reunionEc = projet?.reunions.filter(item => item.etat === 'EN COURS').length;
    reunionTe = projet?.reunions.filter(item => item.etat === 'TERMINE').length;

    visiteNbre = projet?.visiteChantiers.length;
    visiteEc = projet?.visiteChantiers.filter(item => item.etat === 'EN COURS').length;
    visiteTe = projet?.visiteChantiers.filter(item => item.etat === 'TERMINE').length;
    
    nbrPvReunion = projet?.pvExecutions.filter(item => item.type === 'REUNION').length;
    nbrPvVisite = projet?.pvExecutions.filter(item => item.type === 'VISITE').length;

    // ------------- IMPACT SOCIAL -------------
    const impacts = this.projet?.impactSocials ?? [];
    const lastImpacts = impacts[impacts?.length - 1]
    const arrayEmploisDirect = lastImpacts?.emplois.filter(item => { return item.typeE === "EMPLOIS DIRECT" });
    const arrayEmploisIndirect = lastImpacts?.emplois.filter(item => { return item.typeE === "EMPLOIS INDIRECT" });
    const emploisDirectH = arrayEmploisDirect?.filter(item => { return item.genre === "M" });
    const emploisDirectF = arrayEmploisDirect?.filter(item => { return item.genre === "F" });
    const emploisIndirectH = arrayEmploisIndirect?.filter(item => { return item.genre === "M" });
    const emploisIndirectF = arrayEmploisIndirect?.filter(item => { return item.genre === "F" });

    let nombreJeune = 0;
    let nombreVieux = 0;


    lastImpacts?.emplois.forEach(item => {
      nombreJeune += item?.nombreJeune;
      nombreVieux += item?.nombreVieux;
    })
    const totalOuvrier = nombreJeune + nombreVieux;
    const listEmploisDirect = lastImpacts?.emplois.filter(item => { return item.typeE === "EMPLOIS DIRECT" });
    const listEmploisIndirect = lastImpacts?.emplois.filter(item => { return item.typeE === "EMPLOIS INDIRECT" });
    const totalEmploisDirect = listEmploisDirect?.length;
    const totalEmploisIndirect = listEmploisIndirect?.length;

    this.arrayNationauxMasculin = lastImpacts?.emplois.filter(item => { return item.typeO === "NATIONAUX" && item.genre === "M" })
    this.arrayNationauxMasculin?.forEach(item => {
      this.nbrJeuneIvoirienEmployeH += item?.nombreJeune;
      this.nbrVieuxIvoirienEmployeH += item?.nombreVieux;
    })
    this.arrayNonNationauxMasculin = lastImpacts?.emplois.filter(item => { return item.typeO === "NON NATIONAUX" && item.genre === "M" })
    this.arrayNonNationauxMasculin?.forEach(item => {
      this.nbrJeuneNonIvoirienEmployeH += item?.nombreJeune;
      this.nbrVieuxNonIvoirienEmployeH += item?.nombreVieux;
    })
    this.arrayNationauxFeminin = lastImpacts?.emplois.filter(item => { return item.typeO === "NATIONAUX" && item.genre === "F" })
    this.arrayNationauxFeminin?.forEach(item => {
      this.nbrJeuneIvoirienEmployeF += item?.nombreJeune;
      this.nbrVieuxIvoirienEmployeF += item?.nombreVieux;
    })
    this.arrayNonNationauxFeminin = lastImpacts?.emplois.filter(item => { return item.typeO === "NON NATIONAUX" && item.genre === "F" })
    this.arrayNonNationauxFeminin?.forEach(item => {
      this.nbrJeuneNonIvoirienEmployeF += item?.nombreJeune;
      this.nbrVieuxNonIvoirienEmployeF += item?.nombreVieux;
    })


    this.totalEmploisMasculinI = this.nbrJeuneIvoirienEmployeH + this.nbrVieuxIvoirienEmployeH;
    this.totalEmploisMasculinNI = this.nbrJeuneNonIvoirienEmployeH + this.nbrVieuxNonIvoirienEmployeH;
    this.totalEmploisFemininI = this.nbrJeuneIvoirienEmployeF + this.nbrVieuxIvoirienEmployeF;
    this.totalEmploisFemininNI = this.nbrJeuneNonIvoirienEmployeF + this.nbrJeuneNonIvoirienEmployeF;
    this.totalJeuneI = this.nbrJeuneIvoirienEmployeH + this.nbrJeuneIvoirienEmployeF;
    this.totalJeuneNI = this.nbrJeuneNonIvoirienEmployeH + this.nbrJeuneNonIvoirienEmployeF;
    this.totalVieuxI = this.nbrVieuxIvoirienEmployeH + this.nbrVieuxIvoirienEmployeF;
    this.totalVieuxNI = this.nbrVieuxNonIvoirienEmployeH + this.nbrJeuneNonIvoirienEmployeF;
    this.totalEmploisI = this.totalEmploisMasculinI + this.totalEmploisFemininI;
    this.totalEmploisNI = this.totalEmploisMasculinNI + this.totalEmploisFemininNI;
    this.totalJeuneE = this.totalJeuneI + this.totalJeuneNI;
    this.totalVieuxE = this.totalVieuxI + this.totalVieuxNI;
    this.totalEmplois = this.totalEmploisI + this.totalEmploisNI;

    // Wideget principal
    this.firstWidgets = [
      { 
        id: 'budget', 
        title: 'Montant de base marché', 
        value: projet?.budget ?? 0, 
        icon: 'bi bi-cash-coin', 
        avatarBg: 'primary-subtle', 
        iconColor: 'primary',
        cardBg : 'info',
        isAmount: true 
      },
      { 
        id: 'montantDEP', 
        title: 'Montant payé', 
        value: projet?.montantDEP ?? 0, 
        icon: 'bi bi-cash-coin', 
        avatarBg: 'primary-subtle', 
        iconColor: 'primary', 
        cardBg : 'white',
        isAmount: true 
      },
      { 
        id: 'nbrDP', 
        title: 'Nbre décomptes payés', 
        value: projet?.nbrDP ?? 0, 
        icon: 'ri-line-chart-line', 
        avatarBg: 'success-subtle', 
        iconColor: 'success' ,
        cardBg : 'white'
      },
      { 
        id: 'nbrDE', 
        title: 'Nbre décomptes émis', 
        value: projet?.nbrDE ?? 0, 
        icon: 'ri-line-chart-line', 
        avatarBg: 'warning-subtle', 
        iconColor: 'warning',
        cardBg : 'white',
      },
      { 
        id: 'nbrRisques', 
        title: 'Nbre total de risques', 
        value: projet?.nbrRisques ?? 0, 
        icon: 'ri-alert-line', 
        avatarBg: 'danger-subtle', 
        iconColor: 'danger',
        cardBg : 'white',
      },
    ];

    // Taux d'execution
    this.tauxWidgets = [
      {
        id: 'tauxPReel',
        title: "Taux d'exécution physique",
        value: projet?.tauxPReel ?? 0,
        description: "Le taux est calculé en faisant la moyenne pondérée des taux du dernier constat validé ou du dernier rapport hebdomadaire. Si le constat est plus récent que le rapport, le taux du constat est utilisé plutôt que celui du rapport."
      },
      {
        id: 'tauxFReel',
        title: "Taux d'exécution financier",
        value: projet?.tauxFReel ?? 0,
      },
      {
        id: 'tauxVE',
        title: "Vitesse d'exécution",
        value: projet?.tauxVE ?? 0,
      },
      {
        id: 'tauxCD',
        title: "Taux de consommation de délai",
        value: projet?.tauxCD ?? 0,
      }
    ];

    // Rapports projet
    this.rapportWidgets = [
      {
        id: 'rapportNbre',
        title: "Nombre de rapport projet",
        value: projet?.rapports?.length ?? 0,
        icon: 'ri-file-list-3-line',
        cardBg: 'white',
        avatarBg: 'tertiary',
      },
      {
        id: 'rapportB',
        title: "Rapports brouillons",
        value: rapportB ?? 0,
        icon: 'ri-file-edit-line',
        cardBg: 'white',
        avatarBg: 'warning',
      },
      {
        id: 'rapportA',
        title: "Rapports achevés",
        value: rapportA ?? 0,
        icon: 'ri-file-mark-line',
        cardBg: 'white',
        avatarBg: 'success',
      },
      {
        id: 'rapportN',
        title: "Rapports en attente de validation",
        value: rapportN ?? 0,
        icon: 'ri-file-list-3-line',
        cardBg: 'white',
        avatarBg: 'ternary',
      },
      {
        id: 'rapportV',
        title: "Rapports validés",
        value: rapportV ?? 0,
        icon: 'ri-file-list-3-line',
        cardBg: 'white',
        avatarBg: 'success'
      }
    ]

    //Reunion - Visite - Accident de travail - Avenant
    this.reunionVisiteAccidentAvenantWigets = [
      {
        id: 'avenant',
        datas: [
          { title: "Somme total avenants", value: (projet?.sommeAvenants + projet?.sommeAvenantsET + projet?.sommeAvenantsMC), color: 'primary' },
          { title: "Somme avenants TTC", value: projet?.sommeAvenants ?? 0, color: 'success' },
          { title: "Somme avenants TTC Entrepise de travaux", value: projet?.sommeAvenantsET ?? 0, color: 'info' },
          { title: "Somme avenants TTC Mission de contrôle", value: projet?.sommeAvenantsMC ?? 0, color: 'warning' },
        ]
      },
      {
        id: 'reunion',
        isChartWidget: true,
        series: [reunionNbre, reunionEc, reunionTe],
        labels: [
          `Nombre de reunion chantier <span class="badge bg-secondary-subtle text-secondary ms-1">${reunionNbre}</span>`, 
          `Reunion chantier en cours <span class="badge bg-secondary-subtle text-secondary ms-1">${reunionEc}</span>`, 
          `Reunion chantier terminés <span class="badge bg-secondary-subtle text-secondary ms-1">${reunionTe}</span>`
        ],
        colors: ['#5a58eb', '#179faa', '#2dcb73']
      },
      {
        id: 'visite',
        isChartWidget: true,
        series: [visiteNbre, visiteEc, visiteTe],
        labels: [
          `Nombre de visite chantier <span class="badge bg-secondary-subtle text-secondary ms-1">${visiteNbre}</span>`, 
          `Visite chantier en cours <span class="badge bg-secondary-subtle text-secondary ms-1">${visiteEc}</span>`, 
          `Visite chantier terminés <span class="badge bg-secondary-subtle text-secondary ms-1">${visiteTe}</span>`
        ],
        colors: ['#5a58eb', '#179faa', '#2dcb73']
      },
      {
        id: 'accident',
        isChartWidget: true,
        series: [(projet?.nbrASA + projet?.nbrAA), projet?.nbrASA ?? 0, projet?.nbrAA ?? 0],
        labels: [
          `Nombre total d'accidents de travail <span class="badge bg-secondary-subtle text-secondary ms-1">${projet?.nbrASA + projet?.nbrAA}</span>`, 
          `Accident(s) sans arrêt de travail <span class="badge bg-secondary-subtle text-secondary ms-1">${projet?.nbrASA}</span>`, 
          `Accident(s) avec arrêt de travail <span class="badge bg-secondary-subtle text-secondary ms-1">${projet?.nbrAA}</span>`
        ],
        colors: ['#f1963b', '#fd6500', '#f9554c']
      },
    ]

    //Travaux
    this.travauxWidgets = [
      { id: 'travauxNbre', title: "Total travaux", value: projet?.nbrT ?? 0, color: 'tertiary', icon: 'ph-chart-bar-horizontal'},
      { id: 'travauxEc', title: "Travaux (en cours)", value: projet?.nbrTT ?? 0, color: 'ternary', icon: 'ph-clock-afternoon-thin'},
      { id: 'travauxTe', title: "Travaux Terminé(s)", value: projet?.nbrTA ?? 0, color: 'success', icon: 'ph-check-circle-thin'},
      { id: 'travauxAr', title: "Travaux Arreté(s)", value: projet?.nbrTE ?? 0, color: 'danger', icon: 'ph-x-circle-light'},
      { id: 'incidentNbre', title: "Total incidents", value: projet?.nbrI ?? 0, color: 'secondary', icon: 'ph-warning-thin'}
    ]

    //Incident
    this.incidentWigets = [
      { id: 'incidentCr', title: "Incidents en cours de résolution", value: 0, color: 'warning', icon: 'ph-warning-thin'},
      { id: 'incidentR', title: "Incidents résolus", value: projet?.nbrIR ?? 0, color: 'success', icon: ' ph-warning-thin'},
      { id: 'incidentNr', title: "Incidents non résolus", value: projet?.nbrINR ?? 0, color: 'danger', icon: 'ph-warning-thin'},
      { id: 'nbrPvReunion', title: "Nombre PV de reunion", value: nbrPvReunion ?? 0, color: 'info', icon: 'ph-file-text-thin'},
      { id: 'nbrPvVisite', title: "Nombre PV de visite", value: nbrPvVisite ?? 0, color: 'success', icon: 'ph-file-text-thin'},
    ]

    //Impacte social
    this.impactSoccialWigets = [
      {
        id: 'widget',
        datas: [
          { id: 'totalEmploisDirect', title: "Nombre d'emplois direct", value: totalEmploisDirect ?? 0, icon: 'ph-grid-four-fill', color: 'primary' },
          { id: 'totalEmploisIndirect', title: "Nombre d'emplois indirect", value: totalEmploisIndirect ?? 0, icon: 'ph-grid-four-fill', color: 'warning' },
          { id: 'totalOuvrier', title: "Nombre Ouvriers/Manoeuvres", value: totalOuvrier ?? 0, icon: 'ph-users-three-thin', color: 'ternary' }
        ]
      },
      {
        id: 'emploisDirect',
        title: "Statistique d'emplois direct par genre",
        isChartWidget: true,
        series: [emploisDirectH ?? 0, emploisDirectF ?? 0],
        labels: ['Masculin', 'Femini'],
        colors: ['#438eff', '#f7649f']
      },
      {
        id: 'emploisIndirect',
        title: "Statistique d'emplois indirect par genre",
        isChartWidget: true,
        series: [emploisIndirectH ?? 0, emploisIndirectF ?? 0],
        labels: ['Masculin', 'Femini'],
        colors: ['#438eff', '#f7649f']
      },
    ]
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

  onEdit(projet: Projet) {
    this.router.navigateByUrl(`/admin/projet/projet/edit/${projet.uuid}`)
  }

 
  onDelete(projet: Projet) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.projetService.delete(projet.uuid).subscribe((res:any) => {
          this.goBack()          
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  
  //-------------------------------------------
  //           FONCTIONS UTILITARIES
  //-------------------------------------------
  getEtatBadgeColor(etat: string): string {
    return etat === 'TERMINE' ? 'success' 
      : etat === 'SUSPENDU' ? 'danger'
      : etat === 'ATTENTE' ? 'warning'
      : etat === 'EN COURS' ? 'tertiary'
      : 'info'
    ;
  }
  getPrioriteBadgeColor(priorite: string): string {
    return priorite === 'URGENTE' ? 'danger' 
      : priorite === 'MOINS URGENTE' ? 'warning'
      : priorite === 'NORMALE' ? 'info'
      : 'dark'
    ;
  }
  onShowItem(item: string, data:any) {
    if(item === 'GROUPE_PROJET') {
      this.router.navigateByUrl(`/admin/projet/groupe/show/${data.uuid}`)
    }
  }
  onAddMembre(projet: Projet): void {
    const modalRef = this.modalService.open(MembreProjetAddComponent, 
      { animation: true, size: 'md', backdrop: 'static', centered: true }
    );
    modalRef.componentInstance.modalRefData = { edit: false, membre: null, projet: projet};
    modalRef.result.then(
      (result: any) => {
        if (result === 'Success') {
          this.getProjet();
        }
      }, (reason) => {
        console.log('Modal fermé :', reason);
      }
    );
  }
  onDeleteItem(item:string, data:any) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  onCloseModal(modal, action?:string) {
    modal.close(action)
  }

  //boutton contract 
  onPrinter(CONTRAT) {}
  onExport(CONTRAT) {}

  onReturnLibelle(value) {
    if (value === "BUREAU_ETUDE") {
      return 'Bureau d\'étude';
    } else if (value === "MISSION_CONTROLE") {
      return "Mission de contrôle";
    } else if (value === "ENTREPRISE_TRAVAUX") {
      return "Entreprise de travaux";
    } else if (value === "FOURNISSEUR_PRESTATAIRE") {
      return "Fournisseur / prestataire";
    } else {
      return "Tiers";
    }
  }

  showContrat(contrat:any) {
    this.router.navigateByUrl(`/admin/dmc/contrat/show/${contrat.uuid}`)
  }
  //boutton mission 
  showMission(missions:any) {
    this.router.navigateByUrl(`/admin/rh/missions/show/${missions.uuid}`)
  }
  //decompte zero
  addDecompteZero(projet: Projet) {
    this.projetService.setProjet(projet);
    this.modalService.dismissAll();
    this.openModal(DecompteZeroAddComponent, 'xl', true, 'static', false, false, '',  {
      edit: false,
    });
  }

  openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        ;
      }
    }, (reason) => {});
  }
}
