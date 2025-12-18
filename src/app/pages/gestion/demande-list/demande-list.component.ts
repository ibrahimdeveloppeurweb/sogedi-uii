
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';
import { NgxPermissionsService } from 'ngx-permissions';
import { Demande } from '@core/models/rh/demande';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CongeService } from '@core/services/rh/conge.service';
import { FilterService } from '@core/services/other/filter.service';
import { DemandeService } from '@core/services/rh/demande.service';
import { Router } from '@angular/router';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-demande-list',
  templateUrl: './demande-list.component.html',
  styleUrls: ['./demande-list.component.scss']
})
export class DemandeListComponent implements OnInit {
  @Input() demandes : Demande[];
  @Input() widget: any;
  @Input() type: string = '';
  @Input() action: boolean = true;
  // userSession = Globals.user;
  dtOptions: any = {};
  isRoot = false;
  user: any;
  currentUser: any;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private congeService: CongeService,
    private filterService: FilterService,
    private demandeService: DemandeService,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService
  ) {   
    // this.isRoot = this.user.agent ? false : true;
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    this.user =  this.tokenService.getDataToken();
  }

  ngOnInit() {
     console.log("res", this.demandes);
    this.emitter.event.subscribe((data) => {
      if (data.action === 'DEMANDE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'DEMANDE_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.demandes.unshift(row);
  }
  update(row): void {
    const index = this.demandes.findIndex(x => x.list.uuid === row.list.uuid);
    if (index !== -1) {
      this.demandes[index] = row;
    }
  }
  onShowConge(row) {
    this.router.navigateByUrl(`/admin/rh/demande/conge/show/${row?.list.uuid}`)
  }
  onEditConge(uuid) {
    this.congeService.uuid = uuid;
    // this.modal(CongesAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  delete(uuid) {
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
        this.congeService.delete(uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.demandes.findIndex(x => x.list.uuid === uuid);
            if (index !== -1) { this.demandes.splice(index, 1); }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  validation(uuid) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment valider cette demande ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        const data = {
          jour:null,
          uuid: uuid
        };
        this.demandeService.validate(data).subscribe((res: any) => {
          if (res.status === 'success') {
            this.update(res.data);
            Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
  rejet(uuid) {
    Swal.fire({
      title: 'Motif de rejet',
      input: 'textarea',
      inputAttributes: {
        autocapitalize: 'off',
        placeholder: 'Veuillez être préciser le motif de votre refus'
      },
      showCancelButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Rejeter <i class="fas fa-window-close"></i>',
      confirmButtonColor: 'green',
      preConfirm: (motif) => {
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result: any) => {
      if (result.value) {
        const data = {
          motif: result.value,
          uuid: uuid
        }
        this.demandeService.rejete(data).subscribe((res: any) => {
          if (res.status === 'success') {
            this.update(res.data);
            Swal.fire('', 'Le refus a été éffectuée avec succès !', 'success');
          }
        });
      }
    })
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {

    }, (reason) => {});
  }
  printerDemande(row): void {
    this.congeService.printer('SHOW', this.currentUser.uuid, row.conges);
  }
}

