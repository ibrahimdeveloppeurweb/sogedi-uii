import { Component, OnInit } from '@angular/core';
import { Direction } from '@core/models/setting/direction';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { DirectionAddComponent } from '../direction-add/direction-add.component';

@Component({
  selector: 'app-direction-show',
  templateUrl: './direction-show.component.html',
  styleUrl: './direction-show.component.scss'
})
export class DirectionShowComponent implements OnInit {

  direction:any;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
    
    constructor(
      private modalService: NgbModal,
      private activeModal: NgbActiveModal,
      private directionService: DirectionService
    ) {
    
    }
    
    ngOnInit(): void {
        this.getDirection()
    }
    getDirection() {
      this.directionService.show(this.modalRefData.direction.uuid).subscribe((res:any) => {
        this.direction = res.data;

      })
    }
        
        edit(direction: Direction) {
          this.openModal(DirectionAddComponent, 'lg', true, 'static', false, '', { edit: true, direction: direction })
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
              this.getDirection();
            }
          }, (reason) => {});
        }
      
        close() {
          this.activeModal.close('Close');
        }
    

}
