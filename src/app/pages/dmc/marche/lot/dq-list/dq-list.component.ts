import { Component, Input, OnInit } from '@angular/core';
import { environment } from '@env/environment';
import {Router} from "@angular/router";
import {NgbModal} from "@ng-bootstrap/ng-bootstrap";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {NgxPermissionsService} from "ngx-permissions";
import {LotService} from "@services/dmc/lot.service";
import {DevisQuantitatifService} from "@services/dmc/devis-quantitatif.service";
import Swal from "sweetalert2";
import {DqAddComponent} from "@pages/dmc/marche/lot/dq-add/dq-add.component";

@Component({
  selector: 'app-dq-list',
  templateUrl: './dq-list.component.html',
  styleUrls: ['./dq-list.component.scss']
})
export class DqListComponent implements OnInit {
  @Input() parent: string = '';
  @Input() devisQuantitatifs: any[] = [];
  @Input() isChild: boolean = false;
  @Input() lot: any;

  currentUser: any;
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  breadCrumbItems!: Array<{}>;

  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];

  publicUrl = environment.publicUrl

  constructor(
      public router: Router,
      private modalService: NgbModal,
      private lotService: LotService,
      private dqService: DevisQuantitatifService,
      private tokenService: TokenStorageService,
      private permissionsService: NgxPermissionsService
  ) {
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.getDevisQuantitatifs();
      this.getBreadCrumbItems();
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
      { label: 'Devis Quantitatifs', active: true }
    ];
  }

  getDevisQuantitatifs() {
    this.devisQuantitatifs = [];
    this.isLoading = true;
    this.dqService.index(this.lot?.uuid, null).subscribe((res) => {
      if(res) {
        this.devisQuantitatifs = res;
        this.isLoading = false;
      }
    }, error => { });
  }

  onAdd() {
    this.openModal(
        DqAddComponent,
        "xl",
        true,
        "static",
        false,
        false,
        "",
        { edit: false, lot: this.lot }
    );
  }

  onShow(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}`)
  }

  onShowDQ(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}/gantt/DQ`)
  }

  onShowBPU(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}/gantt/BPU`)
  }

  onShowDQE(dq: any) {
    this.router.navigateByUrl(`/admin/dmc/dq/show/${dq.uuid}/gantt/DQE`)
  }

  onDelete(dq: any) {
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
        this.dqService.delete(dq.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.devisQuantitatifs;
          } else {
            this.getDevisQuantitatifs();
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
            this.getDevisQuantitatifs();
          }
        },
        (reason) => {}
    );
  }


  getStatusBadgeColor(validate: string) {
    let badgeColor = "";
    if (validate === "BROUILLON" ) {
      badgeColor = "warning";
    } else {
      badgeColor = "dark";
    }
    return badgeColor;
  }

  getStatusLibelle(validate: string) {
    let libelle = "";
    if (validate === "VALIDE") {
      libelle = "TRANSMIS";
    } else {
      libelle = validate;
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


  getEtatBadgeColor(etat: string) {
    let badgeColor = "";
    if (etat === "REJETE") {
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
    if (etat === "REJETE") {
      libelle = "REJETÉ";
    } else if (etat === "VALIDE") {
      libelle = "VALIDE";
    } else if (etat === "ATTENTE") {
      libelle = "ATTENTE";
    }
    return libelle;
  }

}
