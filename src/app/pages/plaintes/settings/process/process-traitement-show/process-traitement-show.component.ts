import { Component, OnInit, Input } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ProcessTraitementService } from '@core/services/plainte/process-traitement.service';
import { ProcessTraitement } from '@core/models/plainte/process-traitement';
import { GlobalComponent } from 'src/app/global-component';
import { ProcessTraitementAddComponent } from '../process-traitement-add/process-traitement-add.component';

@Component({
  selector: 'app-process-traitement-show',
  templateUrl: './process-traitement-show.component.html',
  styleUrls: ['./process-traitement-show.component.scss']
})
export class ProcessTraitementShowComponent implements OnInit {

  title = '';
  @Input() modalRefData: any;

  // @Input() process: ProcessTraitement;
  @Input() process: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  
  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private processService: ProcessTraitementService,
  ) {
    this.title = "Détails du processus de traitement "
  }

  ngOnInit(): void {
    this.getProcces();
  }

  getProcces(){
    this.processService.show(this.modalRefData.process.uuid).subscribe((res: any) => {
      this.process = res.data;
      console.log("data process",this.process);
    });
  }

  edit(process:ProcessTraitement) {
    this.openModal(ProcessTraitementAddComponent, 'lg', true, 'static', false, '', { edit: true, process: process });
  }

  // modal(component, type, size, center, backdrop) {
  //   this.modalService.open(component, {
  //     ariaLabelledBy: type,
  //     size: size,
  //     centered: center,
  //     backdrop: backdrop
  //   }).result.then((result: any) => {
  //   }, (reason) => {
  //   });
  // }

  openModal(content:any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, centered:boolean=true, backdrop?:boolean | 'static', fullscreen?:boolean, windowClass?:string,  datas?: any) {
    const modalRef = this.modalService?.open(
      content, 
      {
        ariaLabelledBy:'modal-basic', 
        size:size, centered:centered, 
        backdrop: backdrop, 
        windowClass:windowClass, 
        fullscreen:fullscreen, 
        animation: true
      }
    );
    
    modalRef.componentInstance.modalRefData = datas;
    console.log(datas);
    modalRef.result.then((result: any) => {
      if(result === 'Success') {
        this.getProcces();
      }
    }, (reason) => {});
  }

}

