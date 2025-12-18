import Swal from 'sweetalert2';
import { Component } from '@angular/core';
import { environment } from '@env/environment';
import { Parc } from '@core/models/parc-auto/parc';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { ParcAddComponent } from '../parc-add/parc-add.component';
import { ParcShowComponent } from '../parc-show/parc-show.component';
import { ParcService } from '@core/services/parc-auto/parc.service';
import { FilterService } from '@core/services/other/filter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Router } from '@angular/router';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-parc-list',
  templateUrl: './parc-list.component.html',
  styleUrl: './parc-list.component.scss'
})
export class ParcListComponent {
  currentUser: any;
  filterForm: FormGroup;
  parc: Parc[] = [];
  
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
  publicUrl = environment.publicUrl;
  theming = GlobalComponent.theming;

  etatsRow = [
    { label: "Disponible", value: "DISPONIBLE" },
    { label: "Occuper", value: "OCCUPER" },
    { label: "En réparation", value: "REPARATION" },
    { label: "En panne", value: "PANNE" },
    { label: "En mission", value: "MISSION" },
    { label: "Réformer", value: "REFORMER" },
  ];

  constructor(
    private router:Router,
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private parcService: ParcService,
    private emitter: EmitterService,  
    private filterService: FilterService,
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
    this.getParcs();
  }
  /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Flottes', active: true },
      { label: 'Parc', active: true }
    ];
     this.emitter.event.subscribe((data) => {
        if (data.action === 'PARC_ADD') {
            this.getParcs();
        }
    });
  }
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['PARC'],
      etat: [null],
      dateD: [null],
      dateF: [null],
      designation: [null],
      name: [null],
      code: [null],
      ordre: [null],
      count: [25],
      user: [null]
    })
  }
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PARC');
  }
  /** 
   * Filtre
   */
  onFilter() {
    this.parc = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        this.parc = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }
  getParcs() {
   this.parc = [];
      this.isLoading = true;
      this.parcService.index().subscribe((res) => {
        if(res) {
          this.parc = res;
          console.log(res)
          this.isLoading = false;
        } 
      }, error => { });  
  }
  /**
  * Add assurance
  */
  add() {
    const modalRef = this.modalService.open(ParcAddComponent, {
      size: 'lg', centered: true, backdrop: 'static', animation: true
    })
    modalRef.componentInstance.modalRefData = { edit: false}; 

    modalRef.result.then((result: any) => {})
  }
    
  show(row: Parc) {
    this.router.navigate(['/admin/parc/flotte/parcs/show/' + row.uuid]);
      
  }
  
  edit(parc: Parc) {
    const modalRef = this.modalService.open(ParcAddComponent, {
      size: 'lg', centered: true, backdrop: 'static', animation: true
    })
    modalRef.componentInstance.modalRefData = { edit:true, parc: parc }
    modalRef.result.then((result: any) => {})
  }
    
  printer(parc: Parc) {
    this.parcService.printer('SHOW', this.currentUser.uuid, parc.uuid);
  }
  onPrinterList() {
  this.parcService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
  }
  
  onExportList() {
  this.parcService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }
  
  getAvatarImage(data:any) {
    return data?.fullPath ? `${this.publicUrl}/${data?.fullPath}` : 'assets/images/avatars/avatar.png';
  }
  delete(parc: Parc) {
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
        this.parcService.delete(parc.uuid).subscribe({
           next:(res) => {
            if (res.status === 'success') {
              Swal.fire('Opération réussie', 'La suppression a été éffectuée avec succès !', 'success');
              this.getParcs();
            }
          }, error: (error) => {
            Swal.fire('Opération échouée', 'Erreur lors de la suppression !', 'error');
            console.error("Erreur => ", error)
          },
        });
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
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
      if(result === 'new') {
        this.getParcs();
      }
    }, (reason) => {});
  }
    
  

}
