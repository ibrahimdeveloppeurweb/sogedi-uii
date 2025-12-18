import { Component, OnDestroy, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, Subject } from 'rxjs';
import { catchError, finalize, takeUntil } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

// Import des modèles
import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { Consommation } from '@core/models/parc-auto/consommation';
import { ApproCarte } from '@core/models/parc-auto/appro-carte';
import { TransfertCarte } from '@core/models/parc-auto/transfert-carte';

// Import des services
import { EmitterService } from '@core/services/extra/emitter.service';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { ConsommationService } from '@core/services/parc-auto/consommation.service';
import { ApproCarteService } from '@core/services/parc-auto/appro-carte.service';
import { TransfertCarteService } from '@core/services/parc-auto/transfert-carte.service';

// Import des composants
import { CarteCarburantAddComponent } from '../carte-carburant-add/carte-carburant-add.component';
import { ApprovisionnementAddComponent } from '../../approvisionnement/approvisionnement-add/approvisionnement-add.component';

/**
 * Interface pour les types d'onglets
 */
interface TabType {
  label: string;
  value: string;
}

/**
 * Interface pour les utilisateurs
 */
interface User {
  id: string;
  uuid: string;
  nom: string;
  prenom: string;
  email: string;
  role?: string;
}

@Component({
  selector: 'app-carte-carburant-show',
  templateUrl: './carte-carburant-show.component.html',
  styleUrls: ['./carte-carburant-show.component.scss']
})
export class CarteCarburantShowComponent implements OnInit, OnDestroy {

  /** Subject pour gérer la désinscription des observables */
  private destroy$ = new Subject<void>();
  
  /** Indicateur de chargement */
  isLoading = false;
  
  /** Type d'onglet actif */
  type: string = 'CARTE-CARBURANT';
  
  /** Données de la carte carburant */
  carteCarburant: CarteCarburant | null = null;
  
  /** Liste des consommations */
  consommations: Consommation[] = [];
  
  /** Liste des approvisionnements */
  approvisionnements: ApproCarte[] = [];
  
  /** Liste des transferts */
  transferts: TransfertCarte[] = [];
  
  /** Session utilisateur */
  currentUser: User | null = null;
  
  /** Indicateur d'affichage du filtre */
  viewFilter: boolean = false;
  
  /** Titre principal */
  heading: string = 'Détails de la carte carburant';
  
  /** Sous-titre */
  title: string = 'Informations détaillées sur la carte carburant';
  
  /** Total des approvisionnements */
  totalAppro: number = 0;
  
  /** Total des consommations */
  totalConso: number = 0;
  
  /** Total des consommations en litres */
  totalConsoLitre: number = 0;
  
  /** Types d'onglets disponibles */
  typeRow: TabType[] = [
    { label: 'CARTE-CARBURANT', value: 'CARTE-CARBURANT' },
    { label: 'CONSOMMATION', value: 'CONSOMMATION' },
    { label: 'TRANSFERT', value: 'TRANSFERT' }
  ];

  /**
   * Constructeur du composant
   */
  constructor(
    private router: Router,
    private location: Location,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private approCarteService: ApproCarteService,
    private consommationService: ConsommationService,
    private carteCarburantService: CarteCarburantService,
    private transfertCarteService: TransfertCarteService,
    private toastr: ToastrService
  ) {}

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    // Définir les titres
    this.heading = 'Détails de la carte carburant';
    this.title = 'Informations détaillées sur la carte carburant';
    
