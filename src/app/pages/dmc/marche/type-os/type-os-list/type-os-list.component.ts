import { Component, Input, OnInit } from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {Globals} from "@core/helpers/globals";
import {Subscription} from "rxjs";
import {FilterService} from "@services/other/filter.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {NgxPermissionsService} from "ngx-permissions";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {TypeOsService} from "@services/dmc/type-os.service";
import {TypeOsShowComponent} from "@pages/dmc/marche/type-os/type-os-show/type-os-show.component";
import Swal from "sweetalert2";
import {TypeOsAddComponent} from "@pages/dmc/marche/type-os/type-os-add/type-os-add.component";

@Component({
  selector: 'app-type-os-list',
  templateUrl: './type-os-list.component.html',
  styleUrls: ['./type-os-list.component.scss']
})
export class TypeOsListComponent implements OnInit {

  @Input() types: any[];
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
  userSession = Globals.user;
  filter: any;
  columns: any[] = [];

  // Subscriptions
  unsubscribe: Subscription[] = [];

  constructor(
      private formBuilder: FormBuilder,
      private filterService: FilterService,
      private modalService: NgbModal,
      private typeOsService: TypeOsService,
      private permissionsService: NgxPermissionsService,
      private tokenService: TokenStorageService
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
    this.loadTypes();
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
      dateC: [null],
      count: [10],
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
      { label: "Les types d'OS", active: true },
    ];
  }

  loadTypes() {
    if (!this.types || this.types.length === 0) {
      this.isLoading = true;
      const subscription = this.typeOsService.index().subscribe(
          (res: any[]) => {
            this.types = res;
            this.isLoading = false;
          },
          (error) => {
            console.error("Erreur lors du chargement des types d'OS:", error);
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

    this.filterService.search(filterData, 'dmc/marche', null).subscribe(res => {
      this.types = res.data;
      return this.types;
    }, err => { })


    // Pour l'exemple, on simule un filtrage local
    setTimeout(() => {
      this.isLoading = false;
    }, 1000);
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
    this.loadTypes(); // Recharger les données
  }


  addType() {
    this.modalService.dismissAll();
    this.typeOsService.edit = false;
    this.openModal(TypeOsAddComponent, "md", true, "static");
  }

  showType(row: any) {
    console.log('row',row)

    this.typeOsService.setTypeOs(row);
    this.openModal(TypeOsShowComponent, "md", true, "static");
  }

  editType(row: any) {
    this.typeOsService.setTypeOs(row);
    this.typeOsService.edit = true;
    this.openModal(
        TypeOsAddComponent,
        "md",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, modeleDq: row }
    );
  }

  delete(item: any) {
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
            const deletion = this.typeOsService.delete(item.uuid).subscribe(
                (res: any) => {
                  if (res.status === "success") {
                    const index = this.types.findIndex((x) => x.id === item.id);
                    if (index !== -1) {
                      this.types.splice(index, 1);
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
    // this.typeOsService.printer("LISTE", this.userSession.uuid, this.filter);
  }

  printerType(row: any): void {
    // this.typeOsService.printer("SHOW", this.userSession.uuid, row.uuid);
  }

  /**
   * Exporter les données
   */
  onExport() {
    // this.typeOsService.export("LISTE",this.userSession.uuid, this.filter);
  }

  /**
   * Ouvrir le modal d'importation
   */
  onImportation() {
    this.modalService.dismissAll();
    const ImportationComponent = null
    const modalRef = this.modalService.open(ImportationComponent);
    modalRef.componentInstance.type = 'TYPE_OS';

    modalRef.result.then(
        (result: any) => {
          if (result === "success") {
            this.loadTypes(); // Recharger les données
          }
        },
        (reason) => {}
    );
  }

  /**
   * Générer un modèle d'importation
   */
  onModel() {
    // this.typeOsService.getGenerer();
  }

  /**
   * Ouvrir un modal
   */
  openModal(
      content: any,
      size?: "sm" | "md" | "lg" | "xl" | string,
      centered: boolean = true,
      backdrop?: boolean | "static",
      fullscreen?: boolean,
      scrollable?: boolean,
      windowClass?: string,
      datas?: any
  ) {
    const modalRef = this.modalService?.open(content, {
      ariaLabelledBy: "modal-basic",
      size: size,
      centered: centered,
      backdrop: backdrop,
      windowClass: windowClass,
      fullscreen: fullscreen,
      scrollable: scrollable,
      animation: true,
    });

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then(
        (result: any) => {
          if (result === "new" || result === "updated") {
            this.loadTypes(); // Recharger les données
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
