import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { VisiteService } from '@core/services/parc-auto/visite.service';
// import { Globals } from '@shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { VisiteAddComponent } from '../visite-add/visite-add.component';
import { environment } from '@env/environment';
import { Visite } from '@core/models/parc-auto/visite';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-visite-show',
  templateUrl: './visite-show.component.html',
  styleUrls: ['./visite-show.component.scss']
})
export class VisiteShowComponent implements OnInit {
  file: any;
  title = '';
  visite: Visite;
  files: any[] = [];
  inFiles: any[] = [];
  currentUser: any;
//   userSession = Globals.user
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    private activeModal: NgbActiveModal,
    private modalService: NgbModal,
    private visiteService: VisiteService,
    private tokenService: TokenStorageService,
  ) {
    this. visite= this.visiteService.getVisite()
    this.title = "Détails de la visite " + this.visite.numero
  }

  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
  }

  editVisite(row) {
    this.modalService.dismissAll();
    this.visiteService.setVisite(row);
    this.visiteService.edit = true;
    this.modal(VisiteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerVisite(row): void {
    this.visiteService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  showFile(file) {
    this.visiteService.setFile(file);
    this.file = this.visiteService.getFile();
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
