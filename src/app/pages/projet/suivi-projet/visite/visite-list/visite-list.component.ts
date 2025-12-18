import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { VisiteChantier } from '@core/models/projet/visite-chantier';
import { VisiteChantierService } from '@core/services/projet/visite-chantier.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { VisiteAddComponent } from '../visite-add/visite-add.component';
import { VisiteShowComponent } from '../visite-show/visite-show.component';
import Swal from 'sweetalert2';
import { PvVisiteAddComponent } from '../pv/pv-visite-add/pv-visite-add.component';

@Component({
  selector: 'app-visite-list',
  templateUrl: './visite-list.component.html',
  styleUrl: './visite-list.component.scss'
})
export class VisiteListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();

  visites: VisiteChantier[] = [];
  theming = GlobalComponent.theming

  constructor(
    private modalService: NgbModal,
    private visiteService: VisiteChantierService
  ) {}

  ngOnInit(): void {
    if (this.projet && this.projet.uuid) {
      this.loadVisites();
    }
  }

  loadVisites() {
    this.visiteService.index(this.projet.uuid).subscribe({
      next: (data: VisiteChantier[]) => {
        this.visites = data;
      },
      error: (error) => {
        console.error('Error loading visites:', error);
      }
    });
  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }

  onAdd() {
    this.openModal(VisiteAddComponent, 'xl', true, 'static', false, false, 'visite-modal', { projet: this.projet, edit: false });
  }
  
  onShow(visite: VisiteChantier) {
    this.openModal(VisiteShowComponent, 'xl', true, 'static', false, false, 'visite-modal', { visite: visite });
  }

  onEdit(visite: VisiteChantier) {
    this.openModal(VisiteAddComponent, 'xl', true, 'static', false, false, 'visite-modal', { visite: visite, projet: this.projet, edit: true });
  }

  onPrint(visite: VisiteChantier) {
    Swal.fire('Impression', 'Foctionnalité en cours dévéloppement', 'info')
  }

  onGeneratePv(visite: VisiteChantier) {
    this.openModal(PvVisiteAddComponent, 'xl', true, 'static', false, false, 'visite-modal', { visite: visite, projet: this.projet });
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
            this.loadVisites()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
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
      this.loadVisites();
      // if(result !== 'Cancel') {
      //   if(result === 'Success') {
      //     this.reload.emit();
      //     this.loadvisites();
      //   }
      // }
    }, (reason) => {});
  }

}