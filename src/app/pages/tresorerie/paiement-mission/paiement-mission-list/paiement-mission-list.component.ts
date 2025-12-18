import { Router } from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PaiementMission } from '@core/models/tresorerie/paiement-mission';
import { PaiementMissionService } from '@core/services/tresorerie/paiement-mission.service';
import { PaiementMissionShowComponent } from '../paiement-mission-show/paiement-mission-show.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-paiement-mission-list',
  templateUrl: './paiement-mission-list.component.html',
  styleUrls: ['./paiement-mission-list.component.scss']
})
export class PaiementMissionListComponent implements OnInit {
  @Input() paiements: PaiementMission[];
  @Input() type: string;
  dtOptions: any = {};
  currentUser: any;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private tokenService: TokenStorageService,
    private paiementService: PaiementMissionService
  ) { }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PAIEMENT_MISSION_ADD') {
        this.add(data.payload);
      }
      if (data.action === 'PAIEMENT_MISSION_UPDATE') {
        this.update(data.payload);
      }
    });
  }
  add(row): void {
    const index = this.paiements.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.paiements.splice(index, 1);
    }
  }
  update(row): void {
    const index = this.paiements.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.paiements.splice(index, 1);
    }
  }

  show(row) {
    this.paiementService.setPaiement(row)
    this.modal(PaiementMissionShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  valider(row) {
    let title = "Êtes-vous sûr(e) de vouloir valider ce paiement de per diem ? Une fois validé, vous ne pourrez plus le modifier."
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#1bc943',
    }).then((result: any) => {
      if (result.dismiss) {
      } else {
        Swal.fire({
          title: "Attention, en cliquant sur le bouton de validation, le paiement sera validé. L'agent sera alors notifié par e-mail du règlement de ses frais de mission.",
          text: "Êtes-vous certain de vouloir valider ce paiement de perdiems ? Une fois validé, vous ne pourrez plus le modifier.",
          showCancelButton: true,
          confirmButtonText: '<i class="fas fa-check"></i> Oui',
          cancelButtonText: 'Non',
          confirmButtonColor: '#1bc943',
        }).then((result: any) => {
          if (result.dismiss) {

          } else {
            const data = { uuid: row.uuid };
            this.paiementService.validate(data).subscribe((res: any) => {
              if (res.status === 'success') {
                let item = res.data
                const index = this.paiements.findIndex(x => x.uuid === item.uuid);
                if (index !== -1) {
                  this.paiements[index] = item;
                }
                this.emitter.emit({ action: 'PAIEMENT_VALIDE', payload: res.data });
                Swal.fire({
                  title: "La validation a été éffectuée avec succès.  Pourriez-vous s'il vous plaît imprimer le reçu de paiement ?",
                  showDenyButton: false,
                  showCancelButton: false,
                  confirmButtonText: 'Ok',
                }).then((result: any) => {
                  this.paiementService.printer("SHOW", this.currentUser.uuid, item.uuid);
                })
              }
            });
          }
        })
      }
    })
  }
  edit(row) {
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => { });
  }

  print(row) {
    if (row?.etat === 'VALIDE') {
      this.paiementService.printer("SHOW", this.currentUser.uuid, row.uuid);
    }
  }
}
