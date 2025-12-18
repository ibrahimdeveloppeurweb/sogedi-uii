import { Component, OnInit } from '@angular/core';
import { Groupe } from '@core/models/setting/groupe';
import { GlobalComponent } from 'src/app/global-component';
import { GroupeService } from '@core/services/setting/groupe.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GroupeAddComponent } from '../groupe-add/groupe-add.component';

@Component({
  selector: 'app-groupe-show',
  templateUrl: './groupe-show.component.html',
  styleUrl: './groupe-show.component.scss'
})
export class GroupeShowComponent implements OnInit {

    groupe: any;
    modalRefData: any;
    toast = GlobalComponent.Toast;
    validation = GlobalComponent.validation;
  
    constructor(
      private modalService: NgbModal,
      private activeModal: NgbActiveModal,
      private groupeService: GroupeService
    ) {
  
    }
  
    ngOnInit(): void {
      this.getGroupe()
    }
  
    getGroupe() {
      this.groupeService.show(this.modalRefData.groupe.uuid).subscribe((res:any) => {
        this.groupe = res.data;

      })
    }
    
    edit(groupe: Groupe) {
      this.openModal(GroupeAddComponent, 'lg', true, 'static', false, '', { edit: true, groupe: groupe })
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
          this.getGroupe();
        }
      }, (reason) => {});
    }
  
    close() {
      this.activeModal.close('Close');
    }

}
