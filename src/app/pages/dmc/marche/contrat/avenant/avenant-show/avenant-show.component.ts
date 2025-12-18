import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AvenantAddComponent } from '../avenant-add/avenant-add.component';
import { Avenant } from '@core/models/dmc/avenant';
import { AvenantService } from '@core/services/dmc/avenant.service';
import { AvenantFileComponent } from '../avenant-file/avenant-file.component';
import { ContratMarche } from '@core/models/dmc/contrat-marche';

@Component({
  selector: 'app-avenant-show',
  templateUrl: './avenant-show.component.html',
  styleUrls: ['./avenant-show.component.scss']
})
export class AvenantShowComponent implements OnInit {
  avenant: Avenant;
  title: string = "";
  // userSession = Globals.user;
  contrat: ContratMarche

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private avenantService: AvenantService,
    private contratService: ContratMarcheService
  ) {
    this.avenant = this.avenantService.getAvenant();
    this.title = "Détails de l'avenant " + this.avenant.numero;
  }

  ngOnInit() {
  }

  edit(row) {
    this.avenantService.setAvenant(row);
    this.contratService.setContrat(this.avenant.contrat)
    this.avenantService.edit = true;
    this.modal(AvenantAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  print(row) {
    // this.avenantService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  showFile(file) {
    this.avenantService.setAvenant(this.avenant);
    this.avenantService.setFile(file);
    this.modal(AvenantFileComponent, 'modal-basic-title', 'lg', true, 'static');
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

}
