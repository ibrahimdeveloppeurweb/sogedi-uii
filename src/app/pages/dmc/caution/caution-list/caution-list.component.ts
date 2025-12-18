import { CautionShowComponent } from '../caution-show/caution-show.component';
import { Component, Input, OnInit } from '@angular/core';
import { Caution } from '@core/models/dmc/caution';
import { CautionService } from '@core/services/dmc/caution.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CautionAddComponent } from '../caution-add/caution-add.component';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-caution-list',
  templateUrl: './caution-list.component.html',
  styleUrls: ['./caution-list.component.scss']
})
export class CautionListComponent implements OnInit {

  @Input() cautions: Caution[];
  dtOptions: any = {};

  constructor(
    private permissionsService: NgxPermissionsService,
    private cautionService: CautionService,
    private modalService: NgbModal
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }
  showCaution(row) {
    this.cautionService.edit = true;
    this.cautionService.setCaution(row);
    this.modal(CautionShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  editCaution(row) {
    this.cautionService.edit = true;
    this.cautionService.setCaution(row);
    this.modal(CautionAddComponent, 'modal-basic-title', 'xl', true, 'static');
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
        // this.cautionService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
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
     if(result === 'new'){
      // this.cautionService.getList().subscribe((res) => {
      //   this.cautions = res;
      // })
     }
    }, (reason) => {
    });
  }
}
