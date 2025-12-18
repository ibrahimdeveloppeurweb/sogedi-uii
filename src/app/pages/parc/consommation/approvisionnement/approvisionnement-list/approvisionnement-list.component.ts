/**
 * Composant de liste des approvisionnements
 * Affiche la liste des approvisionnements avec options de filtrage et actions
 */
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Subject, Subscription } from 'rxjs';
import { takeUntil, finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';

import { Approvisionnement } from '@core/models/parc-auto/approvisionnement';
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ApprovisionnementAddComponent } from '../approvisionnement-add/approvisionnement-add.component';
import { GlobalComponent } from 'src/app/global-component';
import { Globals } from '@core/helpers/globals';
import { ApprovisionnementShowComponent } from '../approvisionnement-show/approvisionnement-show.component';

@Component({
  selector: 'app-approvisionnement-list',
  templateUrl: './approvisionnement-list.component.html',
  styleUrls: ['./approvisionnement-list.component.sass']
})
export class ApprovisionnementListComponent implements OnInit, OnDestroy {

  /** Liste des approvisionnements */
  @Input() approvisionnements: Approvisionnement[] = [];
  @Input() action: boolean = true;
  
  // Variables pour la nouvelle interface
  filterForm!: FormGroup;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  selectedRowKeys: string[] = [];
  selectedRowsData: Approvisionnement[] = [];
  columns: any[] = [];
  currentUser: any;
  private destroy$ = new Subject<void>();
  private unsubscribe: Subscription[] = [];

  /**
   * Constructeur du composant
   */
  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private approvisionnementService: ApprovisionnementService,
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
    this.loadApprovisionnements();
    
