import { ActivatedRoute, Router } from '@angular/router';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { Component, OnInit } from '@angular/core';
import { DevisTiers } from '@core/models/tiers/devis';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DevisAddComponent } from '../devis-add/devis-add.component';
import { DevisShowComponent } from '../devis-show/devis-show.component';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { EmitterService } from '@core/services/extra/emitter.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { environment } from '@env/environment';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
// import { Globals } from '@core/theme/shared/utils/globals';
// import { ETAT } from '@core/theme/shared/utils/functions';

@Component({
  selector: 'app-devis-list',
  templateUrl: './devis-list.component.html',
  styleUrls: ['./devis-list.component.scss']
})
export class DevisListComponent implements OnInit {

  dtOptions: any = {};
  rotate = false;
  devis: any[] = [];
  fournisseur: Fournisseur;
  env = environment.production;
  type: string = 'TOUT'
  typage: string = 'TOUT'
  tiersUuid: any = null;
  currentUser: any;

  PrixEmis = [
    {
      reference: 'AG_212-237478393',
      libelle: 'Libelle prix demande N°1',
      condition: 'Paiement à terme',
      dateLivraison: '05 Avril 2023',
      emis: '01 Avril 2023',
      satuts: 'En Attente',
      cree: '30 Mars 2023 à 19:19/19 Par test Test'
    },
    {
      reference: 'AG_212-237478393',
      libelle: 'Libelle prix demande N°1',
      condition: 'Paiement à terme',
      dateLivraison: '05 Avril 2023',
      emis: '01 Avril 2023',
      satuts: 'En Attente',
      cree: '30 Mars 2023 à 19:19/19 Par test Test'
    },
    {
      reference: 'AG_212-237478393',
      libelle: 'Libelle prix demande N°1',
      condition: 'Paiement à terme',
      dateLivraison: '05 Avril 2023',
      emis: '01 Avril 2023',
      satuts: 'En Attente',
      cree: '30 Mars 2023 à 19:19/19 Par test Test'
    }
  ]

  totalRecus : number = 0
  totalEnCours : number = 0
  totalSelectionner : number = 0
  totalValider : number = 0

  // userSession = Globals.user;

  // etat = ETAT

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private devisService: DevisTiersService,
    private tokenService: TokenStorageService,
    private fournisseurService: FournisseurService,
  ) {
    this.tiersUuid = (this.fournisseurService.uuid && this.fournisseurService.uuid !== undefined)?this.fournisseurService.uuid:null;
    this.devisService.index(this.tiersUuid, null).subscribe((res: any) => {
      this.devis = res;
      this.widget(this.devis);
      return this.devis
    }, error => {});
  }

  ngOnInit() {
    this.getDevis();
    this.currentUser = this.tokenService.getDataToken();
  }

  // getDevis() {
  //   this.emitter.loading();
  //   this.devisService.index(this.tiersUuid, null).subscribe(
  //     (res: any) => {
  //       this.devis = res;
  //       this.widget(this.devis);
  //       this.emitter.stopLoading();
  //     },
  //     error => {
  //       this.emitter.stopLoading();
  //     }
  //   );
  // }

  getDevis() {
    this.emitter.loading();
    this.devis = [];
    this.devisService.index(this.tiersUuid, null).subscribe(res => {
      if (res) {
        this.devis = res;
      }
    });
  }

  listing(type: string){
    this.typage = type
    this.type = type
    // this.devisService.getList(this.tiersUuid).subscribe((res: any) => {
    //   if(res){
    //     this.devis = res;
    //     this.widget(this.devis);
    //   }
    // }, error => {});
  }

  widget(data: any[]){
    this.totalRecus = 0;
    this.totalEnCours = 0;
    this.totalSelectionner = 0;
    this.totalValider = 0;
    data.forEach(elt => {
      if(elt.status === 'SOUMIS') this.totalRecus += 1;
      if(elt.etat === 'EN COURS') this.totalEnCours += 1;
      if(elt.etat === 'SELECTIONNER') this.totalSelectionner += 1;
      if(elt.etat === 'VALIDE') this.totalValider += 1;
    });
  }

  addDevis() {
    this.modalService.dismissAll();
    this.devisService.edit = false;
    this.fournisseurService.setFournisseur(this.fournisseur);
    this.modal(DevisAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  edit(item) {
    this.devisService.edit = true;
    this.devisService.setDevis(item);
    this.fournisseurService.setFournisseur(this.fournisseur);
    this.modal(DevisAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  show(row) {
    this.devisService.setDevis(row)
    this.modal(DevisShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  validateDevis(row){
    // Swal.fire({
    //   title: '',
    //   text: 'Voulez-vous vraiment valider ce devis ?',
    //   icon: '',
    //   showCancelButton: true,
    //   showCloseButton: true,
    //   cancelButtonText: 'Annuler',
    //   confirmButtonText: 'Valider <i class="fas fa-check"></i>',
    //   confirmButtonColor: 'green',
    //   timer: 2500
    // }).then((willDelete) => {
    //   if (willDelete.dismiss) {
    //   } else {
    //   }
    // });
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
        this.devisService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.devis.findIndex((x) => {
              return x.uuid === item.uuid;
            });
            if (index !== -1) {
              this.devis.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  soumettre(item){
    this.devisService.soumettre(item).subscribe(
      res => {
        if (res.status === 'success') {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Le devis a été envoyé à la validation'
          });
          this.emitter.emit({ action: 'DEVIS_UPDATED', payload: res.data });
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

  approuver(item){
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment selectionner ce devis? Les autres devis liés à la demande de cotation seront automatiquement rejetés.',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Approuver',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.devisService.approbation(item).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'Le devis a été selectionné avec succès'
              });
              this.emitter.emit({ action: 'DEVIS_UPDATED', payload: res.data });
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

  bordereau(item){
    this.router.navigate(['/outils/gantt/devis/' + item.uuid + '/BORDEREAU/LIST/' + null]);
  }

  async remise(item){
    const { value: remise } = await Swal.fire({
      title: "Appliquer une remise globale au devis",
      input: 'text',
      inputAttributes: {
        autocapitalize: 'off',
        placeholder: 'Veuillez indiquer la remise en %'
      },
    });
    if (remise) {
      let montantHT = item.montantHT;
      let remisePrc = remise as number;
      let montantRemise = montantHT * remisePrc / 100;
      Swal.fire({
        title: '',
        text: `Vous allez faire une remise de : ${remise}% soit ${montantRemise} ${item.devise}. Voulez-vous confirmer?`,
        showCancelButton: true,
        showCloseButton: true,
        cancelButtonText: 'Annuler',
        confirmButtonText: '<i class="fas fa-check"></i> Soumettre',
        confirmButtonColor: '#1bc943',
      }).then((willDelete) => {
        if (willDelete.dismiss) {
        } else {
          this.devisService.remise(item).subscribe(
            res => {
              if (res.status === 'success') {
                Swal.fire({
                  icon: 'success',
                  title: 'Succès',
                  text: 'La remise globale a été appliquée avec succès'
                });
                this.emitter.emit({ action: 'DEVIS_UPDATED', payload: res.data });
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

  print(row) {
    this.devisService.getPrinterShow(this.currentUser.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.devisService.getList(this.fournisseur.uuid).subscribe(res => { return this.devis = res; }, error => {});
      }
    }, (reason) => {});
  }

}
