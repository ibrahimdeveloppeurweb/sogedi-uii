import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { TypeAddComponent } from '../type-add/type-add.component';
import { TypeService } from '@core/services/budget/type.service';
import { Globals } from '@core/helpers/globals';
import { Type } from '@core/models/budget/type';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ImportationService } from '@core/services/other/importation.service';
import { FilterService } from '@core/services/other/filter.service';
import { GlobalComponent } from 'src/app/global-component';
import { FormGroup } from '@angular/forms';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { TypeShowComponent } from '../type-show/type-show.component';

@Component({
  selector: 'app-type-list',
  templateUrl: './type-list.component.html',
  styleUrls: ['./type-list.component.scss']
})
export class TypeListComponent implements OnInit {

  @Input() types: Type[];
  @Input() filter: any;
  userSession = Globals.user
  filterForm: FormGroup; 
  isLoading: boolean = false;
  filterCollapsed: boolean = false;
  counts = GlobalComponent.counts;  
  dtOptions: any = {};
  type = 'TYPE';
  columns: any[] = [];
 event = {
    categorie: null,
    code: null,
    count: null,
    create: null,
    dateD: null,
    dateF: null,
    etat: null,
    max: null,
    min: null,
    name: null,
    label: null,
    libelle: null,
    autre: null,
    ordre: "DESC",
    type: "BUDGET",
    uuid: null
  }
  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private typeService: TypeService,
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService,
    private importationService: ImportationService,
    private tokenService : TokenStorageService  
  ) {
    this.getColumns();
     // Permissions
    const permissions = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permissions);      
  }

  ngOnInit() {
    this.loadList()
    this.dtOptions = Globals.dataTable;
    this.emitter.event.subscribe((data) => {
      if (data.action === 'TYPE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'TYPE_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.types.unshift(row);
  }

  update(row): void {
    const index = this.types.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.types[index] = row;
    }
  }

 onFilter() {
    this.types = [];
    this.isLoading = true;
    this.filterService.search(this.event, 'budget', null).subscribe(
      res => {
        this.filter = this.filterService.filter;        
          this.types = res.data;
        return this.types;
      }, err => { }
    ) 
  }


   /**
   * Définir les colonnes pour le tableau
   */
  getColumns() {
    this.columns = [
      {
        name: "libelle",
        dataField: "libelle",
        caption: "Libellé",
        datatype: "string",
        alignment: "left",
      }, 
      {
        name: "type",
        dataField: "Type",
        caption: "Libellé",
        datatype: "string",
        alignment: "left",
      },
      {
        name: "dateCreation",
        dataField: "dateCreation", // ← Pointer vers la propriété transformée
        caption: "Date de création",
        datatype: "string", // ← string car déjà formatée
        alignment: "left",
      }
    ];
  }


  loadList() {
    this.typeService.index().subscribe(res => { 
      if(res) {
        console.log('res',res)
        this.types = res;
      }  
     },
      error => {

       });
  }

  addType() {
    this.modalService.dismissAll();
    this.typeService.edit = false;
    this.modal(TypeAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  showType(row) {
    this.typeService.setType(row)
    this.modal(TypeShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  editType(row) {
    this.typeService.setType(row);
    this.typeService.edit = true;
    this.modal(TypeAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

    /**
     * Réinitialiser le formulaire de filtre
   */
    onResetFilterForm() {
      this.filterForm.reset();
      this.filterForm.get("count")?.setValue(10);
      this.loadList(); // Recharger les données
    }

  printerType(row): void {
    this.typeService.printer('SHOW', this.userSession.uuid, row.uuid);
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
        this.typeService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.types.findIndex(x => x.id === item.id);
            if (index !== -1) { this.types.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  onPrinter() {
    this.typeService.printer('LISTE', this.userSession.uuid, this.filter);
  }

  onExport() {
    this.typeService.export(this.userSession.uuid, this.filter);
  }

  onModel() {
    // this.typeService.getGenerer();
  }

  onImportation() {
    this.modalService.dismissAll();
    this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { 
      if(result === 'new') {
        this.loadList()
      }
    }, (reason) => { });
  }
  get f() {
    return this.filterForm.controls;
  }
}
