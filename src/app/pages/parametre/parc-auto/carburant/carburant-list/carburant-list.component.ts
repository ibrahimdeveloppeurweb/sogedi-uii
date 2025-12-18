import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { Carburant } from '@core/models/parc-auto/carburant';
import { FormBuilder, FormGroup } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { CarburantService } from '@core/services/parc-auto/carburant.service';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { CarburantAddComponent } from '../carburant-add/carburant-add.component';
import { CarburantShowComponent } from '../carburant-show/carburant-show.component';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';

@Component({
  selector: 'app-carburant-list',
  templateUrl: './carburant-list.component.html',
  styleUrls: ['./carburant-list.component.scss']
})
export class CarburantListComponent implements OnInit {
  @Input() carburants: Carburant[];
  @Input() filter: any;
  currentUser: any;
  type = 'CARBURANT';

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
    { dataField: 'montant', caption: 'Prix du litre', datatype: 'number', name: 'montant', alignment: 'left', format: { type: 'fixedPoint', precision: 0 } },
    { dataField: 'createdAt', caption: 'Créé le', datatype: 'date', name: 'createdAt', alignment: 'left' }
  ];

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private tokenService: TokenStorageService,
    private carburantService: CarburantService,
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
    const list = this.carburantService.index().subscribe({
      next: (res:any) => {
        this.carburants = res;
        console.log("liste des carburants ", this.carburants);
      },
      error: (error) => {
        console.log('error' , error);
      }
    });
    this.emitter.event.subscribe((data) => {
      if (data.action === 'CARBURANT_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'CARBURANT_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  
  initFilterForm() {
    this.filterForm = this.fb.group({
      libelle: [''],
      montant: [''],
      ordre: ['ASC'],
      count: [10]
    });
  }
  
  // Méthodes pour le formulaire de filtre
  onFilter() {
    const filterData = this.filterForm.value;
    this.filterService.search(filterData, 'parc/carburant', null).subscribe({
      next: (res) => {
        this.filter = this.filterService.filter;
        this.carburants = res.data;
      },
      error: (err) => {
        console.error('Erreur lors du filtrage:', err);
        this.carburants = [];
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
          // this.carburantService.deleteMultiple(this.selectedRowKeys).subscribe(...)
        }
      });
    }
  }

  appendToList(row): void {
    this.carburants.unshift(row);
  }
  update(row): void {
    const index = this.carburants.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.carburants[index] = row;
    }
  }
  addCarburant() {
    this.openModal(CarburantAddComponent, 'md', true, 'static', false, '', { edit: false });
  }
  showCarburant(row) {
    this.openModal(CarburantShowComponent, 'md', true, 'static', false, '', { carburant: row });
  }
  editCarburant(row) {
    this.openModal(CarburantAddComponent, 'md', true, 'static', false, '', { edit: true, carburant: row });
  }
  printerCarburant(row): void {
    this.carburantService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.carburantService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.carburants.findIndex(x => x.id === item.id);
            if (index !== -1) { this.carburants.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  onPrinter() {
    this.carburantService.printer('LISTE',  this.currentUser.uuid, this.filter);
  }

  onExport() {
    this.carburantService.export('LISTE', this.currentUser.uuid, this.filter);
  }


  onModel(){
    this.carburantService.getGenerer();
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
      if(result === 'new' || result === 'CARBURANT') {
        this.carburantService.index().subscribe(res => { return this.carburants = res; }, error => {});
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
        this.carburantService.index().subscribe(res => { return this.carburants = res; }, error => {});
      }
    }, (reason) => {});
  }
}
