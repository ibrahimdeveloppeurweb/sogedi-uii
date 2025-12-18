import { Component, OnInit } from '@angular/core';
import { Consommation } from '@core/models/parc-auto/consommation';
import { ConsommationService } from '@core/services/parc-auto/consommation.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConsommationAddComponent } from '../consommation-add/consommation-add.component';

@Component({
  selector: 'app-consommation-show',
  templateUrl: './consommation-show.component.html',
  styleUrls: ['./consommation-show.component.scss']
})
export class ConsommationShowComponent implements OnInit {

  title = '';
  consommation: Consommation;
  currentUser : any;

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private consommationService: ConsommationService
  ) {
    this. consommation= this.consommationService.getConsommation()
    this.title = "Détails de la consommation " + this.consommation.code
  }

  ngOnInit(): void {
  }

  editConsommation(row) {
    this.modalService.dismissAll();
    this.consommationService.setConsommation(row);
    this.consommationService.edit = true;
    this.modal(ConsommationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerConsommation(row): void {
    this.consommationService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {
    });
  }

}
