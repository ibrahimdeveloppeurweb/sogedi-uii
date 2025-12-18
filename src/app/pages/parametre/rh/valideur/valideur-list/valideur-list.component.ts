import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Valideur } from '@core/models/setting/valideur';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ValideurService } from '@core/services/setting/valideur.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { SharedModule } from "@shared/shared.module";
import { ValideurAddComponent } from '../valideur-add/valideur-add.component';

@Component({
  selector: 'app-valideur-list',
  templateUrl: './valideur-list.component.html',
  styleUrl: './valideur-list.component.scss',
})
export class ValideurListComponent implements OnInit {


  @Input() valideurs: Valideur[] = [];
    @Input() action: boolean = true;
  
    filterForm: FormGroup;
    breadCrumbItems!: Array<{}>;
    counts = GlobalComponent.counts;
    isdeleteView: boolean = false;
    isLoading: boolean = false;
    filterCollapsed: boolean = false;
  
    selectedRowKeys: any[] = [];
    selectedRowsData: any[] = [];
  
    type = "VALIDEUR";
    userSession = Globals.user;
    filter: any;
    columns: any[] = [];
    unsubscribe: Subscription[] = [];

    constructor(
      private modalService: NgbModal,
      private emitter: EmitterService,
      private formBuilder: FormBuilder,
      private filterService: FilterService,
      private valideurService: ValideurService,
      private tokenService : TokenStorageService,
      private permissionsService: NgxPermissionsService
    ){
      this.initFilterForm();
      this.getColumns();

      const permissions = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(permissions);
    }
    ngOnInit(){
      this.loadValideur()
    }

    addValideur() {
      this.openModal(ValideurAddComponent,"md", true, "static", false, false, "", { edit: false } );
    }
    editValideur(valideurs: Valideur) {
      this.openModal( ValideurAddComponent, "md", true, "static", false, false, "", { edit: true, valideurs: valideurs }
          );
    }

    deleteMultiple() {
    throw new Error('Method not implemented.');
    }
    onPrinter() {
    }
    printerValider($event: Event) {
    }
    getColumns() {
      this.columns = [
        {
          name: "detail",
          dataField: "detail",
          caption: "Libellé",
          datatype: "string",
          alignment: "left",
        },
        {
          name: "lien",
          dataField: "lien",
          caption: "Lien",
          datatype: "string",
          alignment: "left",
        },
        {
          name: "permission",
          dataField: "permission",
          caption: "Permission",
          datatype: "string",
          alignment: "left",
        },
        {
          name: "dateCreation",
          dataField: "dateCreation",
          caption: "Date de création",
          datatype: "string",
          alignment: "left",
        }
      ];
    }

    onFilter() {
    const filterData = this.filterForm.getRawValue();
    this.isLoading = true;
    
    this.valideurs = [];
    const filterSubscription = this.filterService.search(filterData, 'setting/valideur', null).subscribe(
      res => {      
        this.valideurs = (res.data || []).map(item => Globals.formatCreatedAt(item));
        this.isLoading = false;
      }, 
      err => { 
        this.isLoading = false;
      }
    );
    this.unsubscribe.push(filterSubscription);
  }

  /**
   * Réinitialiser le formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get("count")?.setValue(10);
  }
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      name: [null],
      dateCreation: [null],
      count: [10],
      type: [this.type],
    });
  }
  loadValideur(refresh?) {
      if (!this.valideurs || this.valideurs.length === 0 || refresh) {
        this.isLoading = true;
        const subscription = this.valideurService.index().subscribe(
          (res: Valideur[]) => {
            // Formater les dates à la réception
            this.valideurs = (res || []).map(item => Globals.formatCreatedAt(item));
            this.isLoading = false;
          },
          (error) => {
            this.isLoading = false;
          }
        );
        this.unsubscribe.push(subscription);
      }
    }

  delete(item: Valideur) {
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
            const deletion = this.valideurService.delete(item.uuid).subscribe(
              (res: any) => {
                if (res.status === "success") {
                  this.loadValideur(true);          
  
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
     * Gérer le changement de sélection dans le tableau
     */
    handleSelectionChange(event: any) {
      this.selectedRowKeys = event.selectedRowKeys;
      this.selectedRowsData = event.selectedRowsData;
      this.isdeleteView = this.selectedRowsData.length > 0;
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
        if (result === "new") {
          this.loadValideur(true);
          console.log('je suis ciic')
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
