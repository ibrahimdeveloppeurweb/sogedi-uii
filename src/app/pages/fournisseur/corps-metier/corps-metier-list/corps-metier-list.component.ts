import { Component, Input, OnInit } from '@angular/core';
import { CorpsMetier } from '@core/models/tiers/corps-metier';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CorpsMetierService } from '@core/services/tiers/corps-metier.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CorpsMetierAddComponent } from '../corps-metier-add/corps-metier-add.component';
import { CorpsMetierShowComponent } from '../corps-metier-show/corps-metier-show.component';
import { ImportationService } from '@core/services/other/importation.service';
// import { ImportationComponent } from '@core/theme/shared/components/importation/importation.component';

@Component({
  selector: 'app-corps-metier-list',
  templateUrl: './corps-metier-list.component.html',
  styleUrls: ['./corps-metier-list.component.scss']
})
export class CorpsMetierListComponent implements OnInit {

  @Input() corpsMetiers: CorpsMetier[];
  @Input() action: boolean = true;
  // userSession = Globals.user
  dtOptions: any = {};
  filter: any;
  type = 'COPRS_METIER';

  constructor(
    private emitter: EmitterService,
    private modalService: NgbModal,
    private corpsMetierService: CorpsMetierService,
    private importationService: ImportationService
  ) {}

  ngOnInit(){
    // this.dtOptions = Globals.dataTable;
  }

  addCorpsMetier(){
    this.modalService.dismissAll();
    this.corpsMetierService.edit = false;
    this.modal(CorpsMetierAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  showCorpsMetier(row){
    this.corpsMetierService.setCorpsMetier(row)
    this.modal(CorpsMetierShowComponent, 'modal-basic-title', 'md', true, 'static')
  }

  editCorpsMetier(row){
    this.corpsMetierService.edit = true;
    this.corpsMetierService.setCorpsMetier(row);
    this.modal(CorpsMetierAddComponent, 'modal-basic-title', 'md', true, 'static');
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
        // this.corpsMetierService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.corpsMetiers.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.corpsMetiers.splice(index, 1); }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  onPrinter() {
    // this.corpsMetierService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
  }

  onExport() {
    // this.corpsMetierService.getExport(this.userSession.uuid, this.filter);
  }

  onModel(){
    this.corpsMetierService.getGenerer();
  }

  onImportation() {
    this.modalService.dismissAll();
    this.importationService.setType(this.type);
    // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.corpsMetierService.getList().subscribe(res => { return this.corpsMetiers = res; }, error => {});
      }
    }, (reason) => {});
  }

}
