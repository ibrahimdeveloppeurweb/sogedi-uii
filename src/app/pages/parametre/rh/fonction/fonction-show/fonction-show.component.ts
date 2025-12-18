import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FonctionAddComponent } from '../fonction-add/fonction-add.component';
import { NgxPermissionsService } from 'ngx-permissions';
import { FonctionService } from '@core/services/rh/fonction.service';
import { Globals } from '@core/helpers/globals';
import { Fonction } from '@core/models/rh/fonction';

@Component({
  selector: 'app-fonction-show',
  templateUrl: './fonction-show.component.html',
  styleUrls: ['./fonction-show.component.scss']
})
export class FonctionShowComponent implements OnInit {
  title = '';
  fonction: Fonction;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private fonctionService: FonctionService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);

    this.fonction = this.fonctionService.getFonction()
    this.title = "Détails de la fonction " + this.fonction.libelle
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.fonctionService.setFonction(row);
    this.fonctionService.edit = true;
    this.modal(FonctionAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.fonctionService.printer('SHOW', this.userSession.uuid, row.uuid);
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