    // S'abonner aux événements
    const eventSubscription = this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'APPROVISIONNEMENT_ADD') {
          this.appendToList(data.payload);
        }
        if (data.action === 'APPROVISIONNEMENT_UPDATED') {
          this.update(data.payload);
        }
        if (data.action === 'APPROVISIONNEMENT_DELETED' || 
            data.action === 'APPROVISIONNEMENT_REFRESH') {
          this.refreshApprovisionnementList();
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
    
    // Désabonnement de toutes les souscriptions
    this.unsubscribe.forEach(subscription => {
      if (subscription) {
        subscription.unsubscribe();
      }
    });
  }
  
  /**
   * Initialiser le formulaire de filtre
   */
  initFilterForm(): void {
    this.filterForm = this.formBuilder.group({
      code: [''],
      tiers: [''],
      montant: [''],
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
      { label: "Approvisionnements", active: true },
    ];
  }
  
  /**
   * Charger la liste des approvisionnements
   */
  loadApprovisionnements(): void {
    this.isLoading = true;
    this.approvisionnementService.index()
      .pipe(finalize(() => this.isLoading = false))
      .subscribe(
        (data: Approvisionnement[]) => {
          this.approvisionnements = data;
        },
        (error) => {
          this.toastr.error('Erreur lors du chargement des approvisionnements', 'Erreur');
          console.error('Erreur de chargement des approvisionnements:', error);
        }
      );
  }

  /**
   * Rafraîchir la liste des approvisionnements
   */
  refreshApprovisionnementList(): void {
    this.loadApprovisionnements();
  }
  
  /**
   * Ajoute un nouvel approvisionnement à la liste
   * @param approvisionnement Approvisionnement à ajouter
   */
  appendToList(approvisionnement: Approvisionnement): void {
    if (approvisionnement) {
      this.approvisionnements.unshift(approvisionnement);
      this.toastr.success('Approvisionnement ajouté avec succès', 'Succès');
    }
  }

  /**
   * Met à jour un approvisionnement dans la liste
   * @param approvisionnement Approvisionnement mis à jour
   */
  update(approvisionnement: Approvisionnement): void {
    if (approvisionnement) {
      const index = this.approvisionnements.findIndex(item => item.id === approvisionnement.id);
      if (index !== -1) {
        this.approvisionnements[index] = approvisionnement;
        this.toastr.info('Approvisionnement mis à jour', 'Information');
      }
    }
  }
  
  /**
   * Filtrer les approvisionnements
   */
  onFilter(): void {
    this.isLoading = true;
    const filters = this.filterForm.value;
    
    // Ajout du type pour la compatibilité avec l'API
    filters.type = 'APPROVISIONNEMENT';
    
    this.filterService.filter('approvisionnements', filters)
      .pipe(finalize(() => this.isLoading = false))
      .subscribe(
        (data: any) => {
          this.approvisionnements = data;
        },
        (error) => {
          this.toastr.error('Erreur lors du filtrage des approvisionnements', 'Erreur');
          console.error('Erreur de filtrage:', error);
        }
      );
  }

  /**
   * Ajoute un nouvel approvisionnement
   */
  addApprovisionnement(): void {
    this.openModal(ApprovisionnementAddComponent, 'lg', true, 'static', false, '', { edit: false });
  }

  /**
   * Affiche les détails d'un approvisionnement
   * @param approvisionnement Approvisionnement à afficher
   */
  showApprovisionnement(approvisionnement: Approvisionnement): void {
    this.openModal(ApprovisionnementShowComponent, 'lg', true, 'static', false, '', { modele: approvisionnement });
  }
  
  /**
   * Prépare l'édition d'un approvisionnement
   * @param approvisionnement Approvisionnement à éditer
   */
  editApprovisionnement(approvisionnement: Approvisionnement): void {
    if (approvisionnement) {
      this.openModal(ApprovisionnementAddComponent, 'lg', true, 'static', false, '', { edit: true, modele: approvisionnement });
    }
  }

  /**
   * Gérer la sélection des lignes
   * @param e Événement de sélection
   */
  onSelectionChanged(e: any): void {
    this.selectedRowsData = e.selectedRowsData;
  }

  /**
   * Imprime un approvisionnement
   * @param approvisionnement Approvisionnement à imprimer
   */
  printerApprovisionnement(approvisionnement: Approvisionnement): void {
    if (approvisionnement) {
      this.approvisionnementService.printer('SHOW', this.currentUser.uuid, approvisionnement.id);
      this.toastr.info('Impression en cours...', 'Information');
    }
  }
  
  /**
   * Imprimer plusieurs approvisionnements
   */
  printerMultiple(): void {
    this.approvisionnementService.printer('LISTE', this.currentUser.uuid, null);
    if (this.selectedRowsData.length > 0) {
      // Implémenter l'impression multiple
      this.toastr.info('Impression multiple en cours...', 'Information');
    }
  }
  
  /**
   * Exporter les approvisionnements
   */
  export(): void {
    this.toastr.info('Export en cours...', 'Information');
    // Implémenter l'export
  }

  /**
   * Supprime un approvisionnement
   * @param approvisionnement Approvisionnement à supprimer
   */
  delete(approvisionnement: Approvisionnement): void {
    if (!approvisionnement) {
      this.toastr.error('Impossible de supprimer cet approvisionnement', 'Erreur');
      return;
    }

    // Demander confirmation avant suppression
    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer cet approvisionnement ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        this.approvisionnementService.delete(approvisionnement.uuid)
          .pipe(finalize(() => this.isLoading = false))
          .subscribe(
            () => {
              this.toastr.success('Approvisionnement supprimé avec succès', 'Succès');
              this.refreshApprovisionnementList();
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
   * Supprime plusieurs approvisionnements
   */
  deleteMultiple(): void {
    if (this.selectedRowsData.length === 0) {
      this.toastr.error('Aucun approvisionnement sélectionné', 'Erreur');
      return;
    }

    // Demander confirmation avant suppression
    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer ces approvisionnements ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        const ids = this.selectedRowsData.map(approvisionnement => approvisionnement.id);
        // this.approvisionnementService.deleteMultiple(ids)
        //   .pipe(finalize(() => this.isLoading = false))
        //   .subscribe(
        //     () => {
        //       this.toastr.success('Approvisionnements supprimés avec succès', 'Succès');
        //       this.refreshApprovisionnementList();
        //     },
        //     (error) => {
        //       this.toastr.error('Erreur lors de la suppression', 'Erreur');
        //       console.error('Erreur de suppression:', error);
        //     }
        //   );
      }
    });
  }

  /**
   * Ouvre la modale d'ajout/édition d'approvisionnement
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
        this.approvisionnementService.index().subscribe(res => { return this.approvisionnements = res; }, error => {});
      }
    }, (reason) => {});
  }
}
