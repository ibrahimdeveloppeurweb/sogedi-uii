import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Router } from '@angular/router';
import { Pagds } from '@core/models/tiers/pagds';
import { EmitterService } from '@core/services/extra/emitter.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PagdsAddComponent } from '../pagds-add/pagds-add.component';
import { PagdsService } from '@core/services/tiers/pagds.service';

@Component({
  selector: 'app-pagds-list',
  templateUrl: './pagds-list.component.html',
  styleUrls: ['./pagds-list.component.scss']
})
export class PagdsListComponent implements OnInit {

  @Input() pagds: Pagds[];
  @Input() action: boolean = false;
  @Input() showAction: boolean = false;
  // dtOptions: any = Globals.dataTable;
  // userSession = Globals.user;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private pagdservice: PagdsService
  ) {
  }

  ngOnInit() {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PAGDS_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'PAGDS_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.pagds.unshift(row);
  }
  update(row): void {
    const index = this.pagds.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.pagds[index] = row;
    }
  }
  // show(row) {
  //   this.pagdservice.setPagds(row);
  //   this.modal(pagdshowComponent, 'modal-basic-title', 'lg', true, 'static');
  // }
  show(row) {
    this.pagdservice.setPagds(row);
    this.router.navigate(['/admin/fournisseur/pagds/show/' + row.uuid]);
  }
  edit(row) {
    this.pagdservice.edit = true;
    this.pagdservice.setPagds(row);
    this.modal(PagdsAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  print(pagds) {
    // this.pagdservice.getPrinter('SHOW', this.userSession.uuid, pagds.uuid);
  }
  delete(pagds) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enregistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.pagdservice.getDelete(pagds.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.pagds.findIndex((x) => {
        //       return x.uuid === pagds.uuid;
        //     });
        //     if (index !== -1) {
        //       this.pagds.splice(index, 1);
        //     }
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
