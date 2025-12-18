import { MarcheService } from '@core/services/dmc/marche.service';
import {Component, Input, OnInit} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { Router } from '@angular/router';
import { NgxPermissionsService } from 'ngx-permissions';
import {UntypedFormBuilder, UntypedFormGroup} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {environment} from "@env/environment";
import {MarcheShowComponent} from "@pages/dmc/marche/marche-show/marche-show.component";
import Swal from "sweetalert2";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {FilterService} from "@services/other/filter.service";
import {MarcheContratAddComponent} from "@pages/dmc/marche/contrat/contrat-add/contrat-add.component";

@Component({
  selector: 'app-contrat-list',
  templateUrl: './contrat-list.component.html',
  styleUrls: ['./contrat-list.component.scss']
})
export class ContratListComponent implements OnInit {
  @Input() parent: string = '';
  @Input() contrats: any[] = [];
  @Input() isChild: boolean = false;
  @Input() marche: any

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
    private marcheService: MarcheService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private filterService: FilterService,
    private contratMarcheService: ContratMarcheService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.getContrats();
      this.getBreadCrumbItems();
      this.getFilterDataHelper();
      const groupe = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(groupe);
    }
    console.log(this.marche)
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

  getContrats() {
    this.contrats = [];
    this.isLoading = true;
    this.contratMarcheService.index(null, null).subscribe((res) => {
      if(res) {
        this.contrats = res;
        this.isLoading = false;
      }
    }, error => { });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['CONTRAT_MARCHE'],
      numero: [null],
      designation: [null],
      tiers: [null],
      dateD: [null],
      dateF: [null],
      count: [25],
    })
  }

  onFilter() {
    this.contrats = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'dmc/marche', null).subscribe(
        res => {
          this.contrats = res.data;
          this.isLoading = false;
        }, err => { }
    )
  }

  getFilterDataHelper() {
    this.contratMarcheService.getFilterData().subscribe(data => {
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
        MarcheContratAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: false, marche: this.marche }
    );
  }
  onEdit(contrat: any) {
    this.openModal(
        MarcheContratAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: true, contrat: contrat, marche: this.marche }
    );
  }

  onShow(contrat: any) {
    this.router.navigateByUrl(`/admin/dmc/contrat/show/${contrat.uuid}`)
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
            this.getContrats();
          }
        },
        (reason) => {}
    );
  }

  onDelete(contrat: any) {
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
        this.marcheService.delete(contrat.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.contrats;
          } else {
            this.getContrats();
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
    if (etat === "RESILIE"  || etat === "EXPIRER") {
      badgeColor = "danger";
    } else if (etat === "ACTIF") {
      badgeColor = "success";
    } else if (etat === "INACTIF") {
      badgeColor = "warning";
    }
    return badgeColor;
  }

  getEtatLibelle(etat: string) {
    let libelle = "";
    if (etat === "RESILIE") {
      libelle = "RÉSILIÉ";
    } else if (etat === "ACTIF") {
      libelle = "ACTIF";
    } else if (etat === "INACTIF") {
      libelle = "INACTIF";
    } else if (etat === "EXPIRER") {
      libelle = "EXPIRÉ";
    }
    return libelle;
  }

  getNiveauBadgeColor(niveau: string) {
    let badge = "";
    if (niveau === "REJETE") {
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
