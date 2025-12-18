
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Marche } from '@core/models/dmc/marche';
import { MarcheService } from '@core/services/dmc/marche.service';

@Component({
  selector: 'app-marche-file-detail',
  templateUrl: './marche-file-detail.component.html',
  styleUrls: ['./marche-file-detail.component.scss']
})
export class MarcheFileDetailComponent implements OnInit {

  title = '';
  marche: Marche;
  file: any

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private marcheService: MarcheService
  ) {
    this.marche = this.marcheService.getMarche();
    this.file = this.marcheService.getFile();
    this.title = "Détails du fichier : " + this.file.name
  }

  ngOnInit(): void {
  }

  printer(row): void {
    // this.constatService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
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
