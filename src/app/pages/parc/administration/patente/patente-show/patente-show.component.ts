import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Patente } from '@core/models/parc-auto/patente';
import { PatenteService } from '@core/services/parc-auto/patente.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PatenteAddComponent } from '../patente-add/patente-add.component';
@Component({
  selector: 'app-patente-show',
  templateUrl: './patente-show.component.html',
  styleUrls: ['./patente-show.component.scss']
})
export class PatenteShowComponent {

  file: any;
  title = '';
  patente : Patente;
  files: any[] = [];
  inFiles: any[] = [];
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  
  constructor(
    // public modale: NgbActiveModal,
    private activeModal: NgbActiveModal,
    private modalService: NgbModal,
    private patenteService: PatenteService,
  ) {
    this.patente= this.patenteService.getPatente()
    this.title = "Détails de la patente " + this.patente.code
  }

  ngOnInit(): void {
  }

  editPatente(row) {
    this.modalService.dismissAll();
    this.patenteService.setPatente(row);
    this.patenteService.edit = true;
    this.modal(PatenteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerPatente(row): void {
    // this.vidangeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  showFile(file) {
    this.patenteService.setFile(file);
    this.file = this.patenteService.getFile();
    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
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

  onClose() {
    // this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
}
