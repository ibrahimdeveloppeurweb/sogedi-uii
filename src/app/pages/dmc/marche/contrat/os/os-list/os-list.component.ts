import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { OsService } from '@core/services/dmc/os.service';
import { OsAddComponent } from '../os-add/os-add.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {UntypedFormBuilder, UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../../global-component";
import {Router} from "@angular/router";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {FilterService} from "@services/other/filter.service";
import {environment} from "@env/environment";

@Component({
  selector: 'app-os-list',
  templateUrl: './os-list.component.html',
  styleUrls: ['./os-list.component.scss']
})
export class OsListComponent implements OnInit {
  @Input() parent: string = '';
  @Input() ordresServices: any[] = [];
  @Input() isChild: boolean = false;
  @Input() contrat: any;

  @Output() length = new EventEmitter<any>();

  currentUser: any;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  breadCrumbItems!: Array<{}>;

  types: any[] = [];

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  publicUrl = environment.publicUrl;

  constructor(
      public router: Router,
      private modalService: NgbModal,
      private formBuilder: UntypedFormBuilder,
      private tokenService: TokenStorageService,
      private permissionsService: NgxPermissionsService,
      private filterService: FilterService,
      private ordreService: OsService,
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.getOs();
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
      { label: 'Ordres de services', active: true }
    ];
  }

  getOs() {
    this.ordresServices = [];
    this.isLoading = true;
    this.ordreService.index(null, null).subscribe((res) => {
      if(res) {
        this.ordresServices = res;
        this.length.emit(res.length);
        console.log(res.length);
        this.isLoading = false;
      }
    }, error => { });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['OS'],
      types: [null],
      dateOs: [null],
      count: [25],
    })
  }

  onFilter() {
    this.ordresServices = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'os', null).subscribe(
        res => {
          this.ordresServices = res.data;
          this.isLoading = false;
        }, err => { }
    )
  }

  getFilterDataHelper() {
    this.ordreService.getFilterData().subscribe(data => {
      for (const key in data.tiers) {
        this.types.push({
          key: data.types[key].id,
          value: data.types[key].libelle
        });
      }
    });
  }

  onAdd() {
    this.openModal(
        OsAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: false, contratM: this.contrat }
    );
  }
  onEdit(os: any) {
    this.openModal(
        OsAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, os: os }
    );
  }

  onShow(os: any) {
    //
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
            this.getOs();
          }
        },
        (reason) => {}
    );
  }

  onDelete(os: any) {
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
        this.ordreService.delete(os.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.ordresServices;
          } else {
            this.getOs();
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


  getEtatBadgeColor(etat: string) {
    let badgeColor = "";
    if (etat === "INVALIDE") {
      badgeColor = "danger";
    } else if (etat === "VALIDE") {
      badgeColor = "success";
    } else if (etat === "ATTENTE") {
      badgeColor = "warning";
    }
    return badgeColor;
  }

  getEtatLibelle(etat: string) {
    let libelle = "";
    if (etat === "INVALIDE") {
      libelle = "INVALIDE";
    } else if (etat === "VALIDE") {
      libelle = "VALIDE";
    } else if (etat === "ATTENTE") {
      libelle = "ATTENTE";
    }
    return libelle;
  }

  getNiveauBadgeColor(niveau: string) {
    let badge = "";
    if (niveau === "INVALIDE") {
      badge = "danger";
    } else if (niveau === "VALIDE") {
      badge = "success";
    } else if (niveau === "ATTENTE") {
      badge = "warning";
    } else {
      badge = "secondary";
    }
    return badge;
  }
}
