
import { Etape } from '@core/models/dmc/etape';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { EtapeService } from '@core/services/dmc/etape.service';
import { EtapeAddComponent } from '../etape-add/etape-add.component';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-etape-show',
  templateUrl: './etape-show.component.html',
  styleUrls: ['./etape-show.component.scss']
})
export class EtapeShowComponent implements OnInit {
  title: string = '';
  etape: Etape;

  constructor(
    public modalNg: NgbActiveModal,
    private modalService: NgbModal,
    private etapeService: EtapeService
  ) {
    this.etape = this.etapeService.getEtape();
    this.title = "Détail de l'étape " + this.etape.libelle;
  }

  ngOnInit() {}

  edit(item) {
    this.modalService.dismissAll();
    this.etapeService.edit = true;
    this.etapeService.setEtape(item);
    this.modal(EtapeAddComponent, 'modal-basic-title', 'md', true, 'static');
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
        // this.etapeService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }
  onClose() {
    this.modalNg.close();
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
