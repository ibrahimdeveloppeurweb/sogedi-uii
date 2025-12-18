import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { Groupe } from '@core/models/setting/groupe';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FilterService } from '@core/services/other/filter.service';
import { GroupeService } from '@core/services/setting/groupe.service';
import { FormBuilder, FormGroup, UntypedFormBuilder } from '@angular/forms';
import { GroupeAddComponent } from '../groupe-add/groupe-add.component';
import { GroupeShowComponent } from '../groupe-show/groupe-show.component';
import { PaginationService } from '@core/services/extra/pagination.service';
import { ImportComponent } from '@shared/components/import/import.component';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-groupe-list',
  templateUrl: './groupe-list.component.html',
  styleUrl: './groupe-list.component.scss'
})
export class GroupeListComponent implements OnInit, OnDestroy{
  currentUser: any;
  groupes: Groupe[] = [];
  filterForm!: FormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = true;
  theming = GlobalComponent.theming;
  unsubscribe: Subscription[] = [];
    
  constructor(
    private modalService:NgbModal,
    private formBuilder: FormBuilder,
    private filterService: FilterService, 
    private groupeService: GroupeService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {

    this.initFilterForm();
  }
    
  getGroupe(){
    this.groupeService.index().subscribe({
      next:(res) => {
        this.groupes = res;
      },
    })
  }

  ngOnInit(): void {
    this.getGroupe();
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);
    this.currentUser = this.tokenService.getDataToken();
  }

  initFilterForm(){
    this.filterForm = this.formBuilder.group({
      type:[ 'GROUPE'],
      libelle:[ null],
      adjoint:[ null],
      categorie:[ null],
      chef:[ null],
      ordre:[ null],
      count:[ 25],
    })

  }
  
  add(groupe?: Groupe) {
    this.openModal(GroupeAddComponent, 'lg', true, 'static', false, false, '', { edit: false, groupe });
  }


  edit(groupe:Groupe) {
    this.openModal(GroupeAddComponent, 'lg', true, 'static', false, false, '', { edit: true, groupe:groupe})
  }

  show(groupe:Groupe) {
    this.openModal(GroupeShowComponent, 'md', true, 'static', false, true, '', { groupe:groupe })
  }

  onPrinter() {
    this.groupeService.printer('LISTE',  this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onPrintShow(row): void {
    this.groupeService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  onGenerateImportModel(){
    this.groupeService.generateImportModel();
  }
  
  onImport() {
    this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'GROUPE' })
  }
  
  onExport() {
    this.groupeService.export('LISTE', this.filterForm.getRawValue());
  }

  onFilter(){
    this.filterService.type = this.filterForm.get('type')?.value;
    this.groupes = [];
    this.filterService.search(this.filterForm.getRawValue(), 'parametre', null).subscribe(
      res => {
        this.groupes = res.data;
      }, err => { }
    )
  }

  // handleSelectionChange(event: any) {
  //   this.selectedRowKeys = event.selectedRowKeys; 
  //   this.selectedRowsData = event.selectedRowsData; 
  // }
  
  openModal(
    content: any,
    size: 'sm' | 'md' | 'lg' | 'xl' | string = 'md',
    centered: boolean = true,
    backdrop: boolean | 'static' = 'static',
    fullscreen: boolean = false,
    scrollable: boolean = false,
    windowClass: string = '',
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

      modalRef.result.then(
        (result: any) => {
          if (result === "new" || result === "updated") {
            this.getGroupe(); // Recharger les données
          }
        },
        (reason) => {}
      );
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('GROUPE');
  }

  onDelete(groupes: Groupe) {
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
          const deletion = this.groupeService.delete(groupes.uuid).subscribe((res) => {
            if (res.status === 'success') {
              this.getGroupe()
            }
          })
          this.unsubscribe.push(deletion);
        } else if (result.dismiss === Swal.DismissReason.cancel) {}
      });
  
    }
  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

}
