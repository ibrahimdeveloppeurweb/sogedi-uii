import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Component, Input, OnInit } from '@angular/core';
import { BordereauPrix } from '@core/models/tiers/bordereau-prix';
import { BordereauPrixService } from '@core/services/tiers/bordereau-prix.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { BordereauPrixAddComponent } from '../bordereau-prix-add/bordereau-prix-add.component';
import { BordereauPrixAddComponent } from '@pages/fournisseur/bordereau-prix/bordereau-prix-add/bordereau-prix-add.component';
import { BordereauPrixShowComponent } from '../bordereau-prix-show/bordereau-prix-show.component';
import { ActivatedRoute } from '@angular/router';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-bordereau-prix-list',
  templateUrl: './bordereau-prix-list.component.html',
  styleUrls: ['./bordereau-prix-list.component.scss']
})
export class BordereauPrixListComponent implements OnInit {

  @Input() fournisseur: Fournisseur;
  // @Input() bordereau: any[];
  @Input() bordereau: BordereauPrix[];
  bordereauP: any[];
  rotate = false;
  tiersUuid: any;
  isLoading: boolean =false;
  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,  
    private bordereauPrixService: BordereauPrixService,
    private fournisseurService: FournisseurService,
    private route: ActivatedRoute
  ) {
    this.tiersUuid = (this.fournisseurService.uuid && this.fournisseurService.uuid !== undefined)?this.fournisseurService.uuid:null;
  }

  ngOnInit() {
    this.getBordereauPrixs();
    this.emitter.event.subscribe((data) => {
      switch (data.action) {
        case 'BORDEREAU_UPDATED':
        case 'BORDEREAU_ADD':
            this.getBordereauPrixs();         
          break;
        default:
          break;
      }
    });
  }

  getBordereauPrixs(){
    this.bordereau = [];
      this.isLoading = true;
      this.bordereauPrixService.index(this.tiersUuid).subscribe((res) => {
        if(res) {
          this.bordereau = res;
          this.isLoading = false;
        } 
      }, error => { });
  }

  addPrix() {
    this.modalService.dismissAll();
    this.bordereauPrixService.edit = false;
    this.fournisseurService.setFournisseur(this.fournisseur);
    this.modal(BordereauPrixAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }

  ShowPrix(row) {
    this.bordereauPrixService.setBordereauPrix(row)
    this.modal(BordereauPrixShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  editPrix(row) {
    this.bordereauPrixService.edit = true;
    this.bordereauPrixService.setBordereauPrix(row);
    this.fournisseurService.setFournisseur(this.fournisseur);
    this.modal(BordereauPrixAddComponent, 'modal-basic-title', 'xl', true, 'static')
  }


  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.bordereauPrixService.getList(this.fournisseur.uuid).subscribe(res => {
        //   return this.bordereauPrix = res;
        // }, error => {
        // });
      }
    }, (reason) => {});
  }

  delete(bordereauP:BordereauPrix) {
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
        this.bordereauPrixService.delete(bordereauP.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.bordereauP.findIndex(x => x.id === bordereauP.id)
            if (index !== -1) {
              this.bordereauP.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }
}
