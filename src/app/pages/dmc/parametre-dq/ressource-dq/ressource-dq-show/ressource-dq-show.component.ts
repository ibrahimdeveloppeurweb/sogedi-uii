import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RessourceDQ } from '@core/models/dmc/ressource-dq';
import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-ressource-dq-show',
  templateUrl: './ressource-dq-show.component.html',
  styleUrls: ['./ressource-dq-show.component.scss']
})
export class RessourceDqShowComponent implements OnInit {
  ressource: RessourceDQ;
  title: string = "";
  // userSession = Globals.user;

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private ressourceDqService: RessourceDqService
  ) {
    this.ressource = this.ressourceDqService.getRessource();
    this.title = "Détails de la ressource " + this.ressource.code;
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
