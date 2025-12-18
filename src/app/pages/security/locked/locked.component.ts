import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '@core/models/security/user';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { AgentService } from '@core/services/rh/agent.service';
import { UserService } from '@core/services/security/user.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { UserAddComponent } from '../user/user-add/user-add.component';
import { Subscription } from 'rxjs';
import { environment } from '@env/environment';

@Component({
  selector: 'app-locked',
  templateUrl: './locked.component.html',
  styleUrl: './locked.component.scss'
})
export class LockedComponent implements OnInit, OnDestroy {
  currentUser: any;
  agents: any[] = [];
  columns: any[] = [];
  lockedUsers: any[] = [];
  searchTerm: string = '';
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  isTableView: boolean = false;
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = false;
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
    this.userService.getLockedUsers().subscribe((res) => {
      if(res){
        let lockedUsers = [];
        lockedUsers = res.data;
        this.lockedUsers = lockedUsers.sort((a,b) => (a.lastLogin > b.lastLogin) ? -1 : ((b.lastLogin > a.lastLogin) ? 1 : 1));
      }}, (error) => {console.log('error', error);
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['LOCKED'],
      agent: [null],
      dateD: [null],
      dateF: [null],
      create: [null],
      count: [25],
    })
  }

  onFilter() {
    this.lockedUsers = []
    this.filterService.search(this.filterForm.getRawValue(), 'utilisateur', null).subscribe(
      res => {
        this.lockedUsers = res.data;
      }, err => { }
    )
  }

  onEdit(user: User) {
    this.openModal(UserAddComponent, 'lg', true, 'static', false, false, '', { edit: true, user: user })
  }

  onShow(user: User) {
    this.router.navigateByUrl(`/security/users/show/${user.uuid}`)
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
      { name: 'nom', caption: "Nom et prénons", datatype: 'string', alignment: "left" },
      { name: 'username', caption: "Nom utilisateu", datatype: 'string', alignment: "left" },
      { name: 'email', caption: "Email", datatype: 'string', alignment: "left" },
      { name: 'telephone', caption: "Contact", datatype: 'string', alignment: "left" }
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