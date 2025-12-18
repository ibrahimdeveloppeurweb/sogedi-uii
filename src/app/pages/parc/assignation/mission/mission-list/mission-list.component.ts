import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ImportationService } from '@core/services/other/importation.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { MissionAddComponent } from '@pages/parc/assignation/mission/mission-add/mission-add.component';
import Swal from 'sweetalert2';
import { MissionService } from '@core/services/rh/mission.service';
import { Mission } from '@core/models/rh/mission';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mission-list',
  templateUrl: './mission-list.component.html',
  styleUrl: './mission-list.component.scss'
})
export class MissionListComponent {
  filterForm: FormGroup;
  missions: Mission[] = [];
  filterCollapsed = false;
  showAttente: boolean = true;
  counts = GlobalComponent.counts;
  currentUser: any;
  breadCrumbItems!: Array<{}>;
  typeList: string = "liste";


  constructor(
    private modalService: NgbModal,
    private missionService : MissionService,
    private importationService: ImportationService,
    private permissionsService: NgxPermissionsService,
    private fb: FormBuilder,
    public router: Router,
    private filterService: FilterService,
    private tokenService: TokenStorageService
  ) {
    // Permissions
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
    this.currentUser = permissions
    this.getBreadCrumbItems();    
    this.initFilterForm();
  }

  ngOnInit() {
    this.getList()
  }

  getList() {
    this.missionService.index(null, null, 'PARC').subscribe({
      next: (res: any) => {
          this.missions = res.map(item => ({...item.list}));
      },
      error: (error) => {
        console.log('error', error);
      }
    });
  }

   /**
   * BreadCrumbItems
   * @param type 
   */
  getBreadCrumbItems() {
    this.breadCrumbItems = [
      { label: 'Parc-auto', active: true },
      { label: 'Assignation', active: true },
      { label: 'mission', active: true }
    ];
  }

  assigner(item) {
    console.log('item',item)
    this.missionService.uuid = item.uuid;
    this.openModal(MissionAddComponent, 'xl', true, 'static', false, '', { edit: false });    
  }


  onSelectEtat(list) {
    if (list === "ATTENTE") {
      this.showAttente = true;
      this.missions = [];
       this.missionService.index(null, null, 'PARC').subscribe({
          next: (res: any) => {
              this.missions = res.map(item => ({...item.list}));
          },
          error: (error) => {
            console.log('error', error);
          }
        });

    } else {
        this.missions = [];
        this.showAttente = false;
       this.missionService.index(null, null, null, null, null, null, null, null, "ASSIGNER").subscribe({
          next: (res: any) => {
              this.missions = res.map(item => ({...item.list}));
          },
          error: (error) => {
            console.log('error', error);
          }
        });
    }
  }


  printerCategorieReparation(row): void {
    // this.categorieReparationService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  onPrinter() {
    // this.categorieReparationService.printer('LISTE', this.currentUser.uuid, this.filter);
  }

  onExport() {
    // this.categorieReparationService.export(this.currentUser.uuid, this.filter);
  }

  showMission(row?) {    
    this.router.navigate(['/admin/rh/missions/show/' + row.uuid]);
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      name: [''],
      dateC: [null],
      ordre: ['ASC'],
      count: [10]
    });
  }

  onFilter() {
    const filter = this.filterForm.value;
    this.filterService.search('CATEGORIE_REPARATION', filter, this.currentUser.uuid).subscribe({
      next: (res: any) => {
        // this.categoriesReparations = res;
      },
      error: (error) => {
        console.log('error', error);
      }
    });
  }

  onResetFilterForm() {
    this.filterForm.reset({
      libelle: '',
      ordre: 'ASC',
      count: 10
    });
    this.onFilter();
  }

  openModal(content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, centered: boolean = true, backdrop?: boolean | 'static', fullscreen?: boolean, windowClass?: string, datas?: any) {
    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size,
        centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'Success') {
        // Rafraîchir la liste si nécessaire
        this.getList()
      }
    }, (reason) => { });
  }
}