    // Charger les données initiales
    this.onChangeLoad('CARTE-CARBURANT');
  }

  /**
   * Nettoyage à la destruction du composant
   */
  ngOnDestroy(): void {
    // Annuler toutes les souscriptions en cours
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Charge les données en fonction du type sélectionné
   * @param type Type de données à charger
   */
  onChangeLoad(type: string): void {
    this.isLoading = true;
    
    // Réinitialiser les données précédentes
    this.consommations = [];
    this.approvisionnements = [];
    this.transferts = [];
    
    switch (type) {
      case 'CARTE-CARBURANT':
        this.loadCarteCarburant();
        break;
      case 'CONSOMMATION':
        this.loadConsommations();
        break;
      case 'APPROVISIONNEMENT':
        this.loadApprovisionnements();
        break;
      case 'TRANSFERT':
        this.loadTransferts();
        break;
      default:
        this.loadCarteCarburant();
        break;
    }
  }

  /**
   * Charge les données de la carte carburant
   */
  private loadCarteCarburant(): void {
    if (this.carteCarburant) {
      this.isLoading = false;
      return;
    }

    const carteId = this.route.snapshot.params['id'];
    if (!carteId) {
      this.toastr.error('Identifiant de carte manquant', 'Erreur');
      this.isLoading = false;
      return;
    }

    this.carteCarburantService.show(carteId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: any) => {
          if (res && res.data) {
            this.carteCarburant = res.data;
            if (this.carteCarburant && this.carteCarburant.tiers) {
              this.heading = "Carte carburant: " + this.carteCarburant.tiers.nom;
              this.title = "Numéro de la carte: " + this.carteCarburant.identifiant;
            } else {
              this.toastr.warning('Données de carte incomplètes', 'Attention');
            }
          } else {
            this.toastr.warning('Aucune donnée reçue pour la carte', 'Attention');
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement de la carte carburant', error);
          this.toastr.error(
            error.message || 'Erreur lors du chargement de la carte carburant', 
            'Erreur'
          );
          this.isLoading = false;
        }
      });
  }

  /**
   * Charge les consommations liées à la carte
   */
  private loadConsommations(): void {
    this.typeRow = [{ label: 'CONSOMMATION', value: 'CONSOMMATION' }];
    
    const carteId = this.route.snapshot.params['id'];
    if (!carteId) {
      this.toastr.error('Identifiant de carte manquant', 'Erreur');
      this.isLoading = false;
      return;
    }

    this.consommationService.index(null, carteId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: Consommation[]) => {
          if (res && res.length > 0) {
            this.consommations = res;
            this.totalConso = 0;
            this.totalConsoLitre = 0;
            this.consommations.forEach((item) => {
              this.totalConso += item.montant || 0;
              this.totalConsoLitre += item.quantite || 0;
            });
          } else {
            this.consommations = [];
            this.totalConso = 0;
            this.totalConsoLitre = 0;
            this.toastr.info('Aucune consommation trouvée pour cette carte', 'Information');
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des consommations', error);
          this.toastr.error(
            error.message || 'Erreur lors du chargement des consommations', 
            'Erreur'
          );
          this.isLoading = false;
        }
      });
  }

  /**
   * Charge les approvisionnements liés à la carte
   */
  private loadApprovisionnements(): void {
    this.typeRow = [{ label: 'APPROVISIONNEMENT', value: 'APPROVISIONNEMENT' }];
    
    const carteId = this.route.snapshot.params['id'];
    if (!carteId) {
      this.toastr.error('Identifiant de carte manquant', 'Erreur');
      this.isLoading = false;
      return;
    }

    this.approCarteService.index(carteId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: ApproCarte[]) => {
          if (res && res.length > 0) {
            this.approvisionnements = res;
            this.totalAppro = 0;
            this.approvisionnements.forEach((item) => {
              this.totalAppro += item.montant || 0;
            });
          } else {
            this.approvisionnements = [];
            this.totalAppro = 0;
            this.toastr.info('Aucun approvisionnement trouvé pour cette carte', 'Information');
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des approvisionnements', error);
          this.toastr.error(
            error.message || 'Erreur lors du chargement des approvisionnements', 
            'Erreur'
          );
          this.isLoading = false;
        }
      });
  }

  /**
   * Charge les transferts liés à la carte
   */
  private loadTransferts(): void {
    this.typeRow = [{ label: 'TRANSFERT', value: 'TRANSFERT' }];
    
    const carteId = this.route.snapshot.params['id'];
    if (!carteId) {
      this.toastr.error('Identifiant de carte manquant', 'Erreur');
      this.isLoading = false;
      return;
    }

    this.transfertCarteService.index(carteId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: TransfertCarte[]) => {
          if (res && res.length > 0) {
            this.transferts = res;
          } else {
            this.transferts = [];
            this.toastr.info('Aucun transfert trouvé pour cette carte', 'Information');
          }
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des transferts', error);
          this.toastr.error(
            error.message || 'Erreur lors du chargement des transferts', 
            'Erreur'
          );
          this.isLoading = false;
        }
      });
  }


  /**
   * Change le type d'onglet actif et charge les données correspondantes
   * @param type Type d'onglet à activer
   */
  onChangeType(type: string): void {
    this.type = type;
    this.onChangeLoad(type);
  }

  /**
   * Ouvre la modale d'édition de la carte carburant
   */
  edit(carteCarburant: CarteCarburant): void {
    if (!carteCarburant) {
      this.toastr.warning('Aucune carte carburant sélectionnée', 'Attention');
      return;
    }
    
    this.isLoading = true;
    const modalRef = this.modalService.open(CarteCarburantAddComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.carteCarburant = carteCarburant;
    
    // Gérer le résultat de la modale
    modalRef.result.then(
      (result) => {
        // Si la modale est fermée avec succès (result = true)
        if (result) {
          // Recharger les données de la carte carburant
          this.onChangeLoad('CARTE-CARBURANT');
          this.toastr.success('Carte carburant modifiée avec succès', 'Succès');
        }
        this.isLoading = false;
      },
      () => {
        // Si la modale est fermée par annulation
        this.isLoading = false;
      }
    );
  }

  /**
   * Retourne à la page précédente
   */
  back(): void {
    this.location.back();
  }
  
  /**
   * Gère l'affichage du filtre
   * @param show Afficher ou masquer le filtre
   * @param type Type de données à filtrer
   */
  onViewFilter(show: boolean, type: string): void {
    this.viewFilter = show;
    this.onChangeType(type);
  }
  
  /**
   * Supprime une carte carburant
   * @param carte Carte carburant à supprimer
   */
  delete(carte: CarteCarburant): void {
    if (!carte) {
      this.toastr.warning('Aucune carte carburant sélectionnée', 'Attention');
      return;
    }
    
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous vraiment supprimer cette carte carburant ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        this.carteCarburantService.delete(carte.uuid)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (res: any) => {
              if (res && res.status === 'success') {
                this.toastr.success('Carte carburant supprimée avec succès', 'Succès');
                this.router.navigate(['/parc/consommation/carte-carburant']);
              } else {
                this.toastr.error(res?.message || 'Erreur lors de la suppression', 'Erreur');
              }
              this.isLoading = false;
            },
            error: (error) => {
              console.error('Erreur lors de la suppression de la carte carburant', error);
              this.toastr.error(
                error.message || 'Erreur lors de la suppression de la carte carburant', 
                'Erreur'
              );
              this.isLoading = false;
            }
          });
      }
    });
  }
  
  /**
   * Imprime les détails d'une carte carburant
   * @param carte Carte carburant à imprimer
   */
  printerCarteCarburant(carte: CarteCarburant): void {
    if (!carte) {
      this.toastr.warning('Aucune carte carburant sélectionnée', 'Attention');
      return;
    }
    
    this.carteCarburantService.printer(carte.uuid, 'carte', 'carburant');
  }

  goBack() {
    this.location.back();
  }

  editCarteCarburant(carte: CarteCarburant) {
    const modalRef = this.modalService.open(CarteCarburantAddComponent, {
      size: 'xl', centered: true, backdrop: 'static', animation: true
    })
    modalRef.componentInstance.modalRefData = { edit:true, carteCarburant: carte }
    modalRef.result.then((result: any) => {})
  }
}
