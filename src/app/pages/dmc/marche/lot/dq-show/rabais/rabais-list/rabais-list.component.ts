import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@theme/shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Router } from '@angular/router';
import { NgxPermissionsService } from 'ngx-permissions';
import { ToastrService } from 'ngx-toastr';
import { RabaisService } from '@core/services/dmc/rabais.service';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { RabaisAddComponent } from '../rabais-add/rabais-add.component';
import { RabaisShowComponent } from '../rabais-show/rabais-show.component';
import {UntypedFormBuilder, UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../../../global-component";
import {environment} from "@env/environment";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {FilterService} from "@services/other/filter.service";
import {OsService} from "@services/dmc/os.service";
import {OsAddComponent} from "@pages/dmc/marche/contrat/os/os-add/os-add.component";

@Component({
  selector: 'app-rabais-list',
  templateUrl: './rabais-list.component.html',
  styleUrls: ['./rabais-list.component.scss']
})
export class RabaisListComponent implements OnInit {

  @Input() parent: string = '';
  @Input() rabais: any[] = [];
  @Input() isChild: boolean = false;
  @Input() dq: any;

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
      private rabaisService: RabaisService,
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.getRabais();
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
      { label: 'Rabais', active: true }
    ];
  }

  getRabais() {
    this.rabais = [];
    this.isLoading = true;
    this.rabaisService.index(null).subscribe((res) => {
      if(res) {
        this.rabais = res;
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
    this.rabais = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'rabais', null).subscribe(
        res => {
          this.rabais = res.data;
          this.isLoading = false;
        }, err => { }
    )
  }

  getFilterDataHelper() {
    this.rabaisService.getFilterData().subscribe(data => {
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
        RabaisAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: false, dq: this.dq }
    );
  }
  onEdit(rabais: any) {
    this.openModal(
        RabaisAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, rabais: rabais }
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
            this.getRabais();
          }
        },
        (reason) => {}
    );
  }

  onDelete(rabais: any) {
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
        this.rabaisService.delete(rabais.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.rabais;
          } else {
            this.getRabais();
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
