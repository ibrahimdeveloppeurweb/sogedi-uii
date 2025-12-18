import { Component, Input, OnInit } from '@angular/core';
import { Nature } from '@model/rh/nature';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@service/emitter.service';
import { NatureService } from '@service/rh/nature.service';
import { FilterService } from '@service/filter.service';
import { NatureAddComponent } from '../nature-add/nature-add.component';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
import { Globals } from '@theme/shared/utils/globals';
import { ImportationComponent } from '@theme/shared/components/importation/importation.component';
import { ImportationService } from '@service/importation.service';
import { NatureShowComponent } from '../nature-show/nature-show.component';

@Component({
  selector: 'app-nature-list',
  templateUrl: './nature-list.component.html',
  styleUrls: ['./nature-list.component.scss']
})
export class NatureListComponent implements OnInit {
  @Input() natures: Nature[];
  @Input() action: boolean = true;
  @Input() filter: any;
  dtOptions: any = {};
  userSession = Globals.user;
  type = 'GRADE';

  constructor(private modalService: NgbModal,
    private emitter: EmitterService,
    private natureService: NatureService,
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService,
    private importationService: ImportationService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }


  ngOnInit() {
    this.dtOptions = Globals.dataTable;
  }

  addNature() {
    this.modalService.dismissAll();
    this.natureService.edit = false;
    this.modal(NatureAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  show(row) {
    this.natureService.setNature(row)
    this.modal(NatureShowComponent, 'modal-basic-title', 'md', true, 'static')
  }
  edit(row) {
    this.natureService.setNature(row);
    this.natureService.edit = true;
    this.modal(NatureAddComponent, 'modal-basic-title', 'md', true, 'static');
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
        this.natureService.getDelete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.natures.findIndex(x => x.id === item.id);
            if (index !== -1) { this.natures.splice(index, 1); }
          }
        });
      }
    });
  }

  onPrinter() {
    this.natureService.getPrinter('LISTE', this.userSession.uuid, this.filter);
  }

  printerNature(row): void {
    this.natureService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  onExport() {
    this.natureService.getExport(this.userSession.uuid, this.filter);
  }

  onModel() {
    this.natureService.getGenerer();
  }
  onImportation() {
    this.modalService.dismissAll();
    this.importationService.setType(this.type);
    this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new' || result == 'GRADE') {
        this.natureService.getList().subscribe(res => { return this.natures = res; }, error => { });
      }
    }, (reason) => { });
  }
}
