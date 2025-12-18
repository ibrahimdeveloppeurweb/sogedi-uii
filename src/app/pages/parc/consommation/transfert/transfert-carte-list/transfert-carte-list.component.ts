import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { TransfertCarte } from '@core/models/parc-auto/transfert-carte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { TransfertCarteService } from '@core/services/parc-auto/transfert-carte.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { TransfertCarteAddComponent } from '../transfert-carte-add/transfert-carte-add.component';
import { TransfertCarteShowComponent } from '../transfert-carte-show/transfert-carte-show.component';

@Component({
  selector: 'app-transfert-carte-list',
  templateUrl: './transfert-carte-list.component.html',
  styleUrls: ['./transfert-carte-list.component.scss']
})
export class TransfertCarteListComponent implements OnInit, OnDestroy {

  /** Liste des transferts de carte */
  transfertsCarte: TransfertCarte[] = [];
  

  @Input() isChild: boolean = false;

  breadCrumbItems!: Array<{}>;

  /** Utilisateur connecté */
  currentUser: any;
  
  /** Formulaire de filtre */
  filterForm: FormGroup;
  
  /** Indicateur de chargement */
  isLoading = false;
  
  /** État du filtre (affiché/masqué) */
  filterCollapsed = false;
  
  /** Lignes sélectionnées */
  selectedRowsData: any[] = [];
  
