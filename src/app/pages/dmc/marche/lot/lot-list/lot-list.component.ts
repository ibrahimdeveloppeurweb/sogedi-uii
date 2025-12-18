import {Component, Input, OnInit} from '@angular/core';
import { NgxPermissionsService } from 'ngx-permissions';
import {UntypedFormBuilder, UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {environment} from "@env/environment";
import {Router} from "@angular/router";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {FilterService} from "@services/other/filter.service";
import {LotService} from "@services/dmc/lot.service";
import {MarcheContratAddComponent} from "@pages/dmc/marche/contrat/contrat-add/contrat-add.component";
import {MarcheShowComponent} from "@pages/dmc/marche/marche-show/marche-show.component";
import Swal from "sweetalert2";
import {LotShowComponent} from "@pages/dmc/marche/lot/lot-show/lot-show.component";

@Component({
  selector: 'app-lot-list',
  templateUrl: './lot-list.component.html',
  styleUrls: ['./lot-list.component.scss']
})
export class LotListComponent implements OnInit {
  @Input() parent: string = '';
  @Input() lots: any[] = [];
  @Input() isChild: boolean = false;

  currentUser: any;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  breadCrumbItems!: Array<{}>;

  marches: any[] = [];

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  publicUrl = environment.publicUrl;

  constructor(
      public router: Router,
      private modalService: NgbModal,
      private lotService: LotService,
      private formBuilder: UntypedFormBuilder,
      private tokenService: TokenStorageService,
      private permissionsService: NgxPermissionsService,
      private filterService: FilterService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.getLots();
      this.getBreadCrumbItems();
      this.getFilterDataHelper();
      const groupe = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(groupe);
    }
    this.currentUser = this.tokenService.getDataToken();
  }

  /**
   * BreadCrumb
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Marchés & Contrats', active: true },
      { label: 'Marchés', active: true }
    ];
  }

  getLots() {
    this.lots = [];
    this.isLoading = true;
    this.lotService.index(null).subscribe((res) => {
      if(res) {
        this.lots = res;
        this.isLoading = false;
      }
    }, error => { });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['LOT'],
      numero: [null],
      designation: [null],
      marche: [null],
      createdAt: [null],
      count: [25],
    })
  }

  onFilter() {
    this.lots = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'dmc/marche', null).subscribe(
        res => {
          this.lots = res.data;
          this.isLoading = false;
        }, err => { }
    )
  }

  getFilterDataHelper() {
    this.lotService.getFilterData().subscribe(data => {
      for (const key in data.tiers) {
        this.marches.push({
          key: data.marches[key].id,
          value: data.marches[key].titre
        });
      }
    });
  }

  /*onAdd() {
    this.openModal(
        LotAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: false }
    );
  }

  onEdit(lot: any) {
    this.openModal(
        LotAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, lot: lot }
    );
  }*/

  onShow(lot: any) {
    this.router.navigateByUrl(`/admin/dmc/lot/show/${lot.uuid}`)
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
          if (result === "new") {
            this.getLots();
          }
        },
        (reason) => {}
    );
  }

  onDelete(lot: any) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.lotService.delete(lot.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.lots;
          } else {
            this.getLots();
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }


  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('CONTRAT_MARCHE');
  }

  get f() {
    return this.filterForm.controls;
  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 28) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }
}
