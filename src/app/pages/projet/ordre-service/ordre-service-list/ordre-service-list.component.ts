import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { OsService } from '@core/services/dmc/os.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { OrdreServiceAddComponent } from '../ordre-service-add/ordre-service-add.component';
import { OrdreServiceShowComponent } from '../ordre-service-show/ordre-service-show.component';
import { Os } from '@core/models/dmc/os';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ordre-service-list',
  templateUrl: './ordre-service-list.component.html',
  styleUrl: './ordre-service-list.component.scss'
})
export class OrdreServiceListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();

  ordresServices: Os[];
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private osService: OsService
  ) {}

  ngOnInit(): void {
    this.ordresServices = this.projet ? this.projet?.ordresServices : [];
  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }

  onUpdateOsList(os) {
    const index = this.ordresServices.findIndex((x:any) => {return x.uuid === os.uuid;});
    if (index !== -1) {
      this.ordresServices.splice(index, 1);
    }
  }
  
  onAdd() {
    const modalRef = this.modalService.open(OrdreServiceAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {os: null, projet: this.projet, edit: false};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this.onUpdateOsList(result.data);
    }, (reason) => {});
  }

  onEdit(os:Os) {
    const modalRef = this.modalService.open(OrdreServiceAddComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {os: os, projet: this.projet, edit: true};
    modalRef.result.then((result: any) => {
      this.reload.emit();
      this.onUpdateOsList(result.data);
    }, (reason) => {});
  }

  onShow(os:Os) {
    const modalRef = this.modalService.open(OrdreServiceShowComponent, { centered: true, size: 'xl', backdrop: 'static', animation: true });
    modalRef.componentInstance.modalRefData = {os: os, projet: this.projet};
    modalRef.result.then((result: any) => {
      
    }, (reason) => {});
  }
    
  onDelete(os: Os) {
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
        this.osService.delete(os.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.onUpdateOsList(res);
            this.reload.emit();
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

}
