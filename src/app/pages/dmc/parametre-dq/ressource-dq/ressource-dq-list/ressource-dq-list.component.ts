import { Component, Input, OnInit } from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {Globals} from "@core/helpers/globals";
import {Subscription} from "rxjs";
import {FilterService} from "@services/other/filter.service";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {NgxPermissionsService} from "ngx-permissions";
import {TokenStorageService} from "@services/extra/token-storage.service";
import Swal from "sweetalert2";
import {RessourceDqService} from "@services/dmc/ressource-dq.service";
import {
  RessourceDqShowComponent
} from "@pages/dmc/parametre-dq/ressource-dq/ressource-dq-show/ressource-dq-show.component";
import {
  RessourceDqAddComponent
} from "@pages/dmc/parametre-dq/ressource-dq/ressource-dq-add/ressource-dq-add.component";

@Component({
  selector: 'app-ressource-dq-list',
  templateUrl: './ressource-dq-list.component.html',
  styleUrls: ['./ressource-dq-list.component.scss']
})
export class RessourceDqListComponent implements OnInit {
  @Input() ressources: any[];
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
      private ressourceDqService: RessourceDqService,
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
    this.loadRessources();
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
      { label: "Les ressources DQ", active: true },
    ];
  }

  loadRessources() {
    if (!this.ressources || this.ressources.length === 0) {
      this.isLoading = true;
      const subscription = this.ressourceDqService.index().subscribe(
          (res: any[]) => {
            this.ressources = res;
            this.isLoading = false;
          },
          (error) => {
            console.error("Erreur lors du chargement des ressources DQ:", error);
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
      this.ressources = res.data;
      return this.ressources;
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
    this.loadRessources(); // Recharger les données
  }


  addRessource() {
    this.modalService.dismissAll();
    this.ressourceDqService.edit = false;
    this.openModal(RessourceDqAddComponent, "xl", true, "static");
  }

  showRessource(row: any) {
    console.log('row',row)

    this.ressourceDqService.setRessource(row);
    this.openModal(RessourceDqShowComponent, "xl", true, "static");
  }

  editRessource(row: any) {
    this.ressourceDqService.setRessource(row);
    this.ressourceDqService.edit = true;
    this.openModal(
        RessourceDqAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, ressource: row }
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
            const deletion = this.ressourceDqService.delete(item.uuid).subscribe(
                (res: any) => {
                  if (res.status === "success") {
                    const index = this.ressources.findIndex((x) => x.id === item.id);
                    if (index !== -1) {
                      this.ressources.splice(index, 1);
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
    // this.ressourceDqService.printer("LISTE", this.userSession.uuid, this.filter);
  }

  printerRessource(row: any): void {
    // this.ressourceDqService.printer("SHOW", this.userSession.uuid, row.uuid);
  }

  /**
   * Exporter les données
   */
  onExport() {
    // this.ressourceDqService.export("LISTE",this.userSession.uuid, this.filter);
  }

  /**
   * Ouvrir le modal d'importation
   */
  onImportation() {
    this.modalService.dismissAll();
    const ImportationComponent = null
    const modalRef = this.modalService.open(ImportationComponent);
    modalRef.componentInstance.type = 'RESSOURCE_DQ';

    modalRef.result.then(
        (result: any) => {
          if (result === "success") {
            this.loadRessources(); // Recharger les données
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
            this.loadRessources(); // Recharger les données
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
