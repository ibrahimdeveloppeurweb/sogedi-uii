import { Component, OnInit } from '@angular/core';
import { Nature } from '@model/rh/nature';
import { NatureService } from '@service/rh/nature.service';
import { Globals } from '@theme/shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NatureAddComponent } from '../nature-add/nature-add.component';
import { NgxPermissionsService } from 'ngx-permissions';

@Component({
  selector: 'app-nature-show',
  templateUrl: './nature-show.component.html',
  styleUrls: ['./nature-show.component.scss']
})
export class NatureShowComponent implements OnInit {
  title = '';
  nature: Nature;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private natureService: NatureService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);

    this.nature = this.natureService.getNature()
    this.title = "Détails du nature " + this.nature.libelle
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.natureService.setNature(row);
    this.natureService.edit = true;
    this.modal(NatureAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.natureService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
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
