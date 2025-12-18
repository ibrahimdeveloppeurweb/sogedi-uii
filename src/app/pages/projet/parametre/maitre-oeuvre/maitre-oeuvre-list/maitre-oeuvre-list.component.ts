import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MaitreOeuvre } from '@core/models/sap-mod/maitre-oeuvre';
import { User } from '@core/models/security/user';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { MaitreOeuvreService } from '@core/services/sap-mod/maitre-oeuvre.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { MaitreOeuvreAddComponent } from '../maitre-oeuvre-add/maitre-oeuvre-add.component';
import { MaitreOeuvreShowComponent } from '../maitre-oeuvre-show/maitre-oeuvre-show.component';

@Component({
  selector: 'app-maitre-oeuvre-list',
  templateUrl: './maitre-oeuvre-list.component.html',
  styleUrl: './maitre-oeuvre-list.component.scss'
})
export class MaitreOeuvreListComponent implements OnInit {
  isLoading: boolean = false;
  filterForm!: FormGroup;
  maitres: MaitreOeuvre[] = [];
  currentUser: User|null = null;
  filterCollapsed: boolean = true;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private maitreService: MaitreOeuvreService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getMaitreOeuvres();
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
    this.currentUser = this.tokenService.getDataToken();
  }
  
  getMaitreOeuvres() {
    this.maitres = [];
    this.isLoading = true;
    this.maitreService.index().subscribe({
      next:(res) => {
        this.isLoading = false;
        this.maitres = res; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des données', 'error');
        console.log("Error => ", error)
      },
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['MAITRE'],
      name: [null],
      ordre: [null],
      count: [25],
    })
  }
  
  onFilter() {
    this.maitres = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'sapmod/setting', null).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.maitres = res.data; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des données', 'error');
        console.log("Error => ", error)
      },
    })
  }
  
  onAdd() {
    const modalRef = this.modalService.open(MaitreOeuvreAddComponent, {
      size: 'md', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: false };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getMaitreOeuvres();
      }
    }, (reason) => {console.warn(reason)});
  }

  onEdit(maitre: MaitreOeuvre) {
    const modalRef = this.modalService.open(MaitreOeuvreAddComponent, {
      size: 'md', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: true, maitre: maitre };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getMaitreOeuvres();
      }
    }, (reason) => {console.warn(reason)});
  }

  onShow(maitre: MaitreOeuvre) {
    const modalRef = this.modalService.open(MaitreOeuvreShowComponent, {
      size: 'md', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { maitre: maitre };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getMaitreOeuvres();
      }
    }, (reason) => {console.warn(reason)});
  }
  
  onDelete(maitre: MaitreOeuvre) {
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
        const deletion = this.maitreService.delete(maitre.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.getMaitreOeuvres()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('MAITRE');
  }

  ngOnDestroy(): void {
      
  }

}
