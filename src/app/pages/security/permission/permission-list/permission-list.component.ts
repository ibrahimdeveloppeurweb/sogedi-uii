import { Subscription } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { Permission } from '@core/models/security/permission';
import { PaginationService } from '@core/services/extra/pagination.service';
import { PermissionService } from '@core/services/security/permission.service';
import { PermissionAddComponent } from '../permission-add/permission-add.component';
import { PermissionShowComponent } from '../permission-show/permission-show.component';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { AgentService } from '@core/services/rh/agent.service';
import { FilterService } from '@core/services/other/filter.service';
import { GlobalComponent } from 'src/app/global-component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-permission-list',
  templateUrl: './permission-list.component.html',
  styleUrl: './permission-list.component.scss'
})
export class PermissionListComponent implements OnInit, OnDestroy {
  currentUser: any;
  agents: any[] = [];
  columns: any[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  permissions: Permission[] = [];
  counts = GlobalComponent.counts;
  unsubscribe: Subscription[] = [];
  filterCollapsed: boolean = false;

  constructor(
    private modalService: NgbModal,
    private agentService: AgentService,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionService: PermissionService,
    private paginationService: PaginationService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getAgents();
    this.getColumns();
    this.getPermissions();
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
      { label: 'Sécurité', active: true },
      { label: 'Permissions', active: true }
    ];
  }

  getPermissions() {
    this.isLoading = true;
    this.permissionService.index('GESTION').subscribe({
      next:(res) => {
        this.isLoading = false;
        this.permissions = res;
      },error:(err) => {
        this.isLoading = false;
      },
    })
  }

  getAgents() {
    this.agentService.index().subscribe((res:any) => {
      if (res) {
        res.forEach((item:any) => this.agents.push({value:item?.title, key: item?.id}))
      }
    })
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['PERMISSION'],
      agent: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      count: [25],
    })
  }

  onFilter() {
    this.permissions = []
    this.filterService.search(this.filterForm.getRawValue(), 'utilisateur', null).subscribe(
      res => {
        this.permissions = res.data;
      }, err => { }
    )
  }

  add() {
    this.openModal(PermissionAddComponent, 'lg', true, 'static', false, false, '', { edit: false })
  }

  edit(permission: Permission) {
    this.openModal(PermissionAddComponent, 'lg', true, 'static', false, false, '', { edit: true, permission: permission })
  }

  show(permission: Permission) {
    this.openModal(PermissionShowComponent, 'lg', true, 'static', false, true, '', { permission: permission })
  }

  handleSelectionChange(event: any) {
    this.selectedRowKeys = event.selectedRowKeys; //Tableau de id
    this.selectedRowsData = event.selectedRowsData; //Tableau d'element sélectionne1
  }

  deleteMultiple() {
    console.log("selectedRowKeys", this.selectedRowKeys);
    console.log("selectedRowsData", this.selectedRowsData);
  }

  getColumns() {
    return this.columns = [
      { name: 'nom', dataField: 'nom', caption: "Nom", datatype: 'string', alignment: "left" },
      { name: 'description', dataField: 'description', caption: "Description", datatype: 'string', alignment: "left" },
      { name: 'createdAt', dataField: 'createdAt', caption: "Date de création", datatype: 'datetime', alignment: "left" }
    ]
  }

   delete(item) {
      Swal.fire({
        title: '',
        text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
        confirmButtonColor: '#d33',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.permissionService.delete(item.uuid).subscribe((res: any) => {
            if (res.status === 'success') {
              this.getPermissions();              
              Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
            }
          });
        }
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
      if(result === 'Success') {
        this.getPermissions();
      }
    }, (reason) => {});
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PERMISSION');
  }

  ngOnDestroy(): void {
      
  }

}
