import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

// Services
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { ConsommationService } from '@core/services/parc-auto/consommation.service';
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { MissionService } from '@core/services/rh/mission.service';
import { TransfertCarteService } from '@core/services/parc-auto/transfert-carte.service';
import { NgxPermissionsService } from 'ngx-permissions';

// Modèles
import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { Consommation } from '@core/models/parc-auto/consommation';
import { Approvisionnement } from '@core/models/parc-auto/approvisionnement';
import { Mission } from '@core/models/rh/mission';
import { TransfertCarte } from '@core/models/parc-auto/transfert-carte';

// Composants
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';
import { CarteCarburantAddComponent } from './carte-carburant/carte-carburant-add/carte-carburant-add.component';
import { ConsommationAddComponent } from './consommation/consommation-add/consommation-add.component';
import { ApprovisionnementAddComponent } from '@parc/consommation/approvisionnement/approvisionnement-add/approvisionnement-add.component';
import { TransfertCarteAddComponent } from './transfert/transfert-carte-add/transfert-carte-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-consommation',
  templateUrl: './consommation.component.html',
  styleUrls: ['./consommation.component.scss']
})
export class ConsommationComponent implements OnInit, OnDestroy {

  // Propriétés pour la gestion des souscriptions
  private destroy$: Subject<void> = new Subject<void>();
  
  // Filtres et données
  filter: any;
  currentUser : any;
  cartesCarburant: CarteCarburant[] = [];
  consommations: Consommation[] = [];
  approvisionnements: Approvisionnement[] = [];
  missions: Mission[] = [];
  transfertsCarte: TransfertCarte[] = [];
  
  // Configuration de l'interface
  type: string = 'CONSOMMATION';
  visible: boolean = false;
  etatTitle: string = "";
  categorieTitle: string = "";
  userTitle: string = "Crée par";
  showNameTitle: boolean = false;
  nameTitle: string = "Demandeur";
  etatRow: any[] = [];
  categorieRow: any[] = [];
  autre: boolean = false;
  code: boolean = true;
  
  // Options de type
  typeRow = [
    { label: 'CONSOMMATION', value: 'CONSOMMATION' },
    { label: 'CARTE-CARBURANT', value: 'CARTE-CARBURANT' },
    { label: 'APPROVISIONNEMENT', value: 'APPROVISIONNEMENT' },
    { label: 'APPROVISIONNEMENT MISSION', value: 'APPROVISIONNEMENT_MISSION' },
    { label: 'TRANSFERT CARTE A CARTE', value: 'TRANSFERT_CARTE' }
  ];

