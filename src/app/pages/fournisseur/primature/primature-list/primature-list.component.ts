import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Router } from '@angular/router';
import { Primature } from '@core/models/tiers/primature';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PrimatureService } from '@core/services/tiers/primature.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PrimatureAddComponent } from '../primature-add/primature-add.component';

@Component({
  selector: 'app-primature-list',
  templateUrl: './primature-list.component.html',
  styleUrls: ['./primature-list.component.scss']
})
export class PrimatureListComponent implements OnInit {

  @Input() primatures: Primature[];
  @Input() action: boolean = false;
  @Input() showAction: boolean = false;
  // dtOptions: any = Globals.dataTable;
  // userSession = Globals.user;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private primatureService: PrimatureService
  ) {
  }

  ngOnInit() {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PRIMATURE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'PRIMATURE_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.primatures.unshift(row);
  }
  update(row): void {
    const index = this.primatures.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.primatures[index] = row;
    }
  }
  // show(row) {
  //   this.primatureService.setPrimature(row);
  //   this.modal(PrimatureShowComponent, 'modal-basic-title', 'lg', true, 'static');
  // }
  show(row) {
    this.primatureService.setPrimature(row);
    this.router.navigate(['/admin/fournisseur/primatures/show/' + row.uuid]);
  }
  edit(row) {
    this.primatureService.edit = true;
    this.primatureService.setPrimature(row);
    this.modal(PrimatureAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  print(primature) {
    // this.primatureService.getPrinter('SHOW', this.userSession.uuid, primature.uuid);
  }
  delete(primature) {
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
        // this.primatureService.getDelete(primature.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.primatures.findIndex((x) => {
        //       return x.uuid === primature.uuid;
        //     });
        //     if (index !== -1) {
        //       this.primatures.splice(index, 1);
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
