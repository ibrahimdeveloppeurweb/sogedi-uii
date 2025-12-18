import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { Categorie } from '@core/models/parc-auto/categorie';
import { FormBuilder, FormGroup } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { CategorieService } from '@core/services/parc-auto/categorie.service';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { CategorieAddComponent } from '../categorie-add/categorie-add.component';
import { CategorieShowComponent } from '../categorie-show/categorie-show.component';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';

@Component({
  selector: 'app-categorie-list',
  templateUrl: './categorie-list.component.html',
  styleUrls: ['./categorie-list.component.scss']
})
export class CategorieListComponent implements OnInit {
  @Input() categories: Categorie[];
  @Input() filter: any;
  currentUser: any;
  type = 'CATEGORIE';

  // Nouvelles propriétés pour le formulaire de filtre
  filterForm: FormGroup;
  filterCollapsed = false;
  selectedRowKeys: any[] = [];
  counts = [
    { value: 10, label: '10' },
    { value: 25, label: '25' },
    { value: 50, label: '50' },
    { value: 100, label: '100' }
  ];
  
  columns: any[] = [
    { dataField: 'libelle', caption: 'Libellé', datatype: 'string', name: 'libelle', alignment: 'left' },
    { dataField: 'conso', caption: 'Consommation / 100 KM', datatype: 'string', name: 'conso', alignment: 'left' },
    { dataField: 'nbrPlace', caption: 'Nombre de places', datatype: 'number', name: 'nbrPlace', alignment: 'left' },
    { dataField: 'createdAt', caption: 'Créé le', datatype: 'date', name: 'createdAt', alignment: 'left' }
  ];

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private categorieService: CategorieService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private fb: FormBuilder,
    private filterService: FilterService,
    private importationService: ImportationService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    this.initFilterForm();
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();  
    this.emitter.event.subscribe((data) => {
        if (data.action === 'CATEGORIE_ADD') {
            this.getList();
        }
    });
  }
  
  getList() {
    this.categorieService.index().subscribe({
      next: (res:any) => {
        this.categories = res;
      },
      error: (error) => {
        console.log('error' , error);
      }
    });
  }
  initFilterForm() {
    this.filterForm = this.fb.group({
      libelle: [''],
      conso: [''],
      ordre: ['ASC'],
      count: [10]
    });
  }
  
  // Méthodes pour le formulaire de filtre
  onFilter() {
    const filterData = this.filterForm.value;
    this.filterService.search(filterData, 'parc/categorie', null).subscribe({
      next: (res) => {
        this.filter = this.filterService.filter;
        this.categories = res.data;
      },
      error: (err) => {
        console.error('Erreur lors du filtrage:', err);
        this.categories = [];
      }
    });
  }
  
  onResetFilterForm() {
    this.filterForm.reset();
    this.initFilterForm();
    this.onFilter();
  }
  
  // Méthodes pour la gestion de la sélection
  onSelectionChanged(e: any) {
    this.selectedRowKeys = e.selectedRowKeys;
  }
  
  deleteMultiple() {
    if (this.selectedRowKeys.length > 0) {
      Swal.fire({
        title: '',
        text: 'Voulez-vous vraiment supprimer ces enregistrements ?',
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: 'Supprimer <i class="ri-delete-bin-6-line"></i>',
        confirmButtonColor: '#d33',
      }).then((result) => {
        if (!result.dismiss) {
          // Implémenter la suppression multiple
          // this.categorieService.deleteMultiple(this.selectedRowKeys).subscribe(...)
        }
      });
    }
  }

  appendToList(row): void {
    this.categories.unshift(row);
  }
  update(row): void {
    const index = this.categories.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.categories[index] = row;
    }
  }
  addCategorie() {
    this.openModal(CategorieAddComponent, 'lg', true, 'static', false, '', { edit: false });
  }
  showCategorie(row) {
    this.openModal(CategorieShowComponent, 'md', true, 'static', false, '', { categorie: row });
  }
  editCategorie(row) {
    this.openModal(CategorieAddComponent, 'lg', true, 'static', false, '', { edit: true, categorie: row });
  }
  printerCategorie(row): void {
    this.categorieService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.categorieService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
              this.emitter.emit({ action: 'CATEGORIE_ADD', payload: res.data });            
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  onPrinter() {
    this.categorieService.printer('LISTE', this.currentUser.uuid, this.filter);
  }

  onExport() {
    this.categorieService.export('LISTE', this.currentUser.uuid, this.filter);
  }

  onModel() {
    this.categorieService.getGenerer();
  }

  onImportation() {
    // this.modalService.dismissAll();
    // this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result === 'CATEGORIE') {
        this.categorieService.index().subscribe(res => { return this.categories = res; }, error => {});
      }
    }, (reason) => {});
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
        // this.onFilter();
      }
    }, (reason) => {});
  }
}
