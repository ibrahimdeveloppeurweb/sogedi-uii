import { ModeleAddComponent } from '@pages/parametre/parc-auto/modele/modele-add/modele-add.component';
import { ModeleShowComponent } from '@pages/parametre/parc-auto/modele/modele-show/modele-show.component';
import { Component, Input, OnInit } from '@angular/core';
import { Modele } from '@core/models/parc-auto/modele';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ModeleService } from '@core/services/parc-auto/modele.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { ImportComponent } from '@shared/components/import/import.component';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-modele-list',
  templateUrl: './modele-list.component.html',
  styleUrls: ['./modele-list.component.scss']
})
export class ModeleListComponent implements OnInit {
  @Input() modeles: Modele[];
  @Input() filter: any;
  currentUser : any;
  type = 'MODELE';
  
  // Nouvelles propriétés pour le composant modernisé
  filterForm: FormGroup;
  filterCollapsed = false;
  selectedRowKeys: any[] = [];
  selectedRowsData: any[] = [];
  counts = [
    { value: 10, label: '10' },
    { value: 25, label: '25' },
    { value: 50, label: '50' },
    { value: 100, label: '100' }
  ];
  columns: any[] = [
    { dataField: 'libelle', caption: 'Libellé', datatype: 'string', name: 'libelle', alignment: 'left' },
    { dataField: 'marque.libelle', caption: 'Marque', datatype: 'string', name: 'marque', alignment: 'left' },
    { dataField: 'createdAt', caption: 'Créé le', datatype: 'date', name: 'createdAt', alignment: 'left' },
  ];

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private modeleService: ModeleService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private importationService: ImportationService,
    private formBuilder: FormBuilder,
    private filterService: FilterService
    ) {
      const permission = this.tokenService.getPermissionToken();
      this.permissionsService.loadPermissions(permission);
      this.currentUser = this.tokenService.getDataToken();
      this.initFilterForm();
    }

  ngOnInit() {
    const list = this.modeleService.index().subscribe({
      next: (res:any) => {
        this.modeles = res;
        console.log("liste des types ", this.modeles);
      },
      error: (error) => {
        console.log('error' , error);
      }
    });
    this.emitter.event.subscribe((data) => {
      if (data.action === 'MODELE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'MODELE_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  
  // Méthodes pour le formulaire de filtre
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      libelle: [''],
      marque: [''],
      order: ['ASC'],
      count: [10]
    });
  }
  
  onFilter() {
    const formValues = this.filterForm.value;
    this.filterService.search(formValues, 'modele', this.currentUser.uuid).subscribe(
      (res: any) => {
        this.modeles = res;
      },
      (error) => {
        console.error('Erreur lors du filtrage des modèles', error);
      }
    );
  }
  
  resetFilterForm() {
    this.filterForm.reset({
      libelle: '',
      marque: '',
      order: 'ASC',
      count: 10
    });
    this.onFilter();
  }
  
  // Méthodes pour la gestion de la sélection
  onSelectionChanged(e: any) {
    this.selectedRowsData = e.selectedRowsData;
    this.selectedRowKeys = e.selectedRowKeys;
  }
  
  onRowClick(e: any) {
    // Gérer le clic sur une ligne si nécessaire
  }
  
  onRowDblClick(e: any) {
    if (e.data) {
      this.showModele(e.data);
    }
  }
  
  // Méthode pour la suppression multiple
  deleteMultiple() {
    if (this.selectedRowKeys.length === 0) return;
    
    Swal.fire({
      title: 'Confirmation',
      text: `Voulez-vous vraiment supprimer ${this.selectedRowKeys.length} modèle(s) ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#d33'
    }).then((result) => {
      if (result.isConfirmed) {
        // Implémenter la suppression multiple dans le service ModeleService
        // this.modeleService.deleteMultiple(this.selectedRowKeys).subscribe(
        //   (res: any) => {
        //     if (res.status === 'success') {
        //       this.selectedRowKeys.forEach(uuid => {
        //         const index = this.modeles.findIndex(x => x.uuid === uuid);
        //         if (index !== -1) { this.modeles.splice(index, 1); }
        //       });
        //       this.selectedRowKeys = [];
        //       Swal.fire('Succès', 'Les modèles ont été supprimés avec succès', 'success');
        //     }
        //   },
        //   (error) => {
        //     console.error('Erreur lors de la suppression multiple', error);
        //     Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression', 'error');
        //   }
        // );
        
        // En attendant l'implémentation de la méthode deleteMultiple
        Swal.fire('Information', 'La fonctionnalité de suppression multiple sera disponible prochainement', 'info');
      }
    });
  }

  appendToList(row): void {
    this.modeles.unshift(row);
  }
  update(row): void {
    const index = this.modeles.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.modeles[index] = row;
    }
  }
  addModele() {
    this.openModal(ModeleAddComponent, 'md', true, 'static', false, '', { edit: false });
  }
  showModele(row) {
    this.openModal(ModeleShowComponent, 'md', true, 'static', false, '', { modele: row });
  }
  editModele(row) {
    this.openModal(ModeleAddComponent, 'md', true, 'static', false, '', { edit: true, modele: row });
  }
  printerModele(row): void {
    this.modeleService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.modeleService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.modeles.findIndex(x => x.id === item.id);
            if (index !== -1) { this.modeles.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }


  onPrinter() {
    this.modeleService.printer('LISTE',  this.currentUser.uuid, this.filter);
  }

  onExport() {
    this.modeleService.export(this.currentUser.uuid, this.filter);
  }
  onModel(){
    this.modeleService.getGenerer();
  }
  onImportation() {
    this.modalService.dismissAll();
    this.importationService.setType(this.type);
    this.modal(ImportComponent, 'modal-basic-title', 'md', true, 'static');
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result === 'MODELE') {
        this.modeleService.index().subscribe(res => { return this.modeles = res; }, error => {});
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
      if (result === 'new') {
        // Rafraîchir la liste si nécessaire
        this.modeleService.index().subscribe(res => { return this.modeles = res; }, error => {});
      }
    }, (reason) => {});
  }
}
