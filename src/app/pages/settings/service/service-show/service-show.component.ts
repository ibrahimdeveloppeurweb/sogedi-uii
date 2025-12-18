import { Component, OnInit } from '@angular/core';
import { Service } from '@core/models/setting/service';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ServiceService } from '@core/services/setting/service.service';
import { ServiceAddComponent } from '../service-add/service-add.component';

@Component({
  selector: 'app-service-show',
  templateUrl: './service-show.component.html',
  styleUrl: './service-show.component.scss'
})
export class ServiceShowComponent implements OnInit {

    service: any;
    modalRefData: any;
    toast = GlobalComponent.Toast;
    validation = GlobalComponent.validation;
  
    constructor(
      private modalService: NgbModal,
      private activeModal: NgbActiveModal,
      private serviceService: ServiceService
    ) {
  
    }
  
    ngOnInit(): void {
      this.getService()
    }
  
    getService() {
      console.log('modalRefData:', this.modalRefData);
      console.log('service:', this.modalRefData?.service);
      console.log('uuid:', this.modalRefData?.service?.uuid);
      this.serviceService.show(this.modalRefData?.service?.uuid).subscribe((res:any) => {
      this.service = res.data;
      console.log(this.service);  

     })
    }
    edit(service: Service) {
      this.openModal(ServiceAddComponent, 'lg', true, 'static', false, '', { edit: true, service: service })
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
          this.getService();
        }
      }, (reason) => {});
    }
  
    close() {
      this.activeModal.close('Close');
    }


}
