import { Router } from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Financement } from '@core/models/dmc/financement';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@theme/shared/utils/globals';
// import { ThemeOptions } from '@appRoot/theme-options';
import { EmitterService } from '@core/services/extra/emitter.service';
import { Component, Input, OnInit } from '@angular/core';
import { FinancementService } from '@core/services/dmc/financement.service';
import { AccordFinancementShowComponent } from '../accord-financement-show/accord-financement-show.component';
import { AccordFinancementAddComponent } from '../accord-financement-add/accord-financement-add.component';
import { NgxPermissionsService } from 'ngx-permissions';


@Component({
  selector: 'app-accord-financement-list',
  templateUrl: './accord-financement-list.component.html',
  styleUrls: ['./accord-financement-list.component.scss']
})
export class AccordFinancementListComponent implements OnInit {
  @Input() financements: Financement[];
  @Input() action: boolean = true;
  // userSession = Globals.user
  dtOptions: any = {};
  filter: any;
  type = 'FIANANCEMENT';

  constructor(
    public router: Router,
    // public globals: ThemeOptions,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private financementService: FinancementService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
    this.emitter.event.subscribe((data) => {
      if (data.action === 'FINANCEMENT_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'FINANCEMENT_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  appendToList(row): void {
    this.financements.unshift(row);
  }
  update(row): void {
    const index = this.financements.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.financements[index] = row;
    }
  }
  show(row) {
    this.financementService.setFinancement(row);
    this.modal(AccordFinancementShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  edit(row) {
    this.financementService.setFinancement(row);
    this.financementService.edit = true;
    this.modal(AccordFinancementAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  print(financement) {}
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
        // this.financementService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.financements.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.financements.splice(index, 1); }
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
    }).result.then((result: any) => {}, (reason) => {});
  }
}
