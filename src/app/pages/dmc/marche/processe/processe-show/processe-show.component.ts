import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Processe } from '@core/models/dmc/processe';
import { ProcesseService } from '@core/services/dmc/processe.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProcesseAddComponent } from '../processe-add/processe-add.component';

@Component({
  selector: 'app-processe-show',
  templateUrl: './processe-show.component.html',
  styleUrls: ['./processe-show.component.scss']
})
export class ProcesseShowComponent implements OnInit {
  title: string = '';
  processe: Processe;

  constructor(
    public modalNg: NgbActiveModal,
    private modalService: NgbModal,
    private processeService: ProcesseService
  ) {
    this.processe = this.processeService.getProcesse();
    this.title = 'Détail de la procedure de marché ' + this.processe.libelle;
  }

  ngOnInit() {}

  onClose() {
    this.modalNg.close();
  }
  edit(item) {
    this.modalService.dismissAll();
    this.processeService.edit = true;
    this.processeService.setProcesse(item);
    this.modal(ProcesseAddComponent, 'modal-basic-title', 'lg', true, 'static');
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
        // this.processeService.getDelete(item.uuid).subscribe((res: any) => {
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
    }).result.then((result: any) => { }, (reason) => {});
  }
}
