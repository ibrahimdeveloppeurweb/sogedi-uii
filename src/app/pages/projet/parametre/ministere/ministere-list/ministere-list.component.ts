import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Ministere } from '@core/models/sap-mod/ministere';
import { User } from '@core/models/security/user';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { MinistereService } from '@core/services/sap-mod/ministere.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { MinistereAddComponent } from '../ministere-add/ministere-add.component';
import { MinistereShowComponent } from '../ministere-show/ministere-show.component';

@Component({
  selector: 'app-ministere-list',
  templateUrl: './ministere-list.component.html',
  styleUrl: './ministere-list.component.scss'
})
export class MinistereListComponent implements OnInit {
  isLoading: boolean = false;
  filterForm!: FormGroup;
  ministeres: Ministere[] = [];
  currentUser: User|null = null;
  filterCollapsed: boolean = true;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private filterService: FilterService,
    private tokenService: TokenStorageService,
    private ministereService: MinistereService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getMinisteres();
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
    this.currentUser = this.tokenService.getDataToken();
  }
  
  getMinisteres() {
    this.ministeres = [];
    this.isLoading = true;
    this.ministereService.index().subscribe({
      next:(res) => {
        this.isLoading = false;
        this.ministeres = res; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des ministères', 'error');
        console.log("Error => ", error)
      },
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['MINISTERE'],
      name: [null],
      ordre: [null],
      count: [25],
    })
  }
  
  onFilter() {
    this.ministeres = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'sapmod/setting', null).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.ministeres = res.data; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des ministères', 'error');
        console.log("Error => ", error)
      },
    })
  }
  
  onAdd() {
    const modalRef = this.modalService.open(MinistereAddComponent, {
      size: 'lg', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: false };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getMinisteres();
      }
    }, (reason) => {console.warn(reason)});
  }

  onEdit(ministere: Ministere) {
    const modalRef = this.modalService.open(MinistereAddComponent, {
      size: 'lg', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: true, ministere: ministere };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getMinisteres();
      }
    }, (reason) => {console.warn(reason)});
  }

  onShow(ministere: Ministere) {
    const modalRef = this.modalService.open(MinistereShowComponent, {
      size: 'lg', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { ministere: ministere };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getMinisteres();
      }
    }, (reason) => {console.warn(reason)});
  }
  
  onDelete(ministere: Ministere) {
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
        const deletion = this.ministereService.delete(ministere.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.getMinisteres()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });

  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('MINISTERE');
  }

  ngOnDestroy(): void {
      
  }

}
