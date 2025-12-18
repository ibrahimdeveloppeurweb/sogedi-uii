import { Component, Input, OnInit } from '@angular/core';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { PaiementAddComponent } from '../paiement-add/paiement-add.component';
import { Paiement } from '@core/models/tresorerie/paiement';
import { PaiementTiersService } from '@core/services/tiers/paiement-tiers.service';
import { PaiementShowComponent } from '../paiement-show/paiement-show.component';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-paiement-list',
  templateUrl: './paiement-list.component.html',
  styleUrls: ['./paiement-list.component.scss']
})
export class PaiementListComponent implements OnInit {

  rotate = false;
  @Input() paiements: Paiement[];
  currentUser: any;
  // dtOptions: any = Globals.dataTable;
  constructor(
    private modalService: NgbModal,
    private paiementService: PaiementTiersService,
    private tokenService: TokenStorageService,
  ) {
    // this.paiements = this.paiementService.getPaiementList();
  }

  ngOnInit() {
    this.currentUser = this.tokenService.getDataToken();
  }

  show(row) {
    this.paiementService.setPaiement(row);
    this.paiementService.edit = true;
    this.paiementService.readonly = true;
    this.modal(PaiementShowComponent, "modal-basic-title", "xl", true, "static", "full-screen")
  }

  print(row) {
    console.clear();
    console.log('paiement', row)
    this.paiementService.getPrinterShow(this.currentUser.uuid, row.uuid);
  }

  modal(component, type, size, center, backdrop, style?){
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(result => {
        })
  }

}
