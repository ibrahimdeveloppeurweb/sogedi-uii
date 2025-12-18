import { Component, Input, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { ETAT_PROJET, NATURE_TRAVAUX, truncated, TYPE_PROJET } from '@core/helpers/functions';
import { Projet } from '@core/models/projet/projet';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-projet-list',
  templateUrl: './projet-list.component.html',
  styleUrl: './projet-list.component.scss'
})
export class ProjetListComponent implements OnInit {
  @Input() parent: string = '';
  @Input() projets: Projet[] = [];
  @Input() isChild: boolean = false;

  currentUser: any;
  isLoading: boolean = false;
  filterCollapsed: boolean = true;
  breadCrumbItems!: Array<{}>;
  dtzs: any[] = [];
  unites: any[] = [];
  regions: any[] = [];
  bailleurs: any[] = [];
  programmes: any[] = [];
  departements: any[] = [];
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;
  truncated = truncated;
  TYPE_PROJET = TYPE_PROJET;
  ETAT_PROJET = ETAT_PROJET;
  NATURE_TRAVAUX = NATURE_TRAVAUX;
  publicUrl = environment.publicUrl;
  
  constructor(
    private router: Router,
    private modalService: NgbModal,
    private projetService: ProjetService,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    if(!this.isChild) {
      this.getProjets();
      this.getBreadCrumbItems();
      this.getFilterDataHelper();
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
      { label: 'Projets', active: true },
      { label: 'Projets', active: true }
    ];
  }

  getProjets() {
    this.projets = [];
    this.isLoading = true;
    this.projetService.index(null, null).subscribe((res) => {
      if(res) {
        this.projets = res;
        this.isLoading = false;
      } 
    }, error => {
      this.isLoading = false;
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['PROJET'],
      name: [null],
      numero: [null],
      region: [null],
      departement: [null],
      dtz: [null],
      unite: [null],
      programme: [null],
      bailleur: [null],
      dateD: [null],
      dateF: [null],
      count: [25],
    })
  }

  onFilter() {
    this.projets = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'projet', null).subscribe(
      res => {
        this.projets = res.data;
        this.isLoading = false;
      }, err => { }
    )
  }

  getFilterDataHelper() {
    this.projetService.getFilterData().subscribe(data => {
      for (const key in data.regions) {
        this.regions.push({
          key: data.regions[key].id,
          value: data.regions[key].libelle
        });
      }
      for (const key in data.departements) {
        this.departements.push({
          key: data.departements[key].id,
          value: data.departements[key].libelle
        });
      }
      for (const key in data.dtz) {
        this.dtzs.push({
          key: data.dtz[key].id,
          value: data.dtz[key].libelle
        });
      }
      for (const key in data.unites) {
        this.unites.push({
          key: data.unites[key].id,
          value: data.unites[key].libelle
        });
      }
      for (const key in data.programmes) {
        this.programmes.push({
          key: data.programmes[key].id,
          value: data.programmes[key].libelle
        });
      }
      for (const key in data.bailleurs) {
        this.bailleurs.push({
          key: data.bailleurs[key].id,
          value: data.bailleurs[key].nom
        });
      }
    });
  }

  onAdd() {
    this.router.navigateByUrl(`/admin/projet/projet/add`)
  }

  onShow(projet: Projet) {
    this.router.navigateByUrl(`/admin/projet/projet/show/${projet.uuid}`)
  }
  
  onEdit(projet: Projet) {
    this.router.navigateByUrl(`/admin/projet/projet/edit/${projet.uuid}`)
  }
  
  showCheif(data: any) {
    this.router.navigateByUrl(`/admin/rh/agents/show/${data.uuid}`)
  }


  onStart(projet: Projet) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-success ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Demarrage",
      text: "Voulez-vous demarrer cet projet ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-check-double-fill align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.projetService.demarre(projet).subscribe((res:any) => {
          if (res.status === 'success') {
            if(this.isChild) {
              this.projets;
            } else {
              this.getProjets();
            }
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  
  onDelete(projet: Projet) {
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
        this.projetService.delete(projet.uuid).subscribe((res:any) => {
          if(this.isChild) {
            this.projets;
          } else {
            this.getProjets();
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

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PROJET');
  }

  onGetEtatBadge(etat: string): string {
    switch (etat) {
      case 'TERMINE':
        return 'success';
      case 'SUSPENDU':
        return 'warning';
      case 'ATTENTE':
        return 'danger';
      case 'EN COURS':
        return 'primary';
      default:
        return 'info';
    }
  }
}
