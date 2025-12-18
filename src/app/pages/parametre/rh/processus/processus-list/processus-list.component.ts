import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { ProcessusAddComponent } from '../processus-add/processus-add.component';
import { ProcessusShowComponent } from '../processus-show/processus-show.component';
import { Systeme } from '@core/models/setting/systeme';
import { SystemeService } from '@core/services/setting/systeme.service';
import { Globals } from '@core/helpers/globals';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgxPermissionsService } from 'ngx-permissions';
import { FilterService } from '@core/services/other/filter.service';
import { Subscription } from 'rxjs';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-processus-list',
  templateUrl: './processus-list.component.html',
  styleUrls: ['./processus-list.component.scss']
})
export class ProcessusListComponent implements OnInit, OnDestroy {
  @Input() systemes: Systeme[] = [];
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
  type = "PROCESSUS";
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Variables pour le tri
  sortField: string = "";
  sortDirection: "asc" | "desc" = "asc";

  // Subscriptions
  unsubscribe: Subscription[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private modalService: NgbModal,
    private systemeService: SystemeService,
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
    this.loadSystemes();
  }

  ngOnDestroy() {
    // Nettoyer les subscriptions
    this.unsubscribe.forEach((sub) => sub.unsubscribe());
  }

  /**
   * Initialiser le formulaire de filtre
   */
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      libelle: [null],
      dateCreation: [null],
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
        name: "nombreValidation",
        dataField: "nombreValidation",
        caption: "Nombre de validation",
        datatype: "number",
        alignment: "center",
      },
      {
        name: "dateCreation",
        dataField: "dateCreation",
        caption: "Date de création",
        datatype: "string",
        alignment: "left",
      }
    ];
  }

  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: "Paramètres", active: true },
      { label: "Processus", active: true },
    ];
  }

  /**
   * Charger les systemes si ils ne sont pas fournis en Input
   */
  loadSystemes(refress?) {
    if (!this.systemes || this.systemes.length === 0 || refress) {
      this.isLoading = true;
      const subscription = this.systemeService.index().subscribe(
        (res: any[]) => {
          // Transformation des données pour faciliter l'affichage
          this.systemes = res.map(item => ({
            ...item,
            libelle: item.circuit?.libelle || 'Non défini',
            nombreValidation: item.nb,
            dateCreation: new Date(item.createdAt).toLocaleString('fr-FR', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            }).replace(',', ' à')
          }));
          this.isLoading = false;
        },
        (error) => {
          console.error("Erreur lors du chargement des systemes:", error);
          this.isLoading = false;
        }
      );
      this.unsubscribe.push(subscription);
    }
  }

  /**
   * Filtrer les données
   */
  onFilter() {
    const filterData = this.filterForm.getRawValue();
    console.log("Filtres appliqués:", filterData);

    // Implémentation du filtrage
    this.isLoading = true;

    this.systemes = [];
    this.filterService.search(filterData, "setting/processus", null).subscribe(
      (res) => {
        // Transformation des données filtrées
        this.systemes = res.data.map(item => ({
          ...item,
          libelle: item.circuit?.libelle || 'Non défini',
          nombreValidation: item.nb,
          dateCreation: new Date(item.createdAt).toLocaleString('fr-FR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          }).replace(',', ' à')
        }));
        this.isLoading = false;
      },
      (err) => {
        this.isLoading = false;
      }
    );
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.loadSystemes(); // Recharger les données
  }

  /**
   * Tri des colonnes
   */
  onSort(field: string) {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
    } else {
      this.sortField = field;
      this.sortDirection = "asc";
    }

    this.systemes.sort((a, b) => {
      let aValue = a[field];
      let bValue = b[field];

      if (field === "createdAt") {
        aValue = new Date(aValue).getTime();
        bValue = new Date(bValue).getTime();
      }

      if (this.sortDirection === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }

  /**
   * Ajouter un nouveau processus
   */
  addSysteme() {
    this.modalService.dismissAll();
    this.systemeService.edit = false;
    this.openModal(ProcessusAddComponent, "lg", true, "static");
  }

  /**
   * Afficher les détails d'un processus
   */
  showSysteme(row: Systeme) {
    this.systemeService.setSysteme(row);
    this.openModal(ProcessusShowComponent, "lg", true, "static");
  }

  /**
   * Modifier un processus
   */
  editSysteme(row: Systeme) {
    this.systemeService.setSysteme(row);
    this.systemeService.edit = true;
    this.openModal(ProcessusAddComponent, "lg", true, "static");
  }

  /**
   * Supprimer un processus
   */
  delete(item: Systeme) {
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
          const deletion = this.systemeService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                const index = this.systemes.findIndex((x) => x.id === item.id);
                if (index !== -1) {
                  this.systemes.splice(index, 1);
                }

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
   * Supprimer plusieurs éléments sélectionnés
   */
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
   * Gérer le changement de sélection dans le tableau
   */
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData;
    this.isdeleteView = this.selectedRowsData.length > 0;
  }

  /**
   * Imprimer la liste
   */
  onPrinter() {
    // this.systemeService.printer("LISTE", this.userSession.uuid, this.filter);
  }

  /**
   * Imprimer un processus spécifique
   */
  printerSysteme(row: Systeme): void {
    // this.systemeService.printer("SHOW", this.userSession.uuid, row.uuid);
  }

  /**
   * Exporter les données
   */
  onExport() {
    // this.systemeService.export(this.userSession.uuid, this.filter);
  }

  /**
   * Ouvrir le modal d'importation
   */
  onImportation() {
    this.modalService.dismissAll();
    const ImportationComponent = null;
    const modalRef = this.modalService.open(ImportationComponent);
    modalRef.componentInstance.type = this.type;

    modalRef.result.then(
      (result: any) => {
        if (result === "success") {
          this.loadSystemes(); // Recharger les données
        }
      },
      (reason) => {}
    );
  }

  /**
   * Générer un modèle d'importation
   */
  onModel() {
    // this.systemeService.getGenerer();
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
        if (result === "new" || result === "updated") {
          this.loadSystemes(true); // Recharger les données
        }
      },
      (reason) => {}
    );
  }

  /**
   * Getter pour accéder aux contrôles du formulaire
   */
  get f() {
    return this.filterForm.controls;
  }
}