import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AnneeAddComponent } from '../annee-add/annee-add.component';
import { Annee } from '@core/models/setting/annee';
import { Globals } from '@core/helpers/globals';
import { AnneeService } from '@core/services/setting/annee.service';

@Component({
  selector: 'app-annee-show',
  templateUrl: './annee-show.component.html',
  styleUrls: ['./annee-show.component.scss']
})
export class AnneeShowComponent implements OnInit {

  title = '';
  annee: Annee;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private anneeService: AnneeService
  ) {
    this.annee= this.anneeService.getAnnee()
    this.title = "Détails de l'année " + this.annee.libelle
  }

  ngOnInit(): void {
  }

  editAnnee(row) {
    this.modalService.dismissAll();
    this.anneeService.setAnnee(row);
    this.anneeService.edit = true;
    this.modal(AnneeAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printerAnnee(row): void {
    this.anneeService.printer('SHOW', this.userSession.uuid, row.uuid);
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
