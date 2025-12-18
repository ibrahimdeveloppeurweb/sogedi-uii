import { Component, ElementRef, ViewChild } from '@angular/core';
import { Stationnement } from '@core/models/parc-auto/stationnement';
import { StationnementService } from '@core/services/parc-auto/stationnement.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StationnementAddComponent } from '../stationnement-add/stationnement-add.component';

@Component({
  selector: 'app-stationnement-show',
  templateUrl: './stationnement-show.component.html',
  styleUrls: ['./stationnement-show.component.scss']
})
export class StationnementShowComponent {
  file: any;
  title = '';
  modalRefData: any;
  stationnement: Stationnement;
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  loading: boolean=false;
  constructor(
    public activeModal: NgbActiveModal,
    private modaleService: NgbModal,
    private modalService: NgbModal,
    private stationnementService: StationnementService
  ) {
    this. stationnement= this.stationnementService.getStationnement()
    this.title = "Détails de la carte de stationnement: " + this.stationnement.code
  }

  ngOnInit(): void {
  }

  onClose() {
    // this.form.reset()
    this.activeModal.dismiss('Cancel');
    // this.modal.close('ferme');
  }

  showFile(file) {
    this.stationnementService.setFile(file);
    this.file = this.stationnementService.getFile();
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

  editStationnement(row) {
    this.modalService.dismissAll();
    this.stationnementService.setStationnement(row);
    this.stationnementService.edit = true;
    this.openModal(StationnementAddComponent, 'xl', true, 'static', false, false, '', { edit: true, stationnement: row });
  }

  printerStationnement(row): void {
    // this.visiteService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  openModal(
    content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, 
    centered:boolean=true, 
    backdrop?:boolean | 'static', 
    fullscreen?:boolean, 
    scrollable?:boolean,
    windowClass?:string,  
    datas?: any
  ) {
    const modalRef = this.modaleService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        scrollable:scrollable, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        
      }
    }, (reason) => {});
  }
}