  /** Options de nombre d'éléments par page */
  counts = [
    { value: 10, label: '10' },
    { value: 25, label: '25' },
    { value: 50, label: '50' },
    { value: 100, label: '100' },
  ];

  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: "Parc", active: true },
      { label: "Consommation", active: true },
      { label: "Transfert_Carte", active: true },
    ];
  }
  
  /** Subject pour gérer la désinscription des observables */
  private destroy$ = new Subject<void>();
  
  /** Liste des abonnements à désinscrire */
  private unsubscribe: any[] = [];

  /**
   * Constructeur du composant
   */
  constructor(
    private router: Router,
    private fb: FormBuilder,
    private toastr: ToastrService,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private transfertCarteService: TransfertCarteService,
    private permissionsService: NgxPermissionsService
  ) { }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.initFilterForm();
    this.loadTransfertsCarte();
    this.getBreadCrumbItems();
    
    // Abonnement aux événements
    const eventSubscription = this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'TRANSFERT_CARTE_ADD') {
          this.appendToList(data.payload);
        }
        if (data.action === 'TRANSFERT_CARTE_UPDATED') {
          this.update(data.payload);
        }
        if (data.action === 'TRANSFERT_CARTE_DELETED' || 
            data.action === 'TRANSFERT_CARTE_REFRESH' || 
            data.action === 'REFRESH_TRANSFERT_LIST') {
          this.refreshTransfertCarteList();
        }
      });
    
    this.unsubscribe.push(eventSubscription);
    
    // Configuration des permissions
    const permissions = this.currentUser?.permissions || [];
    this.permissionsService.loadPermissions(permissions);
  }

  /**
   * Nettoyage à la destruction du composant
   */
  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Initialise le formulaire de filtre
   */
  initFilterForm(): void {
    this.filterForm = this.fb.group({
      type: ['TRANSFERT_CARTE'],
      code: [null],
      dateD: [null],
      dateF: [null],
      mission: [null],
      ordre: ['ASC'],
      count: [10],
      user: [null],
    });
  }
  
  /**
   * Charge la liste des transferts de carte
   */
  loadTransfertsCarte(): void {
    this.isLoading = true;
    this.transfertCarteService.index()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe(
        (res) => {
          this.transfertsCarte = res;
          console.log('Transferts de carte chargés:', this.transfertsCarte);
        },
        (error) => {
          console.error('Erreur lors du chargement des transferts de carte', error);
          this.toastr.error('Erreur lors du chargement des transferts de carte', 'Erreur');
        }
      );
  }
  
  /**
   * Rafraîchit la liste des transferts de carte
   */
  refreshTransfertCarteList(): void {
    this.loadTransfertsCarte();
  }

  /**
   * Ajoute un transfert à la liste
   * @param transfert Transfert à ajouter
   */
  appendToList(transfert: TransfertCarte): void {
    this.transfertsCarte.unshift(transfert);
  }

  /**
   * Met à jour un transfert dans la liste
   * @param transfert Transfert à mettre à jour
   */
  update(transfert: TransfertCarte): void {
    const index = this.transfertsCarte.findIndex(x => x['uuid'] === transfert['uuid']);
    if (index !== -1) {
      this.transfertsCarte[index] = transfert;
    }
  }
  
  /**
   * Gère le changement de sélection des lignes
   * @param e Événement de changement de sélection
   */
  onSelectionChanged(e: any): void {
    this.selectedRowsData = e.selectedRowsData;
  }
  
  /**
   * Applique les filtres lors de la soumission du formulaire
   */
  onFilter(): void {
    // this.isLoading = true;
    // const filters = this.filterForm.value;
    
    
    // // Ajout du type pour la compatibilité avec l'API
    // filters.type = 'TRANSFERT_CARTE';
    
    // this.filterService.filter('transfertsCarte', filters)
    //   .pipe(finalize(() => this.isLoading = false))
    //   .subscribe(
    //     (data: any) => {
    //       this.transfertsCarte = data;
    //     },
    //     (error) => {
    //       console.error('Erreur lors du filtrage des transferts de carte', error);
    //       this.toastr.error('Erreur lors du filtrage des transferts de carte', 'Erreur');
    //     }
    //   );

    // this.demandes = []
    this.transfertsCarte = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        // this.demandes = res.data;
        this.transfertsCarte = res.data;
        this.isLoading = false;
      },
      err => {console.log('error de chargement du filtre', err);}
    );
  }
  
  /**
   * Ajoute un nouveau transfert de carte
   */
  addTransfertCarte(): void {
    this.openModal(TransfertCarteAddComponent, 'lg', true, 'static', false, 'modal-holder');
  }

  /**
   * Affiche les détails d'un transfert
   * @param transfert Transfert à afficher
   */
  showTransfertCarte(transfert: TransfertCarte): void {
    this.openModal(TransfertCarteShowComponent, 'md', true, 'static', false, 'modal-holder', { modele: transfert });
  }

  /**
   * Ouvre la modale d'édition d'un transfert
   * @param transfert Transfert à éditer
   */
  editTransfertCarte(transfert: TransfertCarte): void {
    this.openModal(TransfertCarteAddComponent, 'lg', true, 'static', false, 'modal-holder', { modele: transfert });
  }

  /**
   * Imprime un transfert
   * @param transfert Transfert à imprimer
   */
  printerTransfertCarte(transfert: TransfertCarte): void {
    this.isLoading = true;
    try {
      this.transfertCarteService.printer('SHOW', this.currentUser.uuid, transfert.uuid);
      this.toastr.success('Document prêt à imprimer', 'Succès');
    } catch (error) {
      console.error('Erreur lors de l\'impression du transfert', error);
      this.toastr.error('Erreur lors de l\'impression du transfert', 'Erreur');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Supprime un transfert après confirmation
   * @param transfert Transfert à supprimer
   */
  delete(transfert: TransfertCarte): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer ce transfert ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        this.transfertCarteService.delete(transfert.uuid)
          .pipe(finalize(() => this.isLoading = false))
          .subscribe(
            () => {
              this.toastr.success('Transfert supprimé avec succès', 'Succès');
              this.refreshTransfertCarteList();
            },
            (error) => {
              this.toastr.error('Erreur lors de la suppression', 'Erreur');
              console.error('Erreur de suppression:', error);
            }
          );
      }
    });
  }

  /**
   * Supprime plusieurs transferts
   */
  deleteMultiple(): void {
    if (this.selectedRowsData.length === 0) {
      this.toastr.error('Aucun transfert sélectionné', 'Erreur');
      return;
    }

    // Demander confirmation avant suppression
    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer ces transferts ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        const ids = this.selectedRowsData.map(transfert => transfert.uuid);
        // TODO: Implémenter la suppression multiple dans le service
        // this.transfertCarteService.deleteMultiple(ids)
        //   .pipe(finalize(() => this.isLoading = false))
        //   .subscribe(
        //     () => {
        //       this.toastr.success('Transferts supprimés avec succès', 'Succès');
        //       this.refreshTransfertCarteList();
        //     },
        //     (error) => {
        //       this.toastr.error('Erreur lors de la suppression', 'Erreur');
        //       console.error('Erreur de suppression:', error);
        //     }
        //   );
        this.isLoading = false;
        this.toastr.info('Fonctionnalité en cours de développement', 'Information');
      }
    });
  }

  /**
   * Imprime plusieurs transferts
   */
  printer(): void {
    this.isLoading = true;
    try {
      this.transfertCarteService.printer('LISTE', this.currentUser.uuid, null);
    } catch (error) {
      console.error('Erreur lors de l\'impression des transferts', error);
      this.toastr.error('Erreur lors de l\'impression des transferts', 'Erreur');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Exporte les données au format Excel
   */
  export(): void {
    this.isLoading = true;
    try {
      // TODO: Implémenter l'export dans le service
      // this.transfertCarteService.export();
      this.toastr.info('Fonctionnalité en cours de développement', 'Information');
    } catch (error) {
      console.error('Erreur lors de l\'export des transferts', error);
      this.toastr.error('Erreur lors de l\'export des transferts', 'Erreur');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Ouvre la modale d'ajout/édition de transfert
   */
  openModal(content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, centered: boolean = true, backdrop?: boolean | 'static', fullscreen?: boolean, windowClass?: string, datas?: any) {
    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size,
        centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'new') {
        // Rafraîchir la liste si nécessaire
        this.transfertCarteService.index().subscribe(res => { return this.transfertsCarte = res; }, error => {});
      }
    }, (reason) => {});
  }

}
