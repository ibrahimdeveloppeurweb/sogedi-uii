// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { Paiement } from '@appRoot/model/tresorerie/paiement';
// import { Globals } from '@appRoot/theme/shared/utils/globals';
// import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { PaiementService } from '@appRoot/service/tresorerie/paiement.service';
// import { PaiementAddComponent } from '../paiement-add/paiement-add.component';

// @Component({
//   selector: 'app-paiement-show',
//   templateUrl: './paiement-show.component.html',
//   styleUrls: ['./paiement-show.component.scss']
// })
// export class PaiementShowComponent implements OnInit {
//   paiement: Paiement;
//   title: string = "";
//   userSession = Globals.user;

//   constructor(
//     public router: Router,
//     public modale: NgbActiveModal,
//     private modalService: NgbModal,
//     private paiementService: PaiementService,
//   ) {
//     this.paiement = this.paiementService.getPaiement();
//     this.title = "Détails du paiement " + this.paiement.code;
//   }

//   ngOnInit() {
//   }
//   edit(row) {
//     this.paiementService.edit = true;
//     this.paiementService.setPaiement(row);
//     this.modal(PaiementAddComponent, 'modal-basic-title', 'xl', true, 'static');
//   }
//   print(row) {
//     this.paiementService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
//   }
//   modal(component, type, size, center, backdrop, style?) {
//     this.modalService.open(component, {
//       windowClass: style,
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {}, (reason) => {});
//   }

// }
