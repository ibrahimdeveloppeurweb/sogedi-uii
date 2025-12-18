import { Component, OnDestroy, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { Programme } from '@core/models/projet/programme';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ProgrammeService } from '@core/services/projet/programme.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import { ProgrammeAddComponent } from '../programme-add/programme-add.component';
import { ProgrammeShowComponent } from '../programme-show/programme-show.component';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { User } from '@core/models/security/user';

@Component({
  selector: 'app-programme-list',
  templateUrl: './programme-list.component.html',
  styleUrl: './programme-list.component.scss'
})
export class ProgrammeListComponent implements OnInit {
  currentUser: User|null = null;
  searchTerm: string = '';
  breadCrumbItems!: Array<{}>;
  programmes: Programme[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  unsubscribe: Subscription[] = [];
  isLoading: boolean = false;
  filterCollapsed: boolean = true;
  theming = GlobalComponent.theming;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private filterService: FilterService,
    private formBuilder: UntypedFormBuilder,
    private tokenService: TokenStorageService,
    private programmeService: ProgrammeService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    this.getProgrammes();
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
      { label: 'Programmes', active: true }
    ];
  }

  getProgrammes() {
    this.isLoading = true;
    this.programmeService.index().subscribe({
      next:(res) => {
        this.isLoading = false;
        this.programmes = res; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des programmes', 'error');
        console.log("Error => ", error)
      },
    });
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['PROGRAMME'],
      name: [null],
      dateD: [null],
      dateF: [null],
      dateCreation: [null],
      create: [null],
      count: [25],
    })
  }

  onFilter() {
    this.programmes = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'projet', null).subscribe({
      next:(res) => {
        this.isLoading = false;
        this.programmes = res.data; 
      },error:(error) => {
        this.isLoading = false;
        Swal.fire('Opération échoué', 'Erreur lors de la récupération des programmes', 'error');
        console.log("Error => ", error)
      },
    })
  }

  onExport() {
    this.programmeService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  add() {
    const modalRef = this.modalService.open(ProgrammeAddComponent, {
      size: 'md', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: false };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getProgrammes();
      }
    }, (reason) => {console.warn(reason)});
  }

  edit(programme: Programme) {
    const modalRef = this.modalService.open(ProgrammeAddComponent, {
      size: 'md', animation: true, backdrop:'static', centered: true
    })
    modalRef.componentInstance.modalRefData = { edit: true, programme: programme };
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getProgrammes();
      }
    }, (reason) => {console.warn(reason)});
  }

  show(programme: Programme) {
    this.router.navigateByUrl(`/admin/projet/programme/show/${programme.uuid}`)
  }
  
  onDelete(programme: Programme) {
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
        const deletion = this.programmeService.delete(programme.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.getProgrammes()
          }
        })
        this.unsubscribe.push(deletion);
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  onValidate(programme: Programme) {
    Swal.fire({
      title: 'Validation',
      icon:'question',
      text: 'Voulez-vous vraiment valider ce programme ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="ri-check-double-line"></i> Valider',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.programmeService.validate(programme).subscribe((res: any) => {
          if (res.status === 'success') {
            this.getProgrammes();
            Swal.fire('opération reussie', 'La validation a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PROGRAMME');
  }

}
