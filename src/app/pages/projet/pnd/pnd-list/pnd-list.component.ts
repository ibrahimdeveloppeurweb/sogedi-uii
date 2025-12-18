import { Component } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Pnd } from '@core/models/projet/pnd';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { PndService } from '@core/services/projet/pnd.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { PndAddComponent } from '../pnd-add/pnd-add.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pnd-list',
  templateUrl: './pnd-list.component.html',
  styleUrl: './pnd-list.component.scss'
})
export class PndListComponent {
  pnds: Pnd[] = [];
  currentUser: any;
  searchTerm: string = '';
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  unsubscribe: Subscription[] = [];
  filterCollapsed: boolean = true;
  isLoading: boolean = false;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private pndService: PndService,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getPnds();
    this.getBreadCrumbItems();
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Projets', active: true },
      { label: 'PND', active: true }
    ];
  }
  
  getPnds() {
    this.pnds = [];
    this.isLoading = true;
    this.pndService.index().subscribe({
      next:(res) => {
        this.isLoading = false;
        this.pnds = res; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des PNDs', 'error');
        console.log("Error => ", error)
      },
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['PND'],
      code: [null],
      name: [null],
      dateD: [null],
      dateF: [null],
      dateCreation: [null],
      create: [null],
      count: [25],
    })
  }
  
  onFilter() {
    this.pnds = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'projet', null).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.pnds = res.data; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des PNDs', 'error');
        console.log("Error => ", error)
      },
    })
  }

  onExport() {
    this.pndService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onAdd() {
    this.openModal(PndAddComponent, 'lg', true, 'static', false, false, '', { edit: false })
  }

  onEdit(pnd: Pnd) {
    this.openModal(PndAddComponent, 'lg', true, 'static', false, false, '', { edit: true, pnd: pnd })
  }

  onShow(pnd: Pnd) {
    this.router.navigateByUrl(`/admin/projet/pnd/show/${pnd.uuid}`)
  }
  
  onDelete(pnd: Pnd) {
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
        const deletion = this.pndService.delete(pnd.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.getPnds()
          }
        })
        this.unsubscribe.push(deletion);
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
        this.getPnds();
      }
    }, (reason) => {});
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PND');
  }

  ngOnDestroy(): void {
      
  }

}
