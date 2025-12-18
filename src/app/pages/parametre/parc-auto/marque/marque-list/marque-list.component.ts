// marque-list.component.ts - VERSION CORRIGÉE

import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';

import { MarqueAddComponent } from '../marque-add/marque-add.component';
import { MarqueShowComponent } from '../marque-show/marque-show.component';
import { GlobalComponent } from "src/app/global-component";
import { Marque } from '@core/models/parc-auto/marque';
import { MarqueService } from '@core/services/parc-auto/marque.service';
import { Globals } from '@core/helpers/globals';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-marque-list',
  templateUrl: './marque-list.component.html',
  styleUrls: ['./marque-list.component.scss']
})
export class MarqueListComponent implements OnInit, OnDestroy {
  @Input() marques: Marque[] = [];
  @Input() action: boolean = true;

  // Variables pour la nouvelle interface
  filterForm: FormGroup;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  isdeleteView: boolean = false;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;

  // Variables pour la sélection multiple
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];

  // Variables existantes
  dtOptions: any = {};
  type = "MARQUE";
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Subscriptions
  unsubscribe: Subscription[] = [];

  constructor(
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private modalService: NgbModal,
    private marqueService: MarqueService,
    private permissionsService: NgxPermissionsService,
    private tokenService : TokenStorageService
  ) {
    this.initFilterForm();
    this.getColumns();
    this.getBreadCrumbItems();

    // Permissions
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);    
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;    
    const eventSubscription = this.emitter.event.subscribe((data) => {
      if (data.action === 'MARQUE_DELETED' || 
          data.action === 'MARQUE_REFRESH') {
        this.refreshMarqueList();
      }
    });
    this.unsubscribe.push(eventSubscription);
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sub) => sub.unsubscribe());
  }

  refreshMarqueList(): void {
    this.loadMarques();
  }

  /**
   * ✅ CORRECTION 4: Méthode de formatage des dates centralisée
   */
  private formatCreatedAt(item: any): any {
    let formattedDate = 'Date non disponible';
    try {
      if (item.createdAt) {
        const date = new Date(item.createdAt);
        formattedDate = date.toLocaleDateString('fr-FR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        }) + ' à ' + date.toLocaleTimeString('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        });
      }
    } catch (error) {
      console.error('Erreur formatage date:', error, item.createdAt);
    }
    
    return {
      ...item,
      dateCreation: formattedDate
    };
  }

  deleteMultiple() {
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
            // Implémentation de la suppression multiple
            console.log("Suppression multiple:", this.selectedRowKeys);
            // Ici, vous devriez appeler votre service pour supprimer les éléments
          }
        });
    }
  

  /**
   * Initialiser le formulaire de filtre
   */
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      name: [null],
      ordre: ['ASC'],
      count: [10],
      type: [this.type],
    });
  }

  /**
   * Définir les colonnes pour le tableau
   */
  getColumns() {
    this.columns = [
      {
        name: "libelle",
        dataField: "libelle",
        caption: "Libellé",
        datatype: "string",
        alignment: "left",
      },
      {
        name: "dateCreation",
        dataField: "dateCreation",
        caption: "Date de création",
        datatype: "string",
        alignment: "left",
      },
    ];
  }

  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: "Paramètres", active: true },
      { label: "Marques", active: true },
    ];
  }

  /**
   * ✅ CORRECTION 5: Charger les marques avec gestion Input
   */
  loadMarques() {
    this.isLoading = true;
    const subscription = this.marqueService.index().subscribe(
      (res: Marque[]) => {        
        this.marques = (res || []).map(item => Globals.formatCreatedAt(item));
        this.isLoading = false;
      },
      (error) => {
        console.error("Erreur lors du chargement des marques:", error);
        this.isLoading = false;
      }
    );
    this.unsubscribe.push(subscription);
  }

  /**
   * Filtrer les données
   */
  onFilter() {
    const filterData = this.filterForm.getRawValue();
    console.log("Filtres appliqués:", filterData);

    this.isLoading = true;
    
    this.marques = [];
    const filterSubscription = this.filterService.search(filterData, 'parc/marque', null).subscribe(
      res => {      
        this.marques = (res.data || []).map(item => Globals.formatCreatedAt(item));
        this.isLoading = false;
      }, 
      err => { 
        console.error('Erreur filtrage:', err);
        this.isLoading = false;
      }
    );
    this.unsubscribe.push(filterSubscription);
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.loadMarques();
  }

  /**
   * Ajouter une nouvelle marque
   */
  addMarque() {
    this.modalService.dismissAll();
    this.marqueService.edit = false;
    this.openModal(MarqueAddComponent, "md", true, "static");
  }

  /**
   * Afficher les détails d'une marque
   */
  showMarque(row: Marque) {
    this.marqueService.setMarque(row);
    this.openModal(MarqueShowComponent, "md", true, "static");
  }

  /**
   * Modifier une marque
   */
  editMarque(row: Marque) {
    this.marqueService.setMarque(row);
    this.marqueService.edit = true;
    this.openModal(MarqueAddComponent, "md", true, "static");
  }

  /**
   * Supprimer une marque
   */
  delete(item: Marque) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light",
      },
      buttonsStyling: false,
    });

    swalWithBootstrapButtons
      .fire({
        title: "Supprimer",
        text: "Voulez-vous supprimer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true,
      })
      .then((result) => {
        if (result.isConfirmed) {
          const deletion = this.marqueService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                this.emitter.emit({
                  action: 'MARQUE_DELETED', 
                  payload: item.uuid
                });

                Swal.fire({
                  title: "Supprimé!",
                  text: "L'enregistrement a été supprimé.",
                  icon: "success",
                  timer: 2000,
                  showConfirmButton: false,
                });
              }
            },
            (error) => {
              Swal.fire({
                title: "Erreur!",
                text: "Une erreur est survenue lors de la suppression.",
                icon: "error",
              });
            }
          );
          this.unsubscribe.push(deletion);
        }
      });
  }

  /**
   * Gérer le changement de sélection dans le tableau
   */
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData;
    this.isdeleteView = this.selectedRowsData.length > 0;
  }

  /**
   * Ouvrir un modal
   */
  openModal(
    component: any,
    size: "sm" | "md" | "lg" | "xl" = "md",
    centered: boolean = true,
    backdrop: boolean | "static" = "static"
  ) {
    const modalRef = this.modalService.open(component, {
      ariaLabelledBy: "modal-basic-title",
      size: size,
      centered: centered,
      backdrop: backdrop,
    });

    modalRef.result.then(
      (result: any) => {        
        if (result === 'new' || result === 'updated') {
          this.refreshMarqueList();
        }
      },
      (reason) => {
        console.log('Modal fermé sans résultat:', reason);
      }
    );
  }

  /**
   * Getter pour accéder aux contrôles du formulaire
   */
  get f() {
    return this.filterForm.controls;
  }
}