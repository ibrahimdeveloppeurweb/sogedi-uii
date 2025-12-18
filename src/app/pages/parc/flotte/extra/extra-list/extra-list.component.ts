import { Component, Input, OnInit } from '@angular/core';
import { Extra } from '@core/models/parc-auto/extra';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ExtraService } from '@core/services/parc-auto/extra.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ExtraAddComponent } from '../extra-add/extra-add.component';
import { ExtraShowComponent } from '../extra-show/extra-show.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-extra-list',
  templateUrl: './extra-list.component.html',
  styleUrls: ['./extra-list.component.scss']
})
export class ExtraListComponent implements OnInit {

  @Input() extras: Extra[];
  currentUser : any;

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private extraService: ExtraService,
    private tokenService: TokenStorageService
  ) { }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'EXTRA_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'EXTRA_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.extras.unshift(row);
  }
  update(row): void {
    const index = this.extras.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.extras[index] = row;
    }
  }
  add() {
    this.modalService.dismissAll();
    this.extraService.edit = false;
    this.modal(ExtraAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  show(row) {
    this.extraService.setEtra(row)
    this.modal(ExtraShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  edit(row) {
    this.extraService.setEtra(row);
    this.extraService.edit = true;
    this.modal(ExtraAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  printerExtra(row): void {
    this.extraService.printer('SHOW', this.currentUser.uuid, row.uuid);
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
        this.extraService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.extras.findIndex(x => x.id === item.id);
            if (index !== -1) { this.extras.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }

}
