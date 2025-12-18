
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Annee } from '@core/models/setting/annee';
import { Globals } from '@core/helpers/globals';
import { AnneeService } from '@core/services/setting/annee.service';
import { FerieAddComponent } from '../ferie-add/ferie-add.component';
import { JourFerieService } from '@core/services/setting/jour-ferie.service copy';
import { JourFerie } from '@core/models/setting/jour-ferie';

@Component({
  selector: 'app-ferie-show',
  templateUrl: './ferie-show.component.html',
  styleUrl: './ferie-show.component.scss'
})
export class FerieShowComponent implements OnInit {

  title = '';
  ferie: JourFerie;
  userSession = Globals.user

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private jourFerieService: JourFerieService
  ) {
    this.ferie= this.jourFerieService.getJourFerie()
    this.title = "Détails de ferie " + this.ferie.dateFormat
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.jourFerieService.setJourFerie(row);
    this.jourFerieService.edit = true;
    this.modal(FerieAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.jourFerieService.printer('SHOW', this.userSession.uuid, row.uuid);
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

