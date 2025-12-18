import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { ActivatedRoute } from '@angular/router';
// import { Globals } from '@core/theme/shared/utils/globals';
import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AvenantShowComponent } from '../avenant-show/avenant-show.component';
import { AvenantAddComponent } from '../avenant-add/avenant-add.component';
import { AvenantService } from '@core/services/dmc/avenant.service';
import { Avenant } from '@core/models/dmc/avenant';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import { NgxPermissionsService } from 'ngx-permissions';

@Component({
  selector: 'app-avenant-list',
  templateUrl: './avenant-list.component.html',
  styleUrls: ['./avenant-list.component.scss']
})
export class AvenantListComponent implements OnInit {
  @Input() contrat: ContratMarche
  @Input() avenants: Avenant[] = []
  totalMontant = 0;
  totalMontantA = 0;
  title: string = "";
  dtOptions: any = {};
  // avenants: Avenant[] = [];
  // userSession = Globals.user;

  constructor(
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private avenantService: AvenantService,
    private route: ActivatedRoute,
    private contratService: ContratMarcheService,
    private permissionsService: NgxPermissionsService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    if (this.contrat) {
      if (!this.avenants) {
        // this.avenantService.getList(this.contrat.uuid).subscribe( res => {
        //   this.avenants = res;
        //   // this.onCalcul()
        // })
      }
    } 
    
    // else if (!this.contrat && this.projet) {
    //   this.contratService.getSingle(this.route.snapshot.params.id).subscribe((res) => {
    //     this.contrat = res.data
    //     this.avenantService.getList(this.contrat.uuid).subscribe( res => {
    //       this.avenants = res;
    //       // this.onCalcul()
    //     })
    //   })
    // }

  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
  }
  // onCalcul() {
  //   this.avenants.forEach(item => {
  //     this.totalMontant += item.montant;
  //     this.totalMontantA += item.montantA;
  //   });
  // }
  show(row) {
    this.avenantService.setAvenant(row);
    this.modal(AvenantShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  edit(row) {
    this.avenantService.setAvenant(row);
    this.contratService.setContrat(this.contrat ? this.contrat : row.contrat)
    this.avenantService.edit = true;
    this.modal(AvenantAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  print(row) {
    // this.avenantService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }
  delete(avenant) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        // this.avenantService.getDelete(avenant.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.avenants.findIndex((x) => {
        //       return x.uuid === avenant.uuid;
        //     });
        //     if (index !== -1) {
        //       this.avenants.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

}
