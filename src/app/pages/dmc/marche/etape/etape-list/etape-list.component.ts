import { Etape } from '@core/models/dmc/etape';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@core/utils/globals';
import { EtapeService } from '@core/services/dmc/etape.service';
import { EtapeAddComponent } from '../etape-add/etape-add.component';
import { EtapeShowComponent } from '../etape-show/etape-show.component';

@Component({
  selector: 'app-etape-list',
  templateUrl: './etape-list.component.html',
  styleUrls: ['./etape-list.component.scss']
})
export class EtapeListComponent implements OnInit {
  @Input() etapes: Etape[];
  @Input() action: boolean = true;
  dtOptions: any = {};

  constructor(
    private modalService: NgbModal,
    private etapesService: EtapeService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }

  add(){
    this.modalService.dismissAll();
    this.etapesService.edit = false;
    this.modal(EtapeAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  edit(row) {
    this.etapesService.setEtape(row);
    this.etapesService.edit = true;
    this.modal(EtapeAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  show(row) {
    this.etapesService.setEtape(row);
    this.etapesService.edit = true;
    this.modal(EtapeShowComponent, 'modal-basic-title', 'md', true, 'static');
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
        // this.etapesService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.etapes.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.etapes.splice(index, 1); }
        //   }
        // });
      }
    });
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.etapesService.getList().subscribe(res => { return this.etapes = res; }, error => {});
      }
    }, (reason) => {});
  }
}
