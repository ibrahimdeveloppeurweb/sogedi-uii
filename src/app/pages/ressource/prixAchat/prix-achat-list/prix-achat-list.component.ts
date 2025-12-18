import { Component, Input } from '@angular/core';
import Swal from 'sweetalert2';
import { PrixAchatShowComponent } from '../prix-achat-show/prix-achat-show.component';
import { PrixAchatAddComponent } from '../prix-achat-add/prix-achat-add.component';
import { DescriptionComponent } from '@pages/ressource/description/description.component';
import { PrixAchatService } from '@core/services/ressource/prix-achat.service';
import { FilterService } from '@core/services/other/filter.service';
import { ActivatedRoute } from '@angular/router';
import { EmitterService } from '@core/services/extra/emitter.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PrixAchat } from '@core/models/ressource/prix-achat';

@Component({
  selector: 'app-prix-achat-list',
  templateUrl: './prix-achat-list.component.html',
  styleUrl: './prix-achat-list.component.scss'
})
export class PrixAchatListComponent {
  @Input() prixAchats: PrixAchat[];
  @Input() prixPondere: number
  @Input() meilleureMontant: number
  taille: number;
  rotate: false
  dtOptions: any = {};
  filter : any

  constructor(
    private modalService: NgbModal,
    private prixAchatService: PrixAchatService,
    private emitter: EmitterService,
    private ressourceService: RessourceService,
    private filterService: FilterService,
    private route: ActivatedRoute,
    private prixService: PrixAchatService
  ) {
  }

  ngOnInit() {
    this.getPrix()
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PRIXACHAT_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'PRIXACHAT_UPDATED') {
        this.update(data.payload);
      }
    });
  }

  appendToList(row): void {
    this.prixAchats.unshift(row);
  }
  update(row): void {
    const index = this.prixAchats.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.prixAchats[index] = row;
    }
  }
  getPrix(){
    this.prixService.index(this.ressourceService.uuid, null).subscribe((res: any) => {
      this.prixAchats = res.data;
      let quantite = 0
      let montant = 0
      let data: any[] = []
      this.prixAchats.forEach((item: any) => {
        data.push(item.montantttc)
        montant += Number(item.montantht)
        quantite += Number(item.qteMin)
      })
      this.meilleureMontant = data.length > 0 ? data.reduce((a, b) => Math.min(a, b)) : 0;
      this.prixPondere = data.length > 0 ? montant / quantite : 0
    });
  }
  AffichePrix(type){
    this.ressourceService.description = type
    this.modal(DescriptionComponent, 'modal-basic-title', 'md', true, 'static', 'full-screen')
  }
  addPrixAchat() {
    this.modalService.dismissAll();
    this.prixAchatService.edit = false;
    this.modal(PrixAchatAddComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  editPrixAchat(row) {
    this.prixAchatService.setPrixAchat(row);
    this.prixAchatService.edit = true;
    this.modal(PrixAchatAddComponent, 'modal-basic-title', 'lg', true, 'static')
  }
  showPrixAchat(row) {
    this.prixAchatService.setPrixAchat(row)
    this.modal(PrixAchatShowComponent, 'modal-basic-title', 'xl', true, 'static')
  }
  // onPrinter(){
  //   this.prixAchatService.getPrinter('LISTE',  this.userSession.uuid, this.filter, this.ressourceService.uuid);
  // }
  // printShowAchat(row){
  //   this.prixAchatService.getPrinter('SHOW',  this.userSession.uuid, row.uuid, this.ressourceService.uuid);
  // }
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
        this.prixAchatService.delete(row.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            const index = this.prixAchats.findIndex((x) => {
              return x.uuid === row.uuid;
            });
            if (index !== -1) {
              this.prixAchats.splice(index, 1);
            }
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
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
    }, (reason) => {});
  }


}
