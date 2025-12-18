import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Assurance } from '@core/models/parc-auto/assurance';
import { AssuranceService } from '@core/services/parc-auto/assurance.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AssuranceAddComponent } from '../assurance-add/assurance-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-assurance-show',
  templateUrl: './assurance-show.component.html',
  styleUrl: './assurance-show.component.scss'
})
export class AssuranceShowComponent implements OnInit {
  file: any;
  title = '';
  assurance: Assurance;
  currentUser : any
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  modalRefData: any;
 loading: boolean=false;

  constructor(
    public modal: NgbActiveModal,
    private modaleService: NgbModal,
    private tokenService: TokenStorageService,
    private assuranceService: AssuranceService
  ) {
      this.currentUser = this.tokenService.getDataToken();

  }

  ngOnInit(): void {
    this.assurance = this.modalRefData?.assurance;
    const user = this.assurance.code ?? '';
    this.title = "Détail de l'assurance " + user;
  }

  editAssurance(row) {
    this.openModal(AssuranceAddComponent, 'xl', true, 'static', false, false, '', { edit: true, assurance: row });
  }

  showFile(file) {
    this.openModal(this.previewFiles, 'xl', true, 'static', false, false, '', { edit: true, assurance: file });
  }

  printerAssurance(row): void {
    this.assuranceService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }
  onClose(){
      this.modal.close('ferme');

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
