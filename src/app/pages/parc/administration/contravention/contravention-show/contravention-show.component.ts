import { environment } from '@env/environment';
import { Contravention } from '@core/models/parc-auto/contravention';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ContraventionService } from '@core/services/parc-auto/contravention.service';
import { ContraventionAddComponent } from '../contravention-add/contravention-add.component';

@Component({
  selector: 'app-contravention-show',
  templateUrl: './contravention-show.component.html',
  styleUrls: ['./contravention-show.component.scss']
})
export class ContraventionShowComponent {
  file: any;
  title = '';
  contravention : Contravention;
  files: any[] = [];
  inFiles: any[] = [];
  type: boolean = false;
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    // public modale: NgbActiveModal,
    private activeModal: NgbActiveModal,
    private modalService: NgbModal,
    private contraventionService: ContraventionService,
  ) {
    this.type = this.contraventionService.getType()
    this.contravention= this.contraventionService.getContravention()
    this.title = "Détails de la contravention " + this.contravention.code
  }

  ngOnInit(): void {
  }

  editContravention(row) {
    this.modalService.dismissAll();
    this.contraventionService.setContravention(row);
    this.contraventionService.edit = true;
    this.modal(ContraventionAddComponent, 'modal-basic-title', 'xl', true, 'static');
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

  showFile(file) {
    this.contraventionService.setFile(file);
    this.file = this.contraventionService.getFile();
    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
  }

  printerContravention(row): void {
    // this.vidangeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  onClose() {
    // this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
}
