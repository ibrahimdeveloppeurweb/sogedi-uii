import { Component, OnInit } from '@angular/core';
import { VisiteChantier } from '@core/models/projet/visite-chantier';
import { VisiteChantierService } from '@core/services/projet/visite-chantier.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { VisiteAddComponent } from '../visite-add/visite-add.component';
import Swal from 'sweetalert2';
import { PvVisiteAddComponent } from '../pv/pv-visite-add/pv-visite-add.component';

@Component({
  selector: 'app-visite-show',
  templateUrl: './visite-show.component.html',
  styleUrl: './visite-show.component.scss'
})
export class VisiteShowComponent implements OnInit {
  loading: boolean = false;
  visite: VisiteChantier;
  modalRefData = { visite: null }
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private activeModal: NgbActiveModal,
    private visiteService: VisiteChantierService,
  ) {}

  ngOnInit(): void {
    this.visite = this.modalRefData?.visite ?? null;
  }
  
  onEdit(visite: VisiteChantier) {
    this.openModal(VisiteAddComponent, 'xl', true, 'static', false, false, 'visite-modal', { visite: visite, projet: visite.projet, edit: true });
  }
  
  onPrint(visite: VisiteChantier) {
    Swal.fire('Impression', 'Foctionnalité en cours dévéloppement', 'info')
  }
  
  onGeneratePv(visite: VisiteChantier) {
    this.openModal(PvVisiteAddComponent, 'xl', true, 'static', false, false, 'visite-modal', { visite: visite, projet: visite?.projet });
  }
  
  onDelete(visite: VisiteChantier) {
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
        this.visiteService.delete(visite.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.close('Succcess')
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
          this.visite = result.data
        }
      } else {
        return
      }
    }, (reason) => {});
  }
}