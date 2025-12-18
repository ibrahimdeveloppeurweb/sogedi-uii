import { Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, Input, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { PaiementMission } from '@core/models/tresorerie/paiement-mission';
import { PaiementMissionService } from '@core/services/tresorerie/paiement-mission.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-paiement-mission-show',
  templateUrl: './paiement-mission-show.component.html',
  styleUrls: ['./paiement-mission-show.component.scss']
})
export class PaiementMissionShowComponent implements OnInit {
  paiement: PaiementMission;
  @Input() type: string;
  @Input() etat: string
  currentUser: any;

  constructor(
    public modal: NgbActiveModal,
    public router: Router,
    private paiementService: PaiementMissionService,
    private _location: Location,
    private route: ActivatedRoute,
    private tokenService: TokenStorageService
  ) {
    this.paiement = paiementService.getPaiement();
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
  }
  onClose(){
    this.modal.close('ferme');
  }
  delete(item?, url?, service?) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if(willDelete.dismiss){
        this.paiementService.delete(item.uuid).subscribe((res: any)=>{
          if(res.status === 'success'){
          }
        })
      }
    });
  }
  edit(row){

  }

  printPaiement(row){
    this.paiementService.printer('SHOW', this.currentUser.uuid, row.uuid)
  }

}
