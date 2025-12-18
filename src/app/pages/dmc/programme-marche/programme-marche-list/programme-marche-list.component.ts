import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProgrammeRh } from '@core/models/rh/programme-rh';
import { ProgrammeMarcheService } from '@core/services/dmc/programme-marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ProgrammeRhService } from '@core/services/rh/programme-rh.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProgrammeMarcheAddComponent } from '../programme-marche-add/programme-marche-add.component';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-programme-marche-list',
  templateUrl: './programme-marche-list.component.html',
  styleUrls: ['./programme-marche-list.component.scss']
})
export class ProgrammeMarcheListComponent implements OnInit {

  @Input() programmes : ProgrammeRh[];
  dtOptions: any = {};

  constructor(
    private programmeMarcheService: ProgrammeRhService,
    private modalService: NgbModal,
    private emitter: EmitterService,
    public router: Router,
    private permissionsService: NgxPermissionsService
    ) {
      const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
      this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }

  show(row) {
    console.log(row)
    this.router.navigate(['/admin/dmc/programme/show/' + row.list.uuid]);
  }

  edit(row) {
    this.programmeMarcheService.edit = true;
    this.programmeMarcheService.setProgramme(row);
    this.modal(ProgrammeMarcheAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  print(row) {

  }

  delete(row) {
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
        // this.programmeMarcheService.getDelete(row.list.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.programmes.findIndex((x) => {
        //       return x.uuid === row.list.uuid;
        //     });
        //     if (index !== -1) {
        //       this.programmes.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }
}
