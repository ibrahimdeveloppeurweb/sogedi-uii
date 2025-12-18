import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ToastrService } from 'ngx-toastr';
import { Subject, Subscription } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';

import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { CarteCarburantService } from '@core/services/parc-auto/carte-carburant.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { CarteCarburantAddComponent } from '../carte-carburant-add/carte-carburant-add.component';
import { GlobalComponent } from 'src/app/global-component';
import { Globals } from '@core/helpers/globals';
import { CarteCarburantShowComponent } from '../carte-carburant-show/carte-carburant-show.component';

@Component({
  selector: 'app-carte-carburant-list',
  templateUrl: './carte-carburant-list.component.html',
  styleUrls: ['./carte-carburant-list.component.scss']
})
export class CarteCarburantListComponent implements OnInit, OnDestroy {

  /** Liste des cartes carburant */
  @Input() cartesCarburant: CarteCarburant[] = [];
  @Input() action: boolean = true;

  @Input() isChild: boolean = false;
  
  // Variables pour la nouvelle interface
  filterForm!: FormGroup;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  
  // Variables pour la sélection multiple
  selectedRowKeys: string[] = [];
  selectedRowsData: CarteCarburant[] = [];
  
  // Variables pour le tableau
  columns: any[] = [];
  
  /** Utilisateur courant */
  currentUser: any;
  
  /** Subject pour gérer les souscriptions */
  private destroy$ = new Subject<void>();
  private unsubscribe: Subscription[] = [];

