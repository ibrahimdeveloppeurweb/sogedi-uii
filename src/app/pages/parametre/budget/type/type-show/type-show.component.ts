import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { TypeAddComponent } from '../type-add/type-add.component';
import { TypeService } from '@core/services/budget/type.service';
import { Globals } from '@core/helpers/globals';
import { Type } from '@core/models/budget/type';

@Component({
  selector: 'app-type-show',
  templateUrl: './type-show.component.html',
  styleUrls: ['./type-show.component.scss']
})
export class TypeShowComponent implements OnInit {
  title = '';
  type: Type;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private typeService: TypeService
  ) {
    this.type= this.typeService.getType()
    this.title = "Détails du type " + this.type.detail
  }

  ngOnInit(): void {
  }

  editType(row) {
    this.modalService.dismissAll();
    this.typeService.setType(row);
    this.typeService.edit = true;
    this.modal(TypeAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerType(row): void {
    this.typeService.printer('SHOW', this.userSession.uuid, row.uuid);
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
