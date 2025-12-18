import { Component, ElementRef, ViewChild } from '@angular/core';
import { Reparation } from '@core/models/parc-auto/reparation';
import { ReparationService } from '@core/services/parc-auto/reparation.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ReparationAddComponent } from '../reparation-add/reparation-add.component';
import { DevisService } from '@core/services/parc-auto/devis.service';
import { DevisAddComponent } from '../../devis/devis-add/devis-add.component';
import { DevisShowComponent } from '../../devis/devis-show/devis-show.component';

@Component({
  selector: 'app-reparation-show',
  templateUrl: './reparation-show.component.html',
  styleUrls: ['./reparation-show.component.scss']
})
export class ReparationShowComponent {
  file: any;
  title = '';
  reparation: Reparation;
  files: any[] = [];
  inFiles: any[] = [];
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;

  constructor(
    private activeModal: NgbActiveModal,
    private modalService: NgbModal,
    private devisService: DevisService,
    private reparationService: ReparationService
  ) {
    this. reparation= this.reparationService.getReparation()
    this.title = "Détail de la demande de'intervention " + this.reparation.code
  }

  ngOnInit(): void {
  }

  editReparation(row) {
    this.modalService.dismissAll();
    this.reparationService.setReparation(row);
    this.reparationService.edit = true;
    this.modal(ReparationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  printerReparation(row): void {
    // this.visiteService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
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
    this.reparationService.setFile(file);
    this.file = this.reparationService.getFile();
    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
  }

  showDevis(row) {
  this.modalService.dismissAll();
  
  // Ouvrir le modal et passer les données directement
  const modalRef = this.modalService.open(DevisShowComponent, { 
    size: 'xl',
    backdrop: 'static'
  });
  
  // Passer les données au composant via les Input()
  modalRef.componentInstance.data = row; // Données complètes de la réparation
  modalRef.componentInstance.devis = row?.devis; // Devis spécifique  
  modalRef.componentInstance.title = `Détail Diagnostique & Devis - ${row?.code}`;
  
  console.log('Données passées au modal:', row);
  console.log('Devis:', row?.devis);
  
  // Gérer les actions de retour du modal
  modalRef.result.then((result) => {
    if (result === 'modifier') {
      // Ouvrir le formulaire de modification
    }
  }).catch(() => {
    // Modal fermé sans action
  });
}

  //  showDiagnostique(reparation) {
  //     this.modalService.dismissAll();
  //    this.devisService.setDevis(this.reparation.devis);
  //    this.devisService.edit = true;
  //    this.modal(this.previewFiles, "modal-basic-title", "xl", true, "static");
  //  }
  onClose() {
    // this.form.reset()
    this.activeModal.dismiss('Cancel');
  }

}
