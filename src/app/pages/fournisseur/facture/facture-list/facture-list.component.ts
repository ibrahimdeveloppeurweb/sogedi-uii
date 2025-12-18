import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, Input, OnInit } from '@angular/core';
import { Facture } from '@core/models/tiers/facture';
import { FactureService } from '@core/services/tiers/facture.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { FactureAddComponent } from '../facture-add/facture-add.component';
import { FactureShowComponent } from '../facture-show/facture-show.component';
import { Fournisseur } from '@core/models/tiers/fournisseur';
// import { Globals } from '@core/theme/shared/utils/globals';
import { PaiementTiersService } from '@core/services/tiers/paiement-tiers.service';
import { PaiementAddComponent } from '../../paiement/paiement-add/paiement-add.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-facture-list',
  templateUrl: './facture-list.component.html',
  styleUrls: ['./facture-list.component.scss']
})
export class FactureListComponent implements OnInit {
  @Input() factures: Facture[];

  rotate = false;
  etat: boolean = false
  total: number = 0;
  paye: number = 0;
  restant: number = 0;
  currentUser: any;
  // dtOptions: any = Globals.dataTable;
  fournisseur: Fournisseur
  // userSession = Globals.user;

  constructor(
    private router: Router,
    private modalService: NgbModal,
    private factureService: FactureService,
    private tokenService: TokenStorageService,
    private paiementService: PaiementTiersService,
    private fournisseurService: FournisseurService,
    private route: ActivatedRoute
  ) {

    // this.fournisseurService.getSingle(this.route.snapshot.params.id).subscribe((res: any) => {
    //   this.fournisseur = res.data
    // }, error => {})

  }

  ngOnInit() {
    // this.dtOptions = Globals.dataTable;
    this.currentUser = this.tokenService.getDataToken();
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      // if(result == 'new') {
      //   this.factureService.getList(this.fournisseur.uuid).subscribe(res => { return this.factures = res; }, error => {});
      // }
    }, (reason) => {});
  }

  addFacture() {
    this.modalService.dismissAll();
    this.factureService.edit = false;
    this.fournisseurService.setFournisseur(this.fournisseur)
    this.modal(FactureAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  show(row) {
    this.factureService.setFacture(row)
    this.modal(FactureShowComponent, 'modal-basic-title', 'lg', true, 'static')
    //this.router.navigate(['/outils/gantt/facture/' + row.uuid]);
  }
  edit(row) {
    this.factureService.edit = true;
    this.factureService.setFacture(row);
    this.fournisseurService.uuid = row.tiers.uuid
    this.modal(FactureAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  addPaiement(row) {
    this.paiementService.edit = false;
    this.factureService.setFacture(row);
    this.fournisseurService.uuid = row.tiers.uuid
    this.modal(PaiementAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  print(row) {
    console.clear();
    console.log('facture', row)
    this.factureService.getPrinterShow(this.currentUser.uuid, row.uuid);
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
        // this.factureService.getDelete(row.uuid).subscribe((res: any) => {
        //   if (res.status === 'success') {
        //     const index = this.factures.findIndex((x) => {
        //       return x.uuid === row.uuid;
        //     });
        //     if (index !== -1) {
        //       this.factures.splice(index, 1);
        //     }
        //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
        //   }
        // });
      }
    });
  }

}