  constructor(
    public router: Router,
    public tokenService: TokenStorageService,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private consommationService: ConsommationService,
    private carteCarburantService: CarteCarburantService,
    private approvisionnementService: ApprovisionnementService,
    private permissionsService: NgxPermissionsService,
    private missionService: MissionService,
    private transfertsCarteSerice: TransfertCarteService
  ) {
    // Chargement initial des données
    this.loadConsommations();
    
    // Chargement des permissions
    const permission = JSON.parse(localStorage.getItem('permission-agr')) || [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    // Écoute des événements
    this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'APPROVISIONNEMENT_MISSION') {
          this.onChangeLoad('APPROVISIONNEMENT_MISSION');
        }
      });
  }
  
  ngOnDestroy(): void {
    // Nettoyage des souscriptions
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  /**
   * Charge la liste des consommations
   */
  private loadConsommations(): void {
    this.consommationService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.consommations = res,
        error: (error) => console.error('Erreur lors du chargement des consommations', error)
      });
  }

  /**
   * Gère le filtrage des données selon le type sélectionné
   * @param $event Événement de filtre
   */
  onFilter($event): void {
    this.filterService.type = this.type;
    this.filter = null;
    this.cartesCarburant = [];
    this.missions = [];
    
    this.filterService.search($event, 'parc/vehicule', null)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.filter = this.filterService.filter;
          
          switch (this.type) {
            case 'CARTE-CARBURANT':
              this.cartesCarburant = res.data;
              break;
            case 'CONSOMMATION':
              this.consommations = res.data;
              break;
            case 'APPROVISIONNEMENT':
              this.approvisionnements = res.data;
              break;
            case 'APPROVISIONNEMENT_MISSION':
              this.missions = res.data;
              break;
            case 'TRANSFERT_CARTE':
              this.transfertsCarte = res.data;
              break;
          }
        },
        error: (err) => console.error('Erreur lors du filtrage', err)
      });
  }
  /**
   * Génère un document imprimable selon le type sélectionné
   */
  onPrinter(): void {
    switch (this.type) {
      case 'CARTE-CARBURANT':
        this.carteCarburantService.printer('LISTE', this.currentUser.uuid, this.filter);
        break;
      case 'CONSOMMATION':
        this.consommationService.printer('LISTE', this.currentUser.uuid, this.filter);
        break;
      case 'APPROVISIONNEMENT':
        this.approvisionnementService.printer('LISTE', this.currentUser.uuid, this.filter);
        break;
    }
  }
  
  /**
   * Exporte les données selon le type sélectionné
   */
  onExport(): void {
    switch (this.type) {
      case 'CARTE-CARBURANT':
        this.carteCarburantService.export(this.currentUser.uuid, this.filter);
        break;
      case 'CONSOMMATION':
        this.consommationService.export(this.currentUser.uuid, this.filter);
        break;
      case 'APPROVISIONNEMENT':
        this.approvisionnementService.export('LISTE', this.currentUser.uuid);
        break;
    }
  }
  
  /**
   * Génère un modèle pour les cartes carburant
   */
  onModel(): void {
    if (this.type === 'CARTE-CARBURANT') {
      this.carteCarburantService.getGenerer();
    }
  }
  
  /**
   * Ouvre la fenêtre d'importation
   */
  onImport(): void {
    // this.modalService.dismissAll();
    // const modalRef = this.modalService.open(ImportationComponent);
    // modalRef.componentInstance.type = this.type;
  }
  /**
   * Change le type de données à afficher et charge les données correspondantes
   * @param $event Type de données à charger
   */
  onChangeLoad($event): void {
    this.type = $event;
    this.resetDisplayOptions();
    
    switch ($event) {
      case 'CARTE-CARBURANT':
        this.loadCarteCarburantData();
        break;
      case 'CONSOMMATION':
        this.loadConsommationData();
        break;
      case 'APPROVISIONNEMENT':
        this.loadApprovisionnementData();
        break;
      case 'APPROVISIONNEMENT_MISSION':
        this.loadMissionData();
        break;
      case 'TRANSFERT_CARTE':
        this.loadTransfertCarteData();
        break;
    }
  }
  
  /**
   * Réinitialise les options d'affichage
   */
  private resetDisplayOptions(): void {
    this.autre = false;
    this.showNameTitle = false;
    this.code = true;
    this.visible = false;
  }
  
  /**
   * Charge les données des cartes carburant
   */
  private loadCarteCarburantData(): void {
    this.nameTitle = 'Indentifiant de la carte';
    this.visible = true;
    
    this.carteCarburantService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.cartesCarburant = res,
        error: (err) => console.error('Erreur lors du chargement des cartes carburant', err)
      });
  }
  
  /**
   * Charge les données des consommations
   */
  private loadConsommationData(): void {
    this.consommationService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.consommations = res,
        error: (err) => console.error('Erreur lors du chargement des consommations', err)
      });
  }
  
  /**
   * Charge les données des approvisionnements
   */
  private loadApprovisionnementData(): void {
    this.approvisionnementService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.approvisionnements = res,
        error: (err) => console.error('Erreur lors du chargement des approvisionnements', err)
      });
  }
  
  /**
   * Charge les données des missions
   */
  private loadMissionData(): void {
    this.autre = true;
    this.showNameTitle = true;
    this.code = false;
    this.missions = [];
    
    this.missionService.index(null, null, null, null, null, this.type)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.missions = res,
        error: (err) => console.error('Erreur lors du chargement des missions', err)
      });
  }
  
  /**
   * Charge les données des transferts de carte
   */
  private loadTransfertCarteData(): void {
    this.transfertsCarteSerice.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.transfertsCarte = res,
        error: (err) => console.error('Erreur lors du chargement des transferts de carte', err)
      });
  }
  /**
   * Ouvre le formulaire d'ajout d'une carte carburant
   */
  addCarteCarburant(): void {
    this.modalService.dismissAll();
    this.carteCarburantService.edit = false;
    this.openModal(CarteCarburantAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Ouvre le formulaire d'ajout d'une consommation
   */
  addConsommation(): void {
    this.modalService.dismissAll();
    this.consommationService.edit = false;
    this.openModal(ConsommationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Ouvre le formulaire d'ajout d'un approvisionnement
   */
  addApprovisionnement(): void {
    this.modalService.dismissAll();
    this.approvisionnementService.edit = false;
    this.openModal(ApprovisionnementAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Ouvre le formulaire d'ajout d'un transfert de carte
   */
  addTransfertCarte(): void {
    this.modalService.dismissAll();
    this.transfertsCarteSerice.edit = false;
    this.openModal(TransfertCarteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Ouvre une fenêtre modale avec les paramètres spécifiés
   * @param component Composant à afficher dans la modale
   * @param ariaLabel Label ARIA pour l'accessibilité
   * @param size Taille de la modale
   * @param centered Si la modale doit être centrée
   * @param backdrop Type de fond pour la modale
   */
  private openModal(component: any, ariaLabel: string, size: string, centered: boolean, backdrop: any): void {
    this.modalService.open(component, {
      ariaLabelledBy: ariaLabel,
      size: size,
      centered: centered,
      backdrop: backdrop
    }).result.then(
      (result: any) => {
        // Traitement du résultat si nécessaire
      }, 
      (reason) => {
        // Traitement de la fermeture si nécessaire
      }
    );
  }

}
