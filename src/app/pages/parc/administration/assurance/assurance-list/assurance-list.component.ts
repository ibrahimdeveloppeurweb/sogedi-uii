import Swal from 'sweetalert2';
import { environment } from '@env/environment';
import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { Assurance } from '@core/models/parc-auto/assurance';
import { FilterService } from '@core/services/other/filter.service';
import { AssuranceService } from '@core/services/parc-auto/assurance.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { AssuranceAddComponent } from '../assurance-add/assurance-add.component';
import { AssuranceShowComponent } from '../assurance-show/assurance-show.component';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-assurance-list',
  templateUrl: './assurance-list.component.html',
  styleUrl: './assurance-list.component.scss'
})
export class AssuranceListComponent implements OnInit{

  currentUser: any;
  filterForm: FormGroup;
  assurances: Assurance[] = [];

  isTableView: boolean = false;
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;
  etatsRow = [
    { label: "Actif", value: "ACTIF" },
    { label: "Inactif", value: "INACTIF" },
    { label: "Expiré", value: "EXPIRE" },
  ];
  theming = GlobalComponent.theming;

  constructor(
      private modalService: NgbModal,
      private formBuilder: FormBuilder,
      private filterService: FilterService,
      private assuranceService: AssuranceService,
      private uploadService: FolderUploadService,
      private tokenService: TokenStorageService,
      private permissionsService: NgxPermissionsService
    ) {
      this.initFilterForm();
      this.currentUser = this.tokenService.getDataToken();
    }

  ngOnInit(): void {
    this.getBreadCrumbItems();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.getAssurance();
  }
  /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'PARC-AUTO', active: true },
      { label: 'Administrations', active: true },
      { label: 'Assurances', active: true }
    ];
  }
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['ASSURANCE'],
      name: [null],
      etat: [null],
      dateD: [null],
      dateF: [null],
      designation: [null],
      libelle: [null],
      code: [null],
      ordre: [null],
      count: [25],
      user: [null]
    })
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('ASSURANCE');
  }

  /** 
   * Filtre
   */
  onFilter() {
    this.assurances = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        this.assurances = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }
  getAssurance() {
   this.assurances = [];
      this.isLoading = true;
      this.assuranceService.index().subscribe((res) => {
        if(res) {
          this.assurances = res;
          console.log(res)
          this.isLoading = false;
        } 
      }, error => { });  
  }

  /**
     * Add assurance
     */
    add() {
      const modalRef = this.modalService.open(AssuranceAddComponent, {
        size: 'xl', centered: true, backdrop: 'static', animation: true
      })
      modalRef.result.then((result: any) => {})
    }
  
    show(assurance: Assurance) {
      const modalRef = this.modalService.open(AssuranceShowComponent, {
        size: 'xl', centered: true, backdrop: 'static', animation: true
      })
      modalRef.componentInstance.modalRefData = { edit:true, assurance: assurance }
      modalRef.result.then((result: any) => {})
    
    }

  
    edit(assurance: Assurance) {
      const modalRef = this.modalService.open(AssuranceAddComponent, {
        size: 'xl', centered: true, backdrop: 'static', animation: true
      })
      modalRef.componentInstance.modalRefData = { edit:true, assurance: assurance }
      modalRef.result.then((result: any) => {})
    }
  
    printer(assurance: Assurance) {
      this.assuranceService.printer('SHOW', this.currentUser.uuid, assurance.uuid);
    }
    onPrinter() {
    this.assuranceService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());

    }

    onExportList() {
    this.assuranceService.export(this.currentUser.uuid, this.filterForm.getRawValue());
    }

    onImport() {
      this.assuranceService.import(this.currentUser.uuid);
    }

    onGenerateImportModel() {
      this.assuranceService.getGenerer();
    }

  getAvatarImage(data:any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }
  delete(assurance: Assurance) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
        buttonsStyling: false
      });
      swalWithBootstrapButtons.fire({
        title: "Suppression",
        text: "Voulez-vous supprimer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          this.assuranceService.delete(assurance.uuid).subscribe({
            next:(res) => {
              if (res.status === 'success') {
                Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
                this.getAssurance();
              }
            }, error: (error) => {
              Swal.fire('Opération échouée', 'Erreur lors de la suppression de l\'assurance !', 'error');
              console.error("Erreur => ", error)
            },
          });
        } else if (result.dismiss === Swal.DismissReason.cancel) { }
      });
    }
  
   getEtatBadgeColor(etat: string): string {
    switch (etat) {
      case 'ACTIF':
        return 'success';
      case 'INACTIF':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getAssurance();
      }
    }, (reason) => {});
  }

}
