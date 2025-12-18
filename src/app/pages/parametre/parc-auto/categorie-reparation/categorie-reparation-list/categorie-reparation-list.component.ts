import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CategorieReparation } from '@core/models/parc-auto/categorie-reparation';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ImportationService } from '@core/services/other/importation.service';
import { FilterService } from '@core/services/other/filter.service';
import { CategorieReparationService } from '@core/services/parc-auto/categorie-reparation.service';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { CategorieReparationAddComponent } from '../categorie-reparation-add/categorie-reparation-add.component';
import { CategorieReparationShowComponent } from '../categorie-reparation-show/categorie-reparation-show.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-categorie-reparation-list',
  templateUrl: './categorie-reparation-list.component.html',
  styleUrls: ['./categorie-reparation-list.component.scss']
})
export class CategorieReparationListComponent implements OnInit {
  @Input() categoriesReparations: CategorieReparation[];
  @Input() filter: any;
  currentUser: any;
  type = 'CATEGORIE_REPARATION';
  
  // Nouvelles propriétés pour le formulaire de filtre
  filterForm: FormGroup;
  filterCollapsed = false;
  selectedRowKeys: any[] = [];
  counts = GlobalComponent.counts;
  
  columns: any[] = [
    { dataField: 'libelle', caption: 'Libellé', datatype: 'string', name: 'libelle', alignment: 'left' },
    { dataField: 'createdAt', caption: 'Créé le', datatype: 'datetime', format: 'd MMMM y \'à\' h:mm:ss', name: 'createdAt', alignment: 'left' }
  ];

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private importationService: ImportationService,
    private tokenStorageService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private categorieReparationService: CategorieReparationService,
    private fb: FormBuilder,
    private filterService: FilterService,
    private tokenService : TokenStorageService
  ) {
     // Permissions
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);      
    this.initFilterForm();
  }

  ngOnInit() {
    this.currentUser = this.tokenStorageService.getDataToken();
    this.getList()
  }


  getList() {
    this.categorieReparationService.index().subscribe({
      next: (res: any) => {
        this.categoriesReparations = res;
        console.log("liste des catégories de réparation ", this.categoriesReparations);
      },
      error: (error) => {
        console.log('error', error);
      }
    });
  }
  addCategorieReparation() {
    this.openModal(CategorieReparationAddComponent, 'md', true, 'static', false, '', { edit: false });
  }
  showCategorieReparation(row) {
    this.openModal(CategorieReparationShowComponent, 'lg', true, 'static', false, '', { categorieReparation: row });
  }
  editCategorieReparation(row) {
    this.openModal(CategorieReparationAddComponent, 'md', true, 'static', false, '', { edit: true, categorieReparation: row });
  }
  printerZone(row): void {
    this.categorieReparationService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.categorieReparationService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.categoriesReparations.findIndex(x => x.id === item.id);
            if (index !== -1) { this.categoriesReparations.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  
  deleteMultiple() {
    if (this.selectedRowKeys && this.selectedRowKeys.length > 0) {
      Swal.fire({
        title: '',
        text: `Voulez-vous vraiment supprimer ces ${this.selectedRowKeys.length} enrégistrement(s) ?`,
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
        confirmButtonColor: '#d33',
      }).then((willDelete) => {
        if (!willDelete.dismiss) {
          // Implémentation à faire lorsque le backend supportera la suppression multiple
          console.log('Suppression multiple de:', this.selectedRowKeys);
          // Une fois la suppression réussie, réinitialiser la sélection
          this.selectedRowKeys = [];
        }
      });
    }
  }
  
  onSelectionChanged(e: any) {
    this.selectedRowKeys = e.selectedRowKeys;
  }
  
  printerCategorieReparation(row): void {
    this.categorieReparationService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  onPrinter() {
    this.categorieReparationService.printer('LISTE',  this.currentUser.uuid, this.filter);
  }

  onExport() {
    this.categorieReparationService.export(this.currentUser.uuid, this.filter);
  }


  onModel(){
    this.categorieReparationService.getGenerer();
  }

  onImportation() {
    // this.modalService.dismissAll();
    // this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }
  
  initFilterForm() {
    this.filterForm = this.fb.group({
      name: [''],
      ordre: ['ASC'],
      dateC: [null],
      count: [10]
    });
  }
  
  onFilter() {
    const filter = this.filterForm.value;
    this.filterService.search('CATEGORIE_REPARATION', filter, this.currentUser.uuid).subscribe({
      next: (res: any) => {
        this.categoriesReparations = res;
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
    }, (reason) => {});
  }
}
