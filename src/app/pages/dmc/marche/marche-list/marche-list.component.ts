import { Router } from '@angular/router';
import {Component, Input, OnInit} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MarcheService } from '@core/services/dmc/marche.service';
import { NgxPermissionsService } from 'ngx-permissions';
import {EmitterService} from "@services/extra/emitter.service";
import {UntypedFormBuilder, UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../global-component";
import {environment} from "@env/environment";
import {FilterService} from "@services/other/filter.service";
import {TokenStorageService} from "@services/extra/token-storage.service";
import Swal from "sweetalert2";
import {ContratAddComponent} from "@pages/rh/agent/contrat/contrat-add/contrat-add.component";
import {Contrat} from "@models/rh/contrat";
import {ContratShowComponent} from "@pages/rh/agent/contrat/contrat-show/contrat-show.component";
import {MarcheAddComponent} from "@pages/dmc/marche/marche-add/marche-add.component";
import {MarcheShowComponent} from "@pages/dmc/marche/marche-show/marche-show.component";

@Component({
  selector: 'app-marche-list',
  templateUrl: './marche-list.component.html',
  styleUrls: ['./marche-list.component.scss']
})
export class MarcheListComponent implements OnInit {
  @Input() parent: string = '';
  @Input() marches: any[] = [];
  @Input() isChild: boolean = false;

  currentUser: any;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  breadCrumbItems!: Array<{}>;

  tiers: any[] = [];

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  publicUrl = environment.publicUrl;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private marcheService: MarcheService,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
    this.initFilterForm();
  }
  ngOnInit() {
    if(!this.isChild) {
      this.getMarches();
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

  getMarches() {
    this.marches = [];
    this.isLoading = true;
    this.marcheService.index(null, null).subscribe((res) => {
      if(res) {
        this.marches = res;
        this.isLoading = false;
      }
    }, error => { });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['OFFRE'],
      numero: [null],
      designation: [null],
      tiers: [null],
      dateD: [null],
      dateF: [null],
      count: [25],
    })
  }

  onFilter() {
    this.marches = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'dmc/marche', null).subscribe(
        res => {
          this.marches = res.data;
          this.isLoading = false;
        }, err => { }
    )
  }

  getFilterDataHelper() {
    this.marcheService.getFilterData().subscribe(data => {
      for (const key in data.tiers) {
        this.tiers.push({
          key: data.tiers[key].id,
          value: data.tiers[key].nom
        });
      }
    });
  }

  onAdd() {
    this.openModal(
        MarcheAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: false }
    );
  }
  onEdit(marche: any) {
    this.openModal(
        MarcheAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, marche: marche }
    );
  }

  onShow(marche: any) {
    this.router.navigateByUrl(`/admin/dmc/marche/show/${marche.uuid}`)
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
            this.getMarches();
          }
        },
        (reason) => {}
    );
  }

  onDelete(marche: any) {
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
        this.marcheService.delete(marche.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.marches;
          } else {
            this.getMarches();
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
    this.filterForm.get('type')?.setValue('OFFRE');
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

  onReturnLibelle(value) {
    if (value === "BUREAU_ETUDE") {
      return 'Bureau d\'étude'
    } else if (value === "MISSION_CONTROLE") {
      return 'Mission de contrôle'
    } else if (value === "ENTREPRISE_TRAVAUX") {
      return 'Entreprise de travaux'
    } else if (value ===  "FOURNISSEUR_PRESTATAIRE") {
      return 'Fournisseur / prestataire'
    } else {
      return 'Tiers'
    }
  }
}

