import { Component, OnInit } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { Permission } from '@core/models/security/permission';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PermissionService } from '@core/services/security/permission.service';
import { PermissionAddComponent } from '../permission-add/permission-add.component';

@Component({
  selector: 'app-permission-show',
  templateUrl: './permission-show.component.html',
  styleUrl: './permission-show.component.scss'
})
export class PermissionShowComponent implements OnInit {
  permission: any;
  modalRefData: any;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;

  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private activeModal: NgbActiveModal,
    private permissionService: PermissionService
  ) {

  }

  ngOnInit(): void {
    this.getPermission()
  }

  getPermission() {
    this.permissionService.show(this.modalRefData.permission.uuid).subscribe((res:any) => {
      this.permission = res.data;
    })
  }
  
  edit(permission: Permission) {
    this.openModal(PermissionAddComponent, 'lg', true, 'static', false, '', { edit: true, permission: permission })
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
        this.getPermission();
      }
    }, (reason) => {});
  }

  close() {
    this.activeModal.close('Close');
  }
}