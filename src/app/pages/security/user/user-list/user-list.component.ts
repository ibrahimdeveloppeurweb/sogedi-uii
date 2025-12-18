import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { User } from '@core/models/security/user';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { AgentService } from '@core/services/rh/agent.service';
import { UserAddComponent } from '../user-add/user-add.component';
import { UserService } from '@core/services/security/user.service';
import { FilterService } from '@core/services/other/filter.service';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { ImportComponent } from '@shared/components/import/import.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { UserResetPasswordComponent } from '../user-reset-password/user-reset-password.component';

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent implements OnInit, OnDestroy {
  currentUser: any;
  agents: any[] = [];
  users: User[] = [];
  columns: any[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  showFilter: boolean = false;
  selectedRowKeys: any[] = [];
  isTableView: boolean = false;
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  unsubscribe: Subscription[] = [];
  publicUrl = environment.publicUrl;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private userService: UserService,
    private agentService: AgentService,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getUsers();
    this.getAgents();
    this.getColumns();
    this.getBreadCrumbItems();
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
    this.currentUser = this.tokenService.getDataToken();
  }

  /**
  * BreadCrumb
  */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Sécurité', active: true },
      { label: 'Utilisateurs', active: true }
    ];
  }

  getAgents() {
    this.agentService.index().subscribe((res:any) => {
      if (res) {
        res.forEach((item:any) => this.agents.push({value:item?.title, key: item?.id}))
      }
    })
  }

  getUsers() {
    this.isLoading = true;
    this.userService.index().subscribe({
      next:(res) => {
        this.isLoading = false;
        this.users = res
      },error:(err) => {
        this.isLoading = false;
      },
    })
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['USER'],
      agent: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      count: [25],
    })
  }

  onFilter() {
    this.users = []
    this.filterService.search(this.filterForm.getRawValue(), 'utilisateur', null).subscribe(
      res => {
        this.users = res.data;
      }, err => { }
    )
  }

  onAdd() {
    this.openModal(UserAddComponent, 'xl', true, 'static', false, false, '', { edit: false })
  }

  onEdit(user: User) {
    this.openModal(UserAddComponent, 'xl', true, 'static', false, false, '', { edit: true, user: user })
  }

  onShow(user: User) {
    this.router.navigateByUrl(`admin/security/users/show/${user.uuid}`)
  }

  unLooked(user: User) {
    let data = {"email": user.email}
    this.userService.unLooked(data).subscribe(
      res => {
        if (res.status === 'success') {
          this.getUsers()
        }
      }, error => { }
    );
  }

  onGenerateImportModel(){
    this.userService.generateImportModel();
  }

  onImport() {
    this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'USER' })
  }

  onExport() {
    this.userService.export('LISTE', this.currentUser.uuid, null);
  }

  onResetPassword() {
    this.openModal(UserResetPasswordComponent, 'md', true, 'static', false, false, '')
  }

  onDelete(user: User) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Enregistrement",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        const deletion = this.userService.delete(user.uuid).subscribe((res) => {
          if (res.status === 'success') {
            this.getUsers()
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

  getColumns() {
    return this.columns = [
      { name: 'nom', dataField: 'nom', caption: "Nom et prénons", datatype: 'string', alignment: "left" },
      { name: 'username', dataField: 'username', caption: "Nom utilisateur", datatype: 'string', alignment: "left" },
      { name: 'email', dataField: 'email', caption: "Email", datatype: 'string', alignment: "left" },
      { name: 'telephone', dataField: 'telephone', caption: "Contact", datatype: 'string', alignment: "left" }
    ]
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
        this.getUsers();
      }
    }, (reason) => {});
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('USER');
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}