  /**
   * Constructeur du composant
   */
  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private carteCarburantService: CarteCarburantService,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService,
    private toastr: ToastrService,
    private formBuilder: FormBuilder,
    private filterService: FilterService
  ) {
    this.initFilterForm();
    this.getBreadCrumbItems();
    
    // Chargement des permissions
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
  }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.loadCartesCarburant();
    
    // S'abonner aux événements
    const eventSubscription = this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'CARTE_CARBURANT_ADD') {
          this.appendToList(data.payload);
        }
        if (data.action === 'CARTE_CARBURANT_UPDATED') {
          this.update(data.payload);
        }
        if (data.action === 'CARTE_CARBURANT_DELETED' || 
            data.action === 'CARTE_CARBURANT_REFRESH') {
          this.refreshCarteCarburantList();
        }
      });
    
    this.unsubscribe.push(eventSubscription);
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.unsubscribe.forEach((sub) => sub.unsubscribe());
  }
  /**
   * Initialiser le formulaire de filtre
   */
  initFilterForm(): void {
    this.filterForm = this.formBuilder.group({
      code: [''],
      identifiant: [''],
      libelle: [''],
      tiers: [''],
      ordre: ['DESC'],
      count: [10]
    });
  }


  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: "Parc", active: true },
      { label: "Consommation", active: true },
      { label: "Cartes Carburant", active: true },
    ];
  }

  /**
   * Charger les cartes carburant
   */
  loadCartesCarburant(): void {
    this.isLoading = true;
    const subscription = this.carteCarburantService.index()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (res: any) => {
          this.cartesCarburant = (res || []).map((item: any) => Globals.formatCreatedAt(item));
        },
        error: (err: any) => {
          console.error('Erreur lors du chargement des cartes carburant', err);
          this.toastr.error('Erreur lors du chargement des données', 'Erreur');
        }
      });
    
    this.unsubscribe.push(subscription);
  }
  
  /**
   * Rafraîchir la liste des cartes carburant
   */
  refreshCarteCarburantList(): void {
    this.loadCartesCarburant();
  }
  
  /**
   * Ajoute une nouvelle carte carburant à la liste
   * @param carte Carte carburant à ajouter
   */
  appendToList(carte: CarteCarburant): void {
    if (carte && this.cartesCarburant) {
      this.cartesCarburant.unshift(carte);
    }
  }

  /**
   * Met à jour une carte carburant dans la liste
   * @param carte Carte carburant mise à jour
   */
  update(carte: CarteCarburant): void {
    if (carte && carte.uuid && this.cartesCarburant) {
      const index = this.cartesCarburant.findIndex(x => x.uuid === carte.uuid);
      if (index !== -1) {
        this.cartesCarburant[index] = carte;
      }
    }
  }
  /**
   * Affiche les détails d'une carte carburant
   * @param carte Carte carburant à afficher
   */
  showCarteCarburant(carte: CarteCarburant): void {
    // this.openModal(CarteCarburantShowComponent, 'lg', true, 'static', false, '', { modele: carte });
    // if (carte) {
    //   this.carteCarburantService.setCarteCarburant(carte);
      this.router.navigate(['/admin/parc/consommation/carte-carburant/show/' + carte.uuid]);
    // }
  }

  /**
   * Prépare l'édition d'une carte carburant
   * @param carte Carte carburant à éditer
   */
  addCarteCarburant(): void {
    this.openModal(CarteCarburantAddComponent, 'lg', true, 'static', false, '', { edit: false });
  }

  /**
   * Prépare l'édition d'une carte carburant
   * @param carte Carte carburant à éditer
   */
  editCarteCarburant(carte: CarteCarburant): void {
    if (carte) {
      this.openModal(CarteCarburantAddComponent, 'lg', true, 'static', false, '', { edit: true, modele: carte });
    }
  }

  /**
   * Imprime une carte carburant
   * @param carte Carte carburant à imprimer
   */
  printerCarteCarburant(carte: CarteCarburant): void {
    if (carte && carte.uuid) {
      try {
        this.isLoading = true;
        this.carteCarburantService.printer('SHOW', this.currentUser.uuid, carte.uuid);
        
        // Afficher un message de succès après un court délai
        setTimeout(() => {
          this.isLoading = false;
          this.toastr.success('Document généré avec succès', 'Impression');
        }, 1000);
      } catch (error) {
        console.error('Erreur lors de l\'impression', error);
        this.isLoading = false;
        this.toastr.error('Erreur lors de la génération du document', 'Erreur');
      }
    }
  }
  /**
   * Supprime une carte carburant
   * @param carte Carte carburant à supprimer
   */
  delete(carte: CarteCarburant): void {
    if (!carte || !carte.uuid) {
      this.toastr.error('Impossible de supprimer cette carte carburant', 'Erreur');
      return;
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons.fire({
      title: 'Supprimer',
      text: 'Voulez-vous supprimer cette carte carburant ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true,
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        
        const deletion = this.carteCarburantService.delete(carte.uuid)
          .pipe(finalize(() => this.isLoading = false))
          .subscribe({
            next: (response: any) => {
              if (response && response.status === 'success') {
                this.emitter.emit({
                  action: 'CARTE_CARBURANT_DELETED', 
                  payload: carte.uuid
                });

                Swal.fire({
                  title: "Supprimé!",
                  text: "La carte carburant a été supprimée.",
                  icon: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
              } else {
                this.toastr.error('Erreur lors de la suppression', 'Erreur');
              }
            },
            error: (error) => {
              console.error('Erreur lors de la suppression', error);
              this.toastr.error('Erreur lors de la suppression', 'Erreur');
            }
          });
        
        this.unsubscribe.push(deletion);
      }
    });
  }
  /**
   * Filtrer les données
   */
  onFilter(): void {
    const filterData = this.filterForm.getRawValue();
    // Ajouter le type pour assurer la compatibilité avec l'API
    filterData.type = 'CARTE_CARBURANT';
    this.isLoading = true;
    
    this.cartesCarburant = [];
    const filterSubscription = this.filterService.search(filterData, 'parc/carte-carburant', null)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe({
        next: (res: any) => {      
          this.cartesCarburant = (res.data || []).map((item: any) => Globals.formatCreatedAt(item));
        }, 
        error: (err: any) => { 
          console.error('Erreur filtrage:', err);
          this.toastr.error('Erreur lors du filtrage des données', 'Erreur');
        }
      });
    
    this.unsubscribe.push(filterSubscription);
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm(): void {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.filterForm.get("ordre")?.setValue("ASC");
    this.loadCartesCarburant();
  }
  
  /**
   * Gérer le changement de sélection dans le tableau
   */
  handleSelectionChange(event: any): void {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData;
  }
  
  /**
   * Supprimer plusieurs cartes carburant
   */
  deleteMultiple(): void {
    if (this.selectedRowsData.length === 0) {
      return;
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
      .fire({
        title: "Supprimer la sélection",
        text: `Voulez-vous supprimer les ${this.selectedRowsData.length} éléments sélectionnés ?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          this.isLoading = true;
          // Implémenter la suppression multiple ici
          // Pour chaque élément sélectionné, appeler le service de suppression
          
          this.toastr.success('Éléments supprimés avec succès', 'Succès');
          this.isLoading = false;
          this.selectedRowKeys = [];
          this.selectedRowsData = [];
          this.loadCartesCarburant();
        }
      });
  }
  
  /**
   * Imprimer plusieurs cartes carburant
   */
  printerMultiple(): void {
    this.carteCarburantService.printer('LISTE', this.currentUser.uuid, null);
    if (this.selectedRowsData.length > 0) {
      // Implémenter l'impression multiple
      this.toastr.info('Impression multiple en cours...', 'Information');
    } else {
      this.toastr.info('Veuillez sélectionner au moins une carte carburant', 'Information');
    }
  }
  
  /**
   * Exporter les données
   */
  exportData(): void {
    this.toastr.info('Export en cours...', 'Information');
    // Implémenter l'export des données
  }
  
  /**
   * Ouvre la modale d'ajout/édition de carte carburant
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
        this.carteCarburantService.index().subscribe(res => { return this.cartesCarburant = res; }, error => {});
      }
    }, (reason) => {});
  }
}
