import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PvExecution } from '@core/models/projet/pv-execution';
import { PvExecutionService } from '@core/services/projet/pv-execution.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { PvReunionAddComponent } from '../pv-reunion-add/pv-reunion-add.component';
import { ReunionShowComponent } from '../../reunion-show/reunion-show.component';
import { PvReunionShowComponent } from '../pv-reunion-show/pv-reunion-show.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-pv-reunion-list',
  templateUrl: './pv-reunion-list.component.html',
  styleUrl: './pv-reunion-list.component.scss'
})
export class PvReunionListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();
  
  pvs: PvExecution[] = [];
  theming = GlobalComponent.theming

  constructor(
    private modalService: NgbModal,
    private pvService: PvExecutionService,
  ) {}

  ngOnInit(): void {
    if (this.projet && this.projet.uuid) {
      this.loadPvs();
    }
  }

  loadPvs() {
    this.pvService.index(this.projet.uuid, 'REUNION').subscribe({
      next:(res) => {
        this.pvs = res;
        console.log('PV => ', res)
      },
    });
  }

  onAdd() {
    this.openModal(PvReunionAddComponent, 'xl', true, 'static', false, false, 'reunion-modal', { projet: this.projet, edit: false });
  }
    
  onShow(type: string, data: any) {
    if(type === 'REUNION') {
      this.openModal(ReunionShowComponent, 'xl', true, 'static', false, false, 'reunion-modal', { reunion: data });
    } else {
      this.openModal(PvReunionShowComponent, 'xl', true, 'static', false, false, 'reunion-modal', { pv: data });
    }
  }
  
  onEdit(pv: PvExecution) {
    this.openModal(PvReunionAddComponent, 'xl', true, 'static', false, false, 'reunion-modal', 
      { pv: pv,  reunion: pv?.reunion, projet: this.projet, edit: true }
    );
  }
  
  onPrint(pv: PvExecution) {
    Swal.fire('Impression', 'Foctionnalité en cours dévéloppement', 'info')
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
            this.loadPvs()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }

  onGetStatusBadgeColor(status:string) {
    if(status === 'REJETE') { return 'danger' }
    else if(status === 'VALIDE') { return 'succcess' }
    else if(status === 'ATTENTE') { return 'warning' }
    else if(status === 'REVISION') { return 'info' }
    else { return 'dark' }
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
      this.reload.emit();
      this.loadPvs();
    }, (reason) => {});
  }

}
