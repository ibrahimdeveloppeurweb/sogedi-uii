import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { OldConstat } from '@core/models/projet/constat';
import { ConstatService } from '@core/services/projet/constat.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { OldConstatShowComponent } from '../old-constat-show/old-constat-show.component';
import Swal from 'sweetalert2';
import { ConstatAddComponent } from '../../constat/constat-add/constat-add.component';

@Component({
  selector: 'app-old-constat-list',
  templateUrl: './old-constat-list.component.html',
  styleUrl: './old-constat-list.component.scss'
})
export class OldConstatListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();

  constats: OldConstat[] = [];
  theming = GlobalComponent.theming;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private constatService: ConstatService
  ) { }

  ngOnInit(): void {
    if (this.projet && this.projet.uuid) {
      this.loadConstats();
    }
  }

  loadConstats(){
    this.constatService.index(this.projet?.lot?.uuid).subscribe({
      next: (res) => {
        this.constats = this.projet.nouveau === "NON" ? res : [];
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

   onAdd() {
      this.modalService.dismissAll();
      this.constatService.edit = false;
      this.openModal(ConstatAddComponent, 'xl', true, 'static', false, false, '', {
            edit: true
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

  onShow(constat:OldConstat) {
    this.openModal(OldConstatShowComponent, 'xl', true, 'static', false, false, 'reunion-modal', { constat: constat });
  }
    
  onPrint(constat:OldConstat) {
    Swal.fire('Impression', 'Foctionnalité en cours dévéloppement', 'info')
  }
  
  onDelete(constat:OldConstat) {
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
        this.constatService.delete(constat.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.loadConstats()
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
      this.loadConstats();
    }, (reason) => {});
  }

}