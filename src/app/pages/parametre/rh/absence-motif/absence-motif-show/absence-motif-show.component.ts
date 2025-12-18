import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AbsenceMotifAddComponent } from '../absence-motif-add/absence-motif-add.component';
import { AbsenceMotif } from '@core/models/rh/absence-motif';
import { Globals } from '@core/helpers/globals';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';

@Component({
  selector: 'app-absence-motif-show',
  templateUrl: './absence-motif-show.component.html',
  styleUrls: ['./absence-motif-show.component.scss']
})
export class AbsenceMotifShowComponent implements OnInit {
  title = '';
  motif: AbsenceMotif;
  userSession = Globals.user;

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private motifService: AbsenceMotifService
  ) {
    this.motif = this.motifService.getAbsenceMotif()
    this.title = "Détails du motif : " + this.motif.libelle
  }

  ngOnInit(): void {
  }

  edit(row) {
    this.modalService.dismissAll();
    this.motifService.setAbsenceMotif(row);
    this.motifService.edit = true;
    this.modal(AbsenceMotifAddComponent, 'modal-basic-title', 'md', true, 'static');
  }

  printer(row): void {
    this.motifService.printer('SHOW', this.userSession.uuid, row.uuid);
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
