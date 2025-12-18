import { Component, Input, OnInit } from '@angular/core';
import { DiplomeSelection } from '@core/models/dmc/diplome-selection';
import { DiplomeSelectionService } from '@core/services/dmc/diplome-selection.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { ImportationService } from '@core/services/other/importation.service';
// import { ImportationComponent } from '@core/theme/shared/components/importation/importation.component';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { DiplomeSelectionAddComponent } from '../diplome-selection-add/diplome-selection-add.component';
import { DiplomeSelectionShowComponent } from '../diplome-selection-show/diplome-selection-show.component';

@Component({
  selector: 'app-diplome-selection-list',
  templateUrl: './diplome-selection-list.component.html',
  styleUrls: ['./diplome-selection-list.component.scss']
})
export class DiplomeSelectionListComponent implements OnInit {

  @Input() diplomes: DiplomeSelection[];
  @Input() action: boolean = true;
  @Input() filter: any;
  dtOptions: any = {};
  // userSession = Globals.user;
  type = 'DIPLOME'

  constructor(private modalService: NgbModal,
    private emitter: EmitterService,
    private diplomeService: DiplomeSelectionService,
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService,
    private importationService: ImportationService) {
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
    }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }
  addDiplome() {
    this.modalService.dismissAll();
    this.diplomeService.edit = false;
    this.modal(DiplomeSelectionAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  show(row) {
    this.diplomeService.setDiplome(row)
    this.modal(DiplomeSelectionShowComponent, 'modal-basic-title', 'md', true, 'static')
  }
  edit(row) {
    this.diplomeService.setDiplome(row);
    this.diplomeService.edit = true;
    this.modal(DiplomeSelectionAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  delete(item?, url?, service?) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.diplomeService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.diplomes.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.diplomes.splice(index, 1); }
        //   }
        // });
      }
    });
  }

  onPrinter() {
    // this.diplomeService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  printerFonction(row): void {
    // this.diplomeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  onExport() {
    // this.diplomeService.getExport(this.userSession.uuid, this.filter);
  }


  onModel(){
    this.diplomeService.getGenerer();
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
      if(result === 'new' || result == 'DIPLOME') {
        // this.diplomeService.getList().subscribe(res => { return this.diplomes = res; }, error => {});
      }
    }, (reason) => {});
  }


}
