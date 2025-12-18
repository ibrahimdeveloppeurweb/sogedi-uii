import { Component, OnInit } from '@angular/core';
import { SousCompteService } from '@core/services/comptabilite/sous-compte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SousCompteAddComponent } from '../sous-compte-add/sous-compte-add.component';

@Component({
  selector: 'app-sous-compte-list',
  templateUrl: './sous-compte-list.component.html',
  styleUrls: ['./sous-compte-list.component.scss']
})
export class SousCompteListComponent implements OnInit {

  constructor(

    private modalService: NgbModal,
    private emitter: EmitterService,
    private sousCompteService: SousCompteService
  ) { }

  ngOnInit() {
  }
  add() {
    this.modalService.dismissAll();
    this.sousCompteService.edit = false;
    this.modal(SousCompteAddComponent, 'modal-basic-title', 'lg', true, 'static');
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
