import { Component, OnInit } from '@angular/core';

import Swal from 'sweetalert2/dist/sweetalert2.js';

import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { CircuitService } from '@core/services/setting/circuit.service';
import { Circuit } from '@core/models/setting/circuit';
import { CircuitAddComponent } from '../circuit-add/circuit-add.component';

@Component({
  selector: 'app-circuit-show',
  templateUrl: './circuit-show.component.html',
  styleUrls: ['./circuit-show.component.scss']
})
export class CircuitShowComponent implements OnInit {
  title: string = '';
  circuit: Circuit;

  constructor(
    public modalNg: NgbActiveModal,
    private modalService: NgbModal,
    private circuitService: CircuitService,
  ) {
    this.circuit = this.circuitService.getCircuit();
    this.title = 'Détail du circuit ' + this.circuit.libelle;
  }

  ngOnInit() {}

  onClose() {
    this.modalNg.close();
  }
  editCircuit(item) {
    this.modalService.dismissAll();
    this.circuitService.edit = true;
    this.circuitService.setCircuit(item);
    this.modal(CircuitAddComponent, 'modal-basic-title', 'md', true, 'static');
  }
  deleteCircuit(item) {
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
        this.circuitService.delete(item.uuid).subscribe((res: any) => {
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
