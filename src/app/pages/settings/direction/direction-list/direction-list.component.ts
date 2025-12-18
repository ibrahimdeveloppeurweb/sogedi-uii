import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { Direction } from '@core/models/setting/direction';
import { FilterService } from '@core/services/other/filter.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { PaginationService } from '@core/services/extra/pagination.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { ImportComponent } from '@shared/components/import/import.component';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { DirectionAddComponent } from '../direction-add/direction-add.component';
import { DirectionShowComponent } from '../direction-show/direction-show.component';
import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-direction-list',
  templateUrl: './direction-list.component.html',
  styleUrl: './direction-list.component.scss'
})
export class DirectionListComponent implements OnInit {

  currentUser: any;
  filter: any;
  isTableView: any;
  columns: any[] = [];
  searchTerm: string = '';
  direction: Direction[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  unsubscribe: Subscription[] = [];

  constructor(
    private modalService: NgbModal,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private directionService: DirectionService,
    private paginationService: PaginationService,
    private importationService: ImportationService,
    private permissionsService: NgxPermissionsService,
  ) {
    this.initFilterForm();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit(): void {
    this.getDirection();
    this.getColumns();
    this.getBreadCrumbItems();
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Paramètre', active: true },
      { label: 'Direction', active: true }
    ];
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['DIRECTION'],
      categorie: [null],
      libelle: [null],
      adjoint: [null],
      groupe: [null],
      ordre: [null],
      chef: [null],
      count: [25],
    })

  }

  getColumns() {
    return this.columns = [
      {
        dataField: 'libelle',
        caption: "Libellé",
        datatype: 'string',
        alignment: "left"
      },
      {
        dataField: 'groupe',
        caption: "Groupe",
        datatype: 'string',
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.groupe ? `${row.groupe.libelle} ` : '—'
      },
      {
        dataField: 'sigle',
        caption: "Sigle",
        datatype: 'string',
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.sigle ? `${row.sigle} ` : '—'
      },
      {
        dataField: 'chef',
        caption: "Chef",
        datatype: 'string',
        alignment: "left",
        calculateCellValue: (row: any) =>
          row.chef ? `${row.chef.title} ` : 'PAS ENCORE ATTRIBUE'
      }
    ]
  }

  /**
 * Open modal
 * @param content modal content
 */
  add() {
    this.openModal(DirectionAddComponent, 'lg', true, 'static', false, false, '', {
      edit: true,

    });
  }

  edit(direction: Direction) {
    this.openModal(DirectionAddComponent, 'lg', true, 'static', false, false, '', {
      edit: true,
      direction: direction
    });
  }

  show(direction: Direction) {
    this.openModal(DirectionShowComponent, 'lg', true, 'static', false, false, '', {
      edit: true,
      direction: direction
    });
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
    content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string,
    centered: boolean = true,
    backdrop?: boolean | 'static',
    fullscreen?: boolean,
    scrollable?: boolean,
    windowClass?: string,
    datas?: any
  ) {

    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size, centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        scrollable: scrollable,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'Success') {
        this.getDirection();
      }
    }, (reason) => { });
  }
  getDirection() {
    this.directionService.index(null).subscribe((res: any) => {
      this.direction = res;
    })
  }
  onPrinter() {
    this.directionService.printer('LISTE', this.currentUser.uuid, this.filter);
  }

  printerFonction(row): void {
    this.directionService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  onGenerateImportModel() {
    this.directionService.generateImportModel();

  }

  onImport() {
    this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'DIRECTION' })
  }

  onExport() {
    this.directionService.export('LISTE', this.currentUser.uuid);
  }

  onFilter() {
    this.direction = []
    this.filterService.search(this.filterForm.getRawValue(), 'parametre', null).subscribe(
      res => {
        this.direction = res.data;
      }, err => { }
    )

  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('DIRECTION');
  }

  ngOnDestroy(): void {

  }

  delete(item: Direction) {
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
            const deletion = this.directionService.delete(item.uuid).subscribe(
              (res: any) => {
                if (res.status === "success") {
                    this.getDirection();                  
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
