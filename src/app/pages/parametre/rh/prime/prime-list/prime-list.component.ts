import { Component, Input, OnInit } from "@angular/core";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { NgxPermissionsService } from "ngx-permissions";
import { Globals } from "@core/helpers/globals";
import { FilterService } from "@core/services/other/filter.service";
import { GlobalComponent } from "src/app/global-component";
import { FormBuilder, FormGroup } from "@angular/forms";
import { Subscription } from "rxjs";

import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { PrimeShowComponent } from "../prime-show/prime-show.component";
import { Prime } from "@core/models/rh/prime";
import { PrimeService } from "@core/services/rh/prime.service";
import { PrimeAddComponent } from "../prime-add/prime-add.component";
import { CategoryPrimeService } from "@core/services/rh/categorie-prime.service";

@Component({
  selector: 'app-prime-list',
  templateUrl: './prime-list.component.html',
  styleUrl: './prime-list.component.scss'
})
export class PrimeListComponent {
  @Input() primes: Prime[] = [];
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
  type = "PRIME";
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Subscriptions
  unsubscribe: Subscription[] = [];
 

  constructor(
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private modalService: NgbModal,
    private primeService: PrimeService,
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
    this.loadPrimes();
   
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
        name: "name",
        dataField: "niveau.libelle",
        caption: "Niveau",
        datatype: "string",
        alignment: "left",
      },
       {
        name: "prime",
        dataField: "prime",
        caption: "Prime de mission",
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
      { label: "Primes", active: true },
    ];
  }

  /**
   * Charger les primes si ils ne sont pas fournis en Input
   */
  loadPrimes(refresh?) {
    if (!this.primes || this.primes.length === 0 || refresh) {
      this.isLoading = true;
      const subscription = this.primeService.index().subscribe(
        (res: Prime[]) => {
          this.primes = (res || []).map(item => Globals.formatCreatedAt(item));          
          this.isLoading = false;
        },
        (error) => {
          console.error("Erreur lors du chargement des primes:", error);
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

    // Implémentation du filtrage
    this.isLoading = true;

    this.primes = [];
    this.filterService.search(filterData, "setting/prime", null).subscribe(
      (res) => {
        this.primes = (res.data || []).map(item => Globals.formatCreatedAt(item));          
        return this.primes;
      },
      (err) => {}
    );
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.loadPrimes(); // Recharger les données
  }

  /**
   * Tri des colonnes (pour votre tableau HTML)
   */
  sortField: string = "";
  sortDirection: "asc" | "desc" = "asc";

  onSort(field: string) {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
    } else {
      this.sortField = field;
      this.sortDirection = "asc";
    }

    this.primes.sort((a, b) => {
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
   * Ajouter un nouveau prime
   */
  addPrime() {
    this.modalService.dismissAll();
    this.primeService.edit = false;
    this.openModal(PrimeAddComponent, "md", true, "static");
  }

  /**
   * Afficher les détails d'un prime
   */
  showPrime(row: Prime) {
    this.primeService.setPrime(row);
    this.openModal(PrimeShowComponent, "md", true, "static");
  }

  /**
   * Modifier un prime
   */
  editPrime(row: Prime) {
    this.primeService.setPrime(row);
    this.primeService.edit = true;
    this.openModal(PrimeAddComponent, "md", true, "static");
  }

  /**
   * Supprimer un prime
   */
  delete(item: Prime) {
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
          const deletion = this.primeService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                const index = this.primes.findIndex((x) => x.id === item.id);
                if (index !== -1) {
                  this.primes.splice(index, 1);
                }

                Swal.fire({
                  title: "Supprimé!",
                  text: "L'enregistrement a été supprimé.",
                  icon: "success",                  
                  showConfirmButton: false,
                });
              }
            },
            (error) => {
              Swal.fire({
                title: "Erreur!",
                text: error?.error?.message,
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
    // this.primeService.printer("LISTE", this.userSession.uuid, this.filter);
  }

  /**
   * Imprimer un prime spécifique
   */
  printerPrime(row: Prime): void {
    // this.primeService.printer("SHOW", this.userSession.uuid, row.uuid);
  }

  /**
   * Exporter les données
   */
  onExport() {
    // this.primeService.export(this.userSession.uuid, this.filter);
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
          this.loadPrimes(); // Recharger les données
        }
      },
      (reason) => {}
    );
  }

  /**
   * Générer un modèle d'importation
   */
  onModel() {
    // this.primeService.getGenerer();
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
          this.loadPrimes(true); // Recharger les données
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
