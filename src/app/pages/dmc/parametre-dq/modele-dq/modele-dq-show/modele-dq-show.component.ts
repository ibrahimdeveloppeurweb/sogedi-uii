import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModeleDQ } from '@core/models/dmc/modele-dq';
import { ModeleDqService } from '@core/services/dmc/modele-dq.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modele-dq-show',
  templateUrl: './modele-dq-show.component.html',
  styleUrls: ['./modele-dq-show.component.scss']
})
export class ModeleDqShowComponent implements OnInit {
  modele: ModeleDQ;
  title: string = "";
  // userSession = Globals.user;

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private modeleDqService: ModeleDqService
  ) {
    this.modele = this.modeleDqService.getModele();
    this.title = "Détails du modèle " + this.modele.code;
  }

  ngOnInit() { }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

  onClose() {
    this.modale.close();
  }

}
