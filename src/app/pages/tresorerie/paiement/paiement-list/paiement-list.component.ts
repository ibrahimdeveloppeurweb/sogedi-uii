import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Paiement } from '@appRoot/model/tresorerie/paiement';
import { PaiementService } from '@appRoot/service/tresorerie/paiement.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PaiementAddComponent } from '../paiement-add/paiement-add.component';
import { PaiementShowComponent } from '../paiement-show/paiement-show.component';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Globals } from '@appRoot/theme/shared/utils/globals';
import { EmitterService } from '@appRoot/service/emitter.service';

@Component({
  selector: 'app-paiement-list',
  templateUrl: './paiement-list.component.html',
  styleUrls: ['./paiement-list.component.scss']
})
export class PaiementListComponent implements OnInit {

  @Input() paiements: Paiement[];
  userSession = Globals.user;
  dtOptions: any = {};

  constructor(
    private modalService: NgbModal,
    private paiementService: PaiementService,
    private route: ActivatedRoute,
    private emitter: EmitterService,
  ) {
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PAIEMENT_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'PAIEMENT_UPDATED') {
        this.update(data.payload);
      }
    });
  }
  appendToList(row): void {
    this.paiements.unshift(row);
  }
  update(row): void {
    const index = this.paiements.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.paiements[index] = row;
    }
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        this.paiementService.getList().subscribe(res => {
          this.paiements = res;
        }, error => {});
      }
    }, (reason) => {});
  }
  
  showPaiement(row) {
    this.paiementService.setPaiement(row)
    this.modal(PaiementShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  editPaiement(row) {
    this.paiementService.edit = true;
    this.paiementService.setPaiement(row);
    this.modal(PaiementAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  delete(row) {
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
        this.paiementService.getDelete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.paiements.findIndex((x) => {
              return x.uuid === row.uuid;
            });
            if (index !== -1) {
              this.paiements.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }


}
