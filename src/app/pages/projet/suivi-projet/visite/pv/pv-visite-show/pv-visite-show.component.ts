import { Component, OnInit } from '@angular/core';
import { PvExecution } from '@core/models/projet/pv-execution';
import { PvExecutionService } from '@core/services/projet/pv-execution.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { PvVisiteAddComponent } from '../pv-visite-add/pv-visite-add.component';
import Swal from 'sweetalert2';
import { VisiteShowComponent } from '../../visite-show/visite-show.component';

@Component({
  selector: 'app-pv-visite-show',
  templateUrl: './pv-visite-show.component.html',
  styleUrl: './pv-visite-show.component.scss'
})
export class PvVisiteShowComponent implements OnInit {
  loading: boolean = false;
  pv: PvExecution;
  modalRefData = { pv: null }
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private pvService: PvExecutionService,
  ) {}

  ngOnInit(): void {
    this.pv = this.modalRefData?.pv ?? null;
    console.log(this.pv)
  }
  
  onEdit(pv: PvExecution) {
    this.openModal(PvVisiteAddComponent, 'xl', true, 'static', false, false, 'visite-modal', 
      { pv: pv,  visite: pv?.visite, projet: null, edit: true }
    );
  }
    
  onPrint(pv: PvExecution) {
    Swal.fire('Impression', 'Foctionnalité en cours dévéloppement', 'info')
  }
      
  onShow(data: any) {
    this.openModal(VisiteShowComponent, 'xl', true, 'static', false, false, 'visite-modal', { visite: data });
  }

  onDelete(pv: PvExecution) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.pvService.delete(pv.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.close()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }
  
  close(action?) {
    this.activeModal.close(action);
  }
  
  openModal(content:any, size?:string, centered?:boolean, backdrop?:boolean|'static', fullscreen?:boolean, scrollable?:boolean, windowClass?:string, datas?:any) {
    const modalRef = this.modalService?.open(
      content, 
      {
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
      if (result && typeof result === 'object' && !Array.isArray(result)) {
        if (result.type === 'Success') {
          this.pv = result.data
        }
      } else {
        return
      }
    }, (reason) => {});
  }
}