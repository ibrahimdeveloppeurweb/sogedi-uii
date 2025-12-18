import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Processe } from '@core/models/dmc/processe';
import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@core/theme/shared/utils/globals';
import { ProcesseService } from '@core/services/dmc/processe.service';
import { ProcesseAddComponent } from '../processe-add/processe-add.component';
import { ProcesseShowComponent } from '../processe-show/processe-show.component';

@Component({
  selector: 'app-processe-list',
  templateUrl: './processe-list.component.html',
  styleUrls: ['./processe-list.component.scss']
})
export class ProcesseListComponent implements OnInit {
  @Input() processes: Processe[];
  @Input() action: boolean = true;
  dtOptions: any = {};

  constructor(
    private modalService: NgbModal,
    private processeService: ProcesseService
  ) { }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }

  add() {
    this.modalService.dismissAll();
    this.processeService.edit = false;
    this.modal(ProcesseAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  show(row) {
    this.processeService.setProcesse(row);
    this.processeService.edit = true;
    this.modal(ProcesseShowComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  edit(row) {
    this.processeService.setProcesse(row);
    this.processeService.edit = true;
    this.modal(ProcesseAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  delete(item?, url?, service?) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.processeService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.processes.findIndex(x => x.id === item.id);
        //     if (index !== -1) { this.processes.splice(index, 1); }
        //   }
        // });
      }
    });
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.processeService.getList(null).subscribe(res => { return this.processes = res; }, error => {});
      }
    }, (reason) => {});
  }
}
