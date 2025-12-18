import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Commande } from '@core/models/tiers/commande';
import { Component, Input, OnInit } from '@angular/core';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { CommandeService } from '@core/services/tiers/commande.service';
import { CommandAddComponent } from '../command-add/command-add.component';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { CommandShowComponent } from '../command-show/command-show.component';
// import { Globals } from '@core/theme/shared/utils/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-command-list',
  templateUrl: './command-list.component.html',
  styleUrls: ['./command-list.component.scss']
})
export class CommandListComponent implements OnInit {

  rotate = false;
  @Input() commandes: Commande[] = []; //
  // commandes: any[] = []; //
  @Input() fournisseur: Fournisseur;
  isLoading: boolean =false;
  tiersUuid: any = null;
  currentUser: any;
  // dtOptions: any = Globals.dataTable;

  constructor(
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private commandeService: CommandeService,
    private tokenService: TokenStorageService,
    private fournisseurService: FournisseurService
  ) {
    // this.commandes = this.commandeService.getCommandeList();

    if (this.route.snapshot.params['id']) {
      this.fournisseurService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
        this.fournisseur = res
      }, error => {})
  
      this.commandeService.index(this.route.snapshot.params['id']).subscribe((res: any) => {
        this.commandes = res
      });
    }
    // this.tiersUuid = (this.fournisseurService.uuid && this.fournisseurService.uuid !== undefined)?this.fournisseurService.uuid:null;
    // this.commandeService.index(this.tiersUuid).subscribe((res: any) => {
    //   this.commandes = res;
    //   return this.commandes
    // }, error => {});
  }

  ngOnInit() {
    this.getCommande();
    console.log('this.commandes', this.commandes);
    this.currentUser = this.tokenService.getDataToken();
  }

  getCommande() {
    this.emitter.loading();
    this.commandes = [];
      this.commandeService.index(null).subscribe((res) => {
        if(res) {
          this.commandes = res;
        } 
      });
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.commandeService.getList(this.fournisseur.uuid).subscribe(res => {
        //   this.commandes = res;
        // }, error => {});
      }
    }, (reason) => {});
  }
  addCommand() {
    // this.modalService.dismissAll();
    // this.commandeService.edit = false;
    // this.fournisseurService.setFournisseur(this.fournisseur);
    // this.modal(CommandAddComponent, 'modal-basic-title', 'xl', true, 'static')
    this.modalService.dismissAll();
    this.commandeService.edit = false
    this.modal(CommandAddComponent, "modal-basic-title", "xl", true, "static", "full-screen")
  }
  ShowCommand(row) {
    this.commandeService.setCommand(row)
    this.modal(CommandShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  editCommand(row) {
    this.commandeService.edit = true;
    this.commandeService.setCommand(row);
    this.fournisseurService.setFournisseur(this.fournisseur);
    this.modal(CommandAddComponent, 'modal-basic-title', 'xl', true, 'static')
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
        // this.commandeService.getDelete(row.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.commandes.findIndex((x) => {
        //       return x.uuid === row.uuid;
        //     });
        //     if (index !== -1) {
        //       this.commandes.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

  print(row) {
    this.commandeService.getPrinterShow(this.currentUser.uuid, row.uuid);
  }

  emettre(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment envoyer le bon de commande chez le tiers?', // Rajouter le lien ESPACE
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.commandeService.transmission(item.uuid).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'Le bon de commande a été transmis au tiers'
              });
              this.emitter.emit({ action: 'COMMANDE_UPDATED', payload: res.data });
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
}
