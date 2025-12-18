import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { VidangeService } from '@core/services/parc-auto/vidange.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { VidangeAddComponent } from '../vidange-add/vidange-add.component';
import { environment } from '@env/environment';
import { Vidange } from '@core/models/parc-auto/vidange';

@Component({
  selector: 'app-vidange-show',
  templateUrl: './vidange-show.component.html',
  styleUrls: ['./vidange-show.component.scss']
})
export class VidangeShowComponent implements OnInit {
  file: any;
  title = '';
  vidange: Vidange;
  files: any[] = [];
  inFiles: any[] = [];
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  
  constructor(
    // public modale: NgbActiveModal,
    private activeModal: NgbActiveModal,
    private modalService: NgbModal,
    private vidangeService: VidangeService
  ) {
    this. vidange= this.vidangeService.getVidange()
    this.title = "Détails de la vidange " + this.vidange.numero
  }

  ngOnInit(): void {
  }

  editVidange(row) {
    this.modalService.dismissAll();
    this.vidangeService.setVidange(row);
    this.vidangeService.edit = true;
    this.modal(VidangeAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerVidange(row): void {
    // this.vidangeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  showFile(file) {
    this.vidangeService.setFile(file);
    this.file = this.vidangeService.getFile();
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
