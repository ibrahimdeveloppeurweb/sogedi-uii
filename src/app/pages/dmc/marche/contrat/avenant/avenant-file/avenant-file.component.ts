
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AvenantService } from '@core/services/dmc/avenant.service';
import { Avenant } from '@core/models/dmc/avenant';

@Component({
  selector: 'app-avenant-file',
  templateUrl: './avenant-file.component.html',
  styleUrls: ['./avenant-file.component.scss']
})
export class AvenantFileComponent implements OnInit {

  title = '';
  avenant: Avenant;
  file: any

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private avenantService: AvenantService
  ) {
    this.avenant = this.avenantService.getAvenant();
    this.file = this.avenantService.getFile();
    this.title = "Détails du fichier : " + this.file.name
  }

  ngOnInit(): void {
  }

  printer(row): void {
    // this.constatService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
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
