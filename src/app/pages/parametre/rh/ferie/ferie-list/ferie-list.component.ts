import { Component, Input, OnInit, OnDestroy } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { Subscription } from "rxjs";
import Swal from "sweetalert2";

import { GlobalComponent } from "src/app/global-component";
import { Annee } from "@core/models/setting/annee";
import { AnneeService } from "@core/services/setting/annee.service";
import { Globals } from "@core/helpers/globals";
import { FilterService } from "@core/services/other/filter.service";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { FerieAddComponent } from "../ferie-add/ferie-add.component";
import { FerieShowComponent } from "../ferie-show/ferie-show.component";
import { JourFerieService } from "@core/services/setting/jour-ferie.service copy";
import { JourFerie } from "@core/models/setting/jour-ferie";

@Component({
  selector: 'app-ferie-list',
  templateUrl: './ferie-list.component.html',
  styleUrl: './ferie-list.component.scss'
})
export class FerieListComponent implements OnInit, OnDestroy {
  @Input() feries: JourFerie[] = [];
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
  type = "FERIE";
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Subscriptions
  unsubscribe: Subscription[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private modalService: NgbModal,
    private jourFerieService: JourFerieService,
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
    this.loadFeries();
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
        name: "dateFormat",
        dataField: "dateFormat",
        caption: "Jour férié",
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
   * Formatter une date au format dd/MM/yyyy
   */
  formatDate(dateString: string): string {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    
    // Vérifier si la date est valide
    if (isNaN(date.getTime())) return dateString;
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  /**
   * Formatter une date avec heure au format dd/MM/yyyy à HH:mm:ss
   */
  formatDateWithTime(dateString: string): string {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    
    // Vérifier si la date est valide
    if (isNaN(date.getTime())) return dateString;
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    
    return `${day}/${month}/${year} à ${hours}:${minutes}:${seconds}`;
  }

  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: "Paramètres", active: true },
      { label: "Jours feriés", active: true },
    ];
  }

  /**
   * Charger les Feries si elles ne sont pas fournies en Input
   */
  loadFeries(refress?) {
    if (!this.feries || this.feries.length === 0 || refress) {
      this.isLoading = true;
      const subscription = this.jourFerieService.index().subscribe(
        (res: any[]) => {
          // Transformation des données avec formatage de la date
          this.feries = res.map(item => ({
            ...item,
            date: this.formatDate(item.date),
            dateCreation: this.formatDateWithTime(item.createdAt)
          }));
          this.isLoading = false;
        },
        (error) => {
          console.error("Erreur lors du chargement des jours fériés:", error);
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
    
    this.feries = [];
    this.filterService.search(filterData, 'rh/absence', null).subscribe(res => {      
      // Transformation des données filtrées avec formatage de la date
      this.feries = res.data.map(item => ({
        ...item,
        date: this.formatDate(item.date),
        dateCreation: this.formatDateWithTime(item.createdAt)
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
    this.loadFeries(); // Recharger les données
  }

  /**
   * Ajouter une nouvelle année
   */
  add() {
    this.modalService.dismissAll();
    this.jourFerieService.edit = false;
    this.openModal(FerieAddComponent, "md", true, "static");
  }

  /**
   * Afficher les détails d'une année
   */
  show(row: Annee) {
    this.jourFerieService.setJourFerie(row);
    this.openModal(FerieShowComponent, "md", true, "static");
  }

  /**
   * Modifier une année
   */
  edit(row: Annee) {
    this.jourFerieService.setJourFerie(row);
    this.jourFerieService.edit = true;
    this.openModal(FerieAddComponent, "md", true, "static");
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
          const deletion = this.jourFerieService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                const index = this.feries.findIndex((x) => x.id === item.id);
                if (index !== -1) {
                  this.feries.splice(index, 1);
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
    this.jourFerieService.printer("LISTE", this.userSession.uuid, this.filter);
  }

  /**
   * Imprimer une année spécifique
   */
  printer(row: Annee): void {
    this.jourFerieService.printer("SHOW", this.userSession.uuid, row.uuid);
  }

  /**
   * Exporter les données
   */
  onExport() {
    this.jourFerieService.export(this.userSession.uuid, this.filter);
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
          this.loadFeries(); // Recharger les données
        }
      },
      (reason) => {}
    );
  }

  /**
   * Générer un modèle d'importation
   */
  onModel() {
    this.jourFerieService.getGenerer();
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
          this.loadFeries(true); // Recharger les données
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