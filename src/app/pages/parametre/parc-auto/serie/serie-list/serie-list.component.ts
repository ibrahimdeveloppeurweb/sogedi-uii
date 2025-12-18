import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Serie } from '@core/models/parc-auto/serie';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { SerieService } from '@core/services/parc-auto/serie.service';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { SerieAddComponent } from '@pages/parametre/parc-auto/serie/serie-add/serie-add.component';
import { SerieShowComponent } from '@pages/parametre/parc-auto/serie/serie-show/serie-show.component';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
// import { ImportationComponent } from '@theme/shared/components/importation/importation.component';

@Component({
  selector: 'app-serie-list',
  templateUrl: './serie-list.component.html',
  styleUrls: ['./serie-list.component.scss']
})
export class SerieListComponent implements OnInit {
  @Input() series: Serie[];
  @Input() filter: any;
  currentUser: any;
  type = 'SERIE';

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
    { dataField: 'modele.libelle', caption: 'Modèle', datatype: 'string', name: 'modele', alignment: 'left' },
    { dataField: 'createdAt', caption: 'Créé le', datatype: 'date', name: 'createdAt', alignment: 'left' }
  ];

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private serieService: SerieService,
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
    const list = this.serieService.index().subscribe({
      next: (res:any) => {
        this.series = res;
        console.log("liste des series ", this.series);
      },
      error: (error) => {
        console.log('error' , error);
      }
    });
    this.emitter.event.subscribe((data) => {
      if (data.action === 'SERIE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'SERIE_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  
  initFilterForm() {
    this.filterForm = this.fb.group({
      libelle: [''],
      modele: [''],
      ordre: ['ASC'],
      count: [10]
    });
  }
  
  // Méthodes pour le formulaire de filtre
  onFilter() {
    const filterData = this.filterForm.value;
    this.filterService.search(filterData, 'parc/serie', null).subscribe(
      res => {
        this.filter = this.filterService.filter;
        this.series = res.data;
        return res.data;
      }, 
      err => { return []; }
    );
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
        confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
        confirmButtonColor: '#d33',
      }).then((result) => {
        if (!result.dismiss) {
          // Implémenter la suppression multiple
          // this.serieService.deleteMultiple(this.selectedRowKeys).subscribe(...)
        }
      });
    }
  }

  appendToList(row): void {
    this.series.unshift(row);
  }
  
  update(row): void {
    const index = this.series.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.series[index] = row;
    }
  }
  
  addSerie() {
    this.openModal(SerieAddComponent, 'md', true, 'static', false, '', { edit: false });
  }
  
  showSerie(row) {
    this.openModal(SerieShowComponent, 'md', true, 'static', false, '', { serie: row });
  }
  
  editSerie(row) {
    this.openModal(SerieAddComponent, 'md', true, 'static', false, '', { edit: true, serie: row });
  }
  
  printerSerie(row): void {
    this.serieService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.serieService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.series.findIndex(x => x.id === item.id);
            if (index !== -1) { this.series.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  onPrinter(): void {
    this.serieService.printer('LIST', this.currentUser.uuid, this.filter);
  }

  onImportation(): void {
    // Implémenter la fonctionnalité d'importation
    // const modalRef = this.modalService.open(ImportationComponent, { size: 'lg', backdrop: 'static' });
    // modalRef.componentInstance.type = this.type;
  }

  onExport() {
    this.serieService.export(this.currentUser.uuid, this.filterForm.value);
  }
  
  onModel() {
    this.serieService.getGenerer();
  }
  
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result === 'SERIE') {
        // Après une modification ou un ajout, rafraîchir la liste
        this.onFilter();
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
        this.onFilter();
      }
    }, (reason) => {});
  }
}
