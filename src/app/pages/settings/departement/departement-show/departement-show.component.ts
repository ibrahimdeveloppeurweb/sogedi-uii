import { Component, OnInit } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { Departement } from '@core/models/setting/departement';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { DepartementAddComponent } from '../departement-add/departement-add.component';

@Component({
  selector: 'app-departement-show',
  templateUrl: './departement-show.component.html',
  styleUrl: './departement-show.component.scss'
})
export class DepartementShowComponent implements OnInit {


    departement: any;
    modalRefData: any;
    toast = GlobalComponent.Toast;
    validation = GlobalComponent.validation;
  
    constructor(
      private modalService: NgbModal,
      private emitter: EmitterService,
      private activeModal: NgbActiveModal,
      private departementService: DepartementService

    ) {
  
    }
  
    ngOnInit(): void {
      this.getDepartement()
    }
  
    getDepartement() {
      this.departementService.show(this.modalRefData.departement.uuid).subscribe((res:any) => {
        this.departement = res.data;
      })
    }
    
    edit(departement: Departement) {
      this.openModal(DepartementAddComponent, 'lg', true, 'static', false, '', { edit: true, departement: departement })
    }
    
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
      modalRef.result.then((result: any) => {
        if(result === 'Success') {
          this.getDepartement();
        }
      }, (reason) => {});
    }
  
    close() {
      this.activeModal.close('Close');
    }
}
