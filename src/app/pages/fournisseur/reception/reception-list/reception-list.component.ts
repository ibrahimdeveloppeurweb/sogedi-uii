import { Component, Input, OnInit } from '@angular/core';
import { ReceptionShowComponent } from '../reception-show/reception-show.component';
import { ReceptionAddComponent } from '../reception-add/reception-add.component';
// import { Globals } from '@core/theme/shared/utils/globals';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { ReceptionService } from '@core/services/tiers/reception.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { ETAT } from '@core/theme/shared/utils/functions';
import { environment } from '@env/environment';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Reception } from '@core/models/tiers/reception';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { CertificatService } from '@core/services/tiers/certificat.service';
import { ETAT } from '@core/helpers/functions';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-reception-list',
  templateUrl: './reception-list.component.html',
  styleUrls: ['./reception-list.component.scss']
})
export class ReceptionListComponent implements OnInit {
  @Input() receptions: Reception[];

  dtOptions: any = {};
  rotate = false;
  reception: any[] = [];
  fournisseur: Fournisseur;
  env = environment.production;
  currentUser: any;

  etat = ETAT

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private receptionService: ReceptionService,
    private certificatService: CertificatService,
    private tokenService: TokenStorageService,
    private fournisseurService: FournisseurService,
  ) {
  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
    this.currentUser = this.tokenService.getDataToken();
  }

  addreception() {
    this.modalService.dismissAll();
    this.receptionService.edit = false;
    this.fournisseurService.uuid = this.fournisseur.uuid;
    this.modal(ReceptionAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  edit(item) {
    this.receptionService.edit = true;
    this.receptionService.setReception(item);
    this.fournisseurService.uuid = item.commande.tiers.uuid;
    this.modal(ReceptionAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  show(row) {
    this.receptionService.setReception(row)
    this.modal(ReceptionShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  delete(item) {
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
        // this.receptionService.getDelete(item.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.reception.findIndex((x) => {
        //       return x.uuid === item.uuid;
        //     });
        //     if (index !== -1) {
        //       this.reception.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  soumettre(item){
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment envoyer en validation ce bon de réception ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-share"></i> Envoyer',
      confirmButtonColor: '#008000',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.receptionService.soumettre(item).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'Le bon de reception a été envoyé à la validation'
              });
              this.emitter.emit({ action: 'RECEPTION_UPDATED', payload: res.data });
            }
            this.emitter.stopLoading();
          },
          error => {
            Swal.fire({
              icon: 'error',
              title: 'Oops',
              text: 'Une erreur est survenue'
            });
          });
      }
    });
  }

  certificat(item){
    let title = 'Voulez-vous vraiment generer certificat de service fait?';
    Swal.fire({
      title: '',
      text: title,
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Générer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        Swal.fire({
          title: "Attention en cliquant sur le bouton generer le certificat de service fait sera generer par consequent le fournisseur pourra faire entrer une facture",
          text: "Voulez-vous vraiment générer  ? Vous ne pourrez plus modifier après generation.?",
          showCancelButton: true,
          confirmButtonText: '<i class="fas fa-check"></i> Oui',
          cancelButtonText: 'Non',
          confirmButtonColor: '#1bc943',
        }).then((result: any) => {
          if (result.dismiss) {
          } else {
            this.receptionService.certificat(item).subscribe(
              res => {
                if (res.status === 'success') {
                  Swal.fire({
                    icon: 'success',
                    title: 'Succès',
                    text: 'Le certificat de service fait a été généré avec succès'
                  });
                  this.emitter.emit({ action: 'RECEPTION_UPDATED', payload: res.data });
                }
                this.emitter.stopLoading();
              },
              error => {
                Swal.fire({
                  icon: 'error',
                  title: 'Oops',
                  text: 'Une erreur est survenue'
                });
              });
          }
        });
      }
    });
  }

  print(row) {
    this.receptionService.getPrinterShow(this.currentUser.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }
}
