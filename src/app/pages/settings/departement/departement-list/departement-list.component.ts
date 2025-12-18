import { Component, OnInit } from "@angular/core";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { NgxPermissionsService } from "ngx-permissions";
import { GlobalComponent } from "src/app/global-component";
import { Departement } from "@core/models/setting/departement";
import { FilterService } from "@core/services/other/filter.service";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { PaginationService } from "@core/services/extra/pagination.service";
import { ImportComponent } from "@shared/components/import/import.component";
import { ImportationService } from "@core/services/other/importation.service";
import { DepartementService } from "@core/services/setting/departement.service";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { DepartementAddComponent } from "../departement-add/departement-add.component";
import { DepartementShowComponent } from "../departement-show/departement-show.component";
import Swal from "sweetalert2";
import { Subscription } from "rxjs";

@Component({
  selector: "app-departement-list",
  templateUrl: "./departement-list.component.html",
  styleUrl: "./departement-list.component.scss",
})
export class DepartementListComponent implements OnInit {
  currentUser: any;
  filter: any;
  isTableView: any;
  columns: any[] = [];
  searchTerm: string = "";
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  departement: Departement[] = [];
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  unsubscribe: Subscription[] = [];

  constructor(
    private modalService: NgbModal,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private paginationService: PaginationService,
    private importationService: ImportationService,
    private departementService: DepartementService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getDepartement();
    this.getColumns();
    this.getBreadCrumbItems();
  }

  /**
   * BreadCrumb
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: "Paramètre", active: true },
      { label: "Département", active: true },
    ];
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ["DEPARTEMENT"],
      libelle: [null],
      adjoint: [null],
      chef: [null],
      direction: [null],
      categorie: [null],
      ordre: [null],
      count: [25],
    });
  }

  getColumns() {
    return (this.columns = [
      {
        dataField: "libelle",
        caption: "Libellé",
        datatype: "string",
        alignment: "left",
      },
      {
        dataField: "direction",
        caption: "Direction",
        datatype: "direction",
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.direction ? `${row.direction.libelle} ` : "-",
      },
      {
        dataField: "chef",
        caption: "Chef",
        datatype: "string",
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.chef ? `${row.chef.title} ` : "PAS ENCORE ATTRIBUE",
      },
    ]);
  }

  /**
   * Open modal
   * @param content modal content
   */
  add() {
    this.openModal(
      DepartementAddComponent,
      "lg",
      true,
      "static",
      false,
      false,
      "",
      {
        edit: true,
      }
    );
  }

  edit(departement: Departement) {
    this.openModal(
      DepartementAddComponent,
      "lg",
      true,
      "static",
      false,
      false,
      "",
      {
        edit: true,
        departement: departement,
      }
    );
  }

  show(departement: Departement) {
    this.openModal(
      DepartementShowComponent,
      "lg",
      true,
      "static",
      false,
      false,
      "",
      {
        edit: true,
        departement: departement,
      }
    );
  }
  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys;
    this.selectedRowsData = event.selectedRowsData;
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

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
        if (result === "Success") {
          this.getDepartement();
        }
      },
      (reason) => {}
    );
  }
  getDepartement() {
    this.departementService.index(null, null).subscribe((res: any) => {
      this.departement = res;
    });
  }
  onPrinter() {
    this.departementService.printer(
      "LISTE",
      this.currentUser.uuid,
      this.filter
    );
  }

  printerFonction(row): void {
    this.departementService.printer("SHOW", this.currentUser.uuid, row.uuid);
  }

  onGenerateImportModel() {
    this.departementService.generateImportModel();
  }

  onImport() {
    this.openModal(ImportComponent, "md", true, "static", false, false, "", {
      type: "DEPARTEMENT",
    });
  }

  onExport() {
    this.departementService.export("LISTE", this.currentUser.uuid);
  }

  onFilter() {
    this.departement = [];

    this.filterService
      .search(this.filterForm.getRawValue(), "parametre", null)
      .subscribe(
        (res) => {
          this.departement = res.data;
        },
        (err) => {}
      );
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(25);
    this.filterForm.get("type")?.setValue("DEPARTEMENT");
  }

  ngOnDestroy(): void {}

  /**
   * Supprimer une année
   */
  delete(item: Departement) {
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
          const deletion = this.departementService.delete(item.uuid).subscribe(
            (res: any) => {
              if (res.status === "success") {
                const index = this.departement.findIndex(
                  (x) => x.id === item.id
                );
                if (index !== -1) {
                  this.departement.splice(index, 1);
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
}
