import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Router } from '@angular/router';
import { truncated } from '@core/helpers/functions';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { GroupeProjet } from '@core/models/projet/groupe-projet';
import { FilterService } from '@core/services/other/filter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GroupeProjetService } from '@core/services/projet/groupe-projet.service';

@Component({
  selector: 'app-groupe-projet-list',
  templateUrl: './groupe-projet-list.component.html',
  styleUrl: './groupe-projet-list.component.scss'
})
export class GroupeProjetListComponent implements OnInit, OnDestroy {
  widget: any;
  currentUser: any;
  widgets: any[] = [];
  truncated = truncated;
  searchTerm: string = '';
  isLoading: boolean = false;
  breadCrumbItems!: Array<{}>;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  groupes: GroupeProjet[] = [];
  filterForm!: UntypedFormGroup;
  filterCollapsed: boolean = true;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  unsubscribe: Subscription[] = [];

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private groupeService: GroupeProjetService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getGroupes();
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
      { label: 'Projets', active: true },
      { label: 'Groupe de projet', active: true }
    ];
  }

  getGroupes() {
    this.groupes = [];
    this.isLoading = true;
    this.groupeService.index().subscribe((res) => {
      if(res) {
        this.groupes = res;
        this.isLoading = false;

        this.getWidgets();
      } 
    }, error => { });
  }

  getWidgets() {
    this.groupeService.getCount().subscribe((res: any) => {
      this.widget = res.data.widget;

      console.log(this.widget)

      this.widgets = [
        { 
          id: 'GROUPE_PROJET', 
          title: 'Groupes de projets', 
          bgColor: 'white',
          textColor: 'success', 
          icon: 'ri-list-check-2',
          count: this.widget?.nbrGP ? this.widget?.nbrGP : 0,
          amount: this.widget?.totalMB ? this.widget?.totalMB : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets', 
          bgColor: 'primary',
          textColor: 'primary', 
          icon: 'ti ti-road',
          count: this.widget?.nbrGP ? this.widget?.nbrGP : 0,
          amount: this.widget?.totalMB ? this.widget?.totalMB : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets achevés (Réceptionnées définitivement)', 
          bgColor: 'white',
          textColor: 'success', 
          icon: 'ti ti-road',
          count: this.widget?.nbrPA ? this.widget?.nbrPA : 0,
          amount: this.widget?.montantPA ? this.widget?.montantPA : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets terminés (Réceptionnées provisoirement)', 
          bgColor: 'white',
          textColor: 'secondary', 
          icon: 'ti ti-road',
          count: this.widget?.nbrPT ? this.widget?.nbrPT : 0,
          amount: this.widget?.montantPT ? this.widget?.montantPT : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets en cours', 
          bgColor: 'white',
          textColor: 'tertiary', 
          icon: 'ri-refresh-line',
          count: this.widget?.nbrPE ? this.widget?.nbrPE : 0,
          amount: this.widget?.montantPE ? this.widget?.montantPE : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets en attente', 
          bgColor: 'white',
          textColor: 'warning', 
          icon: 'ti ti-road',
          count: this.widget?.nbrPAT ? this.widget?.nbrPAT : 0,
          amount: this.widget?.montantPAT ? this.widget?.montantPAT : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets suspendus', 
          bgColor: 'white',
          textColor: 'danger', 
          icon: 'ti ti-road',
          count: this.widget?.nbrPS ? this.widget?.nbrPS : 0,
          amount: this.widget?.montantPS ? this.widget?.montantPS : 0,
        },
        { 
          id: 'PROJET', 
          title: 'Projets - Commandes Urgentes', 
          bgColor: 'white',
          textColor: 'danger', 
          icon: 'ti ti-road',
          count: this.widget?.nbrCU ? this.widget?.nbrCU : 0,
          amount: this.widget?.montantCU ? this.widget?.montantCU : 0,
        }
      ]
    }, error => { });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['GROUPE-PROJET'],
      name: [null],
      dateD: [null],
      dateF: [null],
      dateCreation: [null],
      create: [null],
      count: [25],
    })
  }

  onFilter() {
    this.groupes = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'projet', null).subscribe(
      res => {
        this.groupes = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }

  onExportList() {
    this.groupeService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  add() {
    this.router.navigateByUrl(`/admin/projet/groupe/add`)
  }

  edit(groupe: GroupeProjet) {
    this.router.navigateByUrl(`/admin/projet/groupe/edit/${groupe.uuid}`)
  }

  show(groupe: GroupeProjet) {
    this.router.navigateByUrl(`/admin/projet/groupe/show/${groupe.uuid}`)
  }
  
  delete(groupe: GroupeProjet) {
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
        const deletion = this.groupeService.delete(groupe.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.getGroupes()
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

  redirectTolist(list:string) {
    if(list === 'PROJET') {
      this.router.navigateByUrl(`/admin/projets/projets`)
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
        this.getGroupes();
      }
    }, (reason) => {});
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('GROUPE-PROJET');
  }

  ngOnDestroy(): void {
      
  }

}
