import { Component, Input, OnInit, OnDestroy } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { Subscription } from "rxjs";
import Swal from "sweetalert2";

import { AnneeAddComponent } from "../annee-add/annee-add.component";
import { AnneeShowComponent } from "../annee-show/annee-show.component";
import { GlobalComponent } from "src/app/global-component";
import { Annee } from "@core/models/setting/annee";
import { AnneeService } from "@core/services/setting/annee.service";
import { Globals } from "@core/helpers/globals";
import { FilterService } from "@core/services/other/filter.service";
import { TokenStorageService } from "@core/services/extra/token-storage.service";

@Component({
  selector: "app-annee-list",
  templateUrl: "./annee-list.component.html",
  styleUrls: ["./annee-list.component.scss"],
})
export class AnneeListComponent implements OnInit, OnDestroy {
  @Input() annees: Annee[] = [];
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
  type = "ANNEE";
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Subscriptions
  unsubscribe: Subscription[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private modalService: NgbModal,
    private anneeService: AnneeService,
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
    this.loadAnnees();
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
      name: [null],
      dateC: [null],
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
        dataField: "dateCreation", // ← Pointer vers la propriété transformée
        caption: "Date de création",
        datatype: "string", // ← string car déjà formatée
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
      { label: "Années d'exercice", active: true },
    ];
  }

  /**
   * Charger les années si elles ne sont pas fournies en Input
   */
  loadAnnees(refress?) {
    if (!this.annees || this.annees.length === 0 || refress) {
      this.isLoading = true;
      const subscription = this.anneeService.index().subscribe(
        (res: Annee[]) => {
          // Transformation des données avec formatage de la date
          this.annees = res.map(item => ({
            ...item,                    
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
          console.error("Erreur lors du chargement des années:", error);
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
    
    this.annees = [];
    this.filterService.search(filterData, 'rh/absence', null).subscribe(res => {      
      // Transformation des données filtrées avec formatage de la date
      this.annees = res.data.map(item => ({
        ...item,                    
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
    }, err => { 
      this.isLoading = false;
    });
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.loadAnnees(); // Recharger les données
  }

  /**
   * Ajouter une nouvelle année
   */
  addAnnee() {
    this.modalService.dismissAll();
    this.anneeService.edit = false;
    this.openModal(AnneeAddComponent, "md", true, "static");
  }

  /**
   * Afficher les détails d'une année
   */
  show(row: Annee) {
    this.anneeService.setAnnee(row);
    this.openModal(AnneeShowComponent, "md", true, "static");
  }

  /**
   * Modifier une année
   */
  edit(row: Annee) {
    this.anneeService.setAnnee(row);
    this.anneeService.edit = true;
    this.openModal(AnneeAddComponent, "md", true, "static");
  }

  /**
   * Supprimer une année
   */
  delete(item: Annee) {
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
          const deletion = this.anneeService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                const index = this.annees.findIndex((x) => x.id === item.id);
                if (index !== -1) {
                  this.annees.splice(index, 1);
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
    this.anneeService.printer("LISTE", this.userSession.uuid, this.filter);
  }

  /**
   * Imprimer une année spécifique
   */
  printerAnnee(row: Annee): void {
    this.anneeService.printer("SHOW", this.userSession.uuid, row.uuid);
  }

  /**
   * Exporter les données
   */
  onExport() {
    this.anneeService.export(this.userSession.uuid, this.filter);
  }

  /**
   * Ouvrir le modal d'importation
   */
  onImportation() {
    this.modalService.dismissAll();
    const ImportationComponent = null
    const modalRef = this.modalService.open(ImportationComponent);
    modalRef.componentInstance.type = this.type;

    modalRef.result.then(
      (result: any) => {
        if (result === "success") {
          this.loadAnnees(); // Recharger les données
        }
      },
      (reason) => {}
    );
  }

  /**
   * Générer un modèle d'importation
   */
  onModel() {
    this.anneeService.getGenerer();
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
          this.loadAnnees(true); // Recharger les données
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