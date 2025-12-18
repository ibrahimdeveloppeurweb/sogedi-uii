import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { LotService } from '@core/services/dmc/lot.service';
import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ImportPlanningComponent } from '@pages/dmc/marche/lot/planning-list/import-planning/import-planning.component';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-planning-projet',
  templateUrl: './planning-projet.component.html',
  styleUrl: './planning-projet.component.scss'
})
export class PlanningProjetComponent {

    @Input() parent: string = '';
    @Input() plannings: any[] = [];
    @Input() isChild: boolean = false;
  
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
        private planningProjetService: PlanningProjetService,
        private tokenService: TokenStorageService,
        private permissionsService: NgxPermissionsService
    ) {
    }
  
    ngOnInit(): void {
      if(!this.isChild) {
        this.getPlannings();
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
        { label: 'Plannings Projets', active: true }
      ];
    }
  
    getPlannings() {
      this.plannings = [];
      this.isLoading = true;
      this.planningProjetService.index(null, null).subscribe((res) => {
        if(res) {
          this.plannings = res;
          this.isLoading = false;
        }
      }, error => { });
    }
  
    onShow(planning: any) {
      this.router.navigateByUrl(`/admin/dmc/lot/planning/${planning.uuid}/gantt`)
      // this.router.navigateByUrl(`/admin/dmc/lot/planning/gantt`)
    }
  
    sendToValidation(item) {
      let title = 'Êtes-vous sur d\'envoyer ce planning projet en validation ?'
      Swal.fire({
        title: '',
        text: title,
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
        confirmButtonColor: '#1bc943',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          const data = { uuid: item.uuid };
          console.log(data)
          this.planningProjetService.soumettre(data).subscribe((res: any) => {
            if (res.status === 'success') {
              Swal.fire('', 'La soumission à la validation a été éffectuée avec succès !', 'success');
              this.planningProjetService.index(item?.lot?.uuid).subscribe((res) => {
                console.log(res)
                this.plannings = res
              }, error => {});
            }
          });
        }
      });
    }
  
    sendToRevision(item) {
      let title = 'Êtes-vous sur d\'envoyer ce planning projet en révision ?'
      Swal.fire({
        title: '',
        text: title,
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: '<i class="fas fa-paper-plane"></i> Envoyer',
        confirmButtonColor: '#1bc943',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          const data = { uuid: item.uuid };
          console.log(data)
          this.dqService.revision(data).subscribe((res: any) => {
            if (res.status === 'success') {
              Swal.fire('', 'L\'envoi à la révision a été éffectuée avec succès !', 'success');
              this.planningProjetService.index(item?.lot?.uuid).subscribe((res) => {
                console.log(res)
                this.plannings = res
              }, error => {});
            }
          });
        }
      });
    }
  
    import(planning) {
      if ((planning.validate === "BROUILLON" || planning.validate === "REVISION") && planning.etat !== 'VALIDE') {
        this.modalService.dismissAll();
        this.lotService.setLot(planning.lot)
        this.planningProjetService.setPlanning(planning)
        this.openModal(ImportPlanningComponent, "xl", true, "static", false, false, "", {type: 'PLANNING'});
      } else {
        Swal.fire('', 'Impossible d\'importer le planning projet si celui-ci est déjà validé ou soumit à validation.', 'warning');
      }
    }
  
    onDelete(planning: any) {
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
          this.planningProjetService.delete(planning.uuid).subscribe((res:any) => {
            if(this.isChild) {
              this.plannings;
            } else {
              this.getPlannings();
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
          (result: any) => {},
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
