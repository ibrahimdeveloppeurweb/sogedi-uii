import { Component, OnInit } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClasseAddComponent } from '../classe-add/classe-add.component';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-classe-list',
  templateUrl: './classe-list.component.html',
  styleUrls: ['./classe-list.component.scss']
})
export class ClasseListComponent implements OnInit {

  constructor(

    private modalService: NgbModal,
    private emitter: EmitterService,
    private classeService: ClasseService
  ) { }

  ngOnInit() {
  }
  add() {
    this.modalService.dismissAll();
    this.classeService.edit = false;
    this.modal(ClasseAddComponent, 'modal-basic-title', 'lg', true, 'static');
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
