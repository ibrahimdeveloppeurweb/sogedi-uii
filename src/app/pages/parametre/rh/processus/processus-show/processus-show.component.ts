import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProcessusAddComponent } from '../processus-add/processus-add.component';
import { Systeme } from '@core/models/setting/systeme';
import { SystemeService } from '@core/services/setting/systeme.service';

@Component({
  selector: 'app-processus-show',
  templateUrl: './processus-show.component.html',
  styleUrls: ['./processus-show.component.scss']
})
export class ProcessusShowComponent implements OnInit {
  title: string = '';
  systeme: Systeme;

  constructor(
    public modalNg: NgbActiveModal,
    private modalService: NgbModal,
    private systemeService: SystemeService
  ) {
    this.systeme = this.systemeService.getSysteme();
    this.title = 'Détail du processus de la  validation ' + this.systeme.circuit.libelle;
  }

  ngOnInit() {}

  onClose() {
    this.modalNg.close();
  }
  editProcessus(item) {
    this.modalService.dismissAll();
    this.systemeService.edit = true;
    this.systemeService.setSysteme(item);
    this.modal(ProcessusAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  deleteProcessus(item) {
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
        this.systemeService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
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
    }).result.then((result: any) => { }, (reason) => {});
  }
}
