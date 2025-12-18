// import { Primature } from '@core/models/tiers/primature';
// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// // import { Globals } from '@core/theme/shared/utils/globals';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { FilterService } from '@core/services/other/filter.service';
// import { Fournisseur } from '@core/models/tiers/fournisseur';
// import { FournisseurService } from '@core/services/tiers/fournisseur.service';
// import { FournisseurAddComponent } from '../fournisseur-add/fournisseur-add.component';

// import { DemandeAddComponent } from '../../demande/demande-add/demande-add.component';
// import { DemandePrix } from '@core/models/tiers/demande-prix';
// import { Bailleur } from '@core/models/tiers/bailleur';
// import { BailleurService } from '@core/services/tiers/bailleur.service';
// import { BailleurAddComponent } from '@pages/fournisseur/bailleur/bailleur-add/bailleur-add.component';
// // import { ImportationComponent } from '@shared/components/importation/importation.component';
// import { PagdsAddComponent } from '../../pagds/pagds-add/pagds-add.component';
// import { PrimatureAddComponent } from '../../primature/primature-add/primature-add.component';
// import { PagdsService } from '@core/services/tiers/pagds.service';
// import { PrimatureService } from '@core/services/tiers/primature.service';
// import { AuditeurAddComponent } from '../../auditeur/auditeur-add/auditeur-add.component';
// import { AuditeurService } from '@core/services/tiers/auditeur.service';
// import { environment } from '@env/environment';
// import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';

// @Component({
//   selector: 'app-fournisseur-mod',
//   templateUrl: './fournisseur-mod.component.html',
//   styleUrls: ['./fournisseur-mod.component.scss']
// })
// export class FournisseurModComponent implements OnInit {
//   filter: any;
//   etatTitle: string = "Statut";
//   nameTitle= "Raison social / Nom & prénom(s)"
//   fournisseurs: Fournisseur[] = [];
//   bailleurs: Bailleur[] = [];
//   primatures: Primature[] = [];
//   demandes: DemandePrix[] = []
//   pagds: any[] = []
//   categorieTitle: string = "Type de tiers";
//   type: string = "EXECUTION";
//   libelleTitle: string = "Crée par";
//   libelleEtat: boolean = false;
//   // dtOptions: any = Globals.dataTable;
//   // userSession = Globals.user;
//   env = environment.production;
//   typeRowMOD = [
//     //{ label: 'TIERS MOD', value: 'MOD' },
//     { label: 'ENTREPRISE DE TRAVAUX', value: 'EXECUTION' },
//     { label: 'MISSION DE CONTRÔLE', value: 'CONTROLE' },
//     { label: 'BAILLEUR', value: 'BAILLEUR' },
//     //{ label: 'AUDITEUR', value: 'AUDITEUR' },
//     { label: 'PRIMATURE', value: 'PRIMATURE' },
//     { label: 'PAGDS', value: 'PAGDS' }
//   ];
//   etatRow = [
//     {label: 'INACTIF', value: 'INACTIF'},
//     {label: 'ACTIF', value: 'ACTIF'},
//   ];
//   categorieRow = [
//     { label: 'PARTICULIER', value: 'PARTICULIER' },
//     { label: 'ENTREPRISE', value: 'ENTREPRISE' },
//   ];

//   constructor(
//     public router: Router,
//     private modalService: NgbModal,
//     private filterService: FilterService,
//     private demandeService: DemandeCotationService,
//     //private demandePrixService: DemandeService,
//     private bailleurService: BailleurService,
//     private pagdsService: PagdsService,
//     private primatureService: PrimatureService,
//     private auditeurService: AuditeurService,
//     private fournisseurService: FournisseurService
//   ) {
//     // this.fournisseurService.getList(null,null,null,null, this.type).subscribe(res => { this.fournisseurs = res }, error => {});
//   }

//   ngOnInit() {
//   }

//   onFilter($event) {
//     this.filterService.type = this.type;
//     this.filter = null
//     this.fournisseurs = []
//     this.demandes = []
//     this.primatures = []
//     this.filterService.search($event, 'tiers', null).subscribe(
//       res => {
//         this.filter = this.filterService.filter
//         if(this.type === 'MOD'){
//           this.fournisseurs = res.data;
//           return this.fournisseurs;
//         }
//         else if(this.type === 'BAILLEUR'){
//           this.bailleurs = res.data;
//           return this.bailleurs;
//         }else if(this.type === 'PRIMATURE'){
//           this.primatures = res.data;
//           return this.primatures;
//         } else if(this.type === 'QUOTATION'){
//           this.demandes = res.data;
//           return this.demandes;
//         }
//     }, err => { })
//   }
//   onChangeLoad($event) {
//     this.type = $event
//     // if($event === 'MOD'){
//     //   this.fournisseurs = [];
//     //   this.nameTitle = "Raison social / Nom & prénom(s)";
//     //   this.etatTitle = "Statut";
//     //   this.libelleEtat = false;
//     //   this.categorieRow = [
//     //     { label: 'PARTICULIER', value: 'PARTICULIER' },
//     //     { label: 'ENTREPRISE', value: 'ENTREPRISE' },
//     //   ];
//     //   this.fournisseurService.getList(null, 'MOD').subscribe(res => { return this.fournisseurs = res; }, error => {});
//     // }
//     // else if($event === 'EXECUTION' || $event === 'CONTROLE'){
//     //   this.fournisseurs = [];
//     //   this.nameTitle = "Raison social / Nom & prénom(s)";
//     //   this.libelleTitle = "Responsable";
//     //   this.libelleEtat = true;
//     //   this.categorieRow = [];
//     //   this.fournisseurService.getList(null, null, null, null, $event).subscribe(res => { return this.fournisseurs = res; }, error => {});
//     // }
//     //  else if($event === 'BAILLEUR'){
//     //   this.bailleurs = [];
//     //   this.nameTitle = "Raison social / Nom & prénom(s)";
//     //   this.libelleTitle = "Responsable";
//     //   this.libelleEtat = true;
//     //   this.categorieRow = [];
//     //   this.bailleurService.getList().subscribe(res => { return this.bailleurs = res; }, error => {});
//     // }  else if($event === 'PRIMATURE'){
//     //   this.bailleurs = [];
//     //   this.nameTitle = "Raison social / Nom & prénom(s)";
//     //   this.libelleTitle = "Responsable";
//     //   this.libelleEtat = true;
//     //   this.categorieRow = [];
//     //   this.primatureService.getList().subscribe(res => { return this.primatures = res; }, error => {});
//     // } else if($event === 'QUOTATION'){
//     //   this.demandes = [];
//     //   this.nameTitle = "Raison social / Nom & prénom(s)";
//     //   this.libelleEtat = false;
//     //   this.categorieTitle;
//     //   this.categorieRow = [];
//     //   this.demandeService.getList(null).subscribe(res => { return this.demandes = res; }, error => {});
//     // }else if($event === 'PAGDS'){
//     //   this.demandes = [];
//     //   this.nameTitle = "Raison social / Nom & prénom(s)";
//     //   this.libelleEtat = false;
//     //   this.categorieTitle;
//     //   this.categorieRow = [];
//     //   this.pagdsService.getList().subscribe(res => { return this.pagds = res; }, error => {});
//     // }
//   }
//   addDemandePrix() {
//     this.modalService.dismissAll();
//     this.demandeService.edit = false;
//     this.modal(DemandeAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   addFournisseur() {
//     this.modalService.dismissAll();
//     this.fournisseurService.edit = false;
//     this.modal(FournisseurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   addPagds() {
//     this.modalService.dismissAll();
//     this.pagdsService.edit = false;
//     this.modal(PagdsAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   addPrimature() {
//     this.modalService.dismissAll();
//     this.primatureService.edit = false;
//     this.modal(PrimatureAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   addBailleur() {
//     this.modalService.dismissAll();
//     this.bailleurService.edit = false;
//     this.modal(BailleurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   addAuditeur() {
//     this.modalService.dismissAll();
//     this.auditeurService.edit = false;
//     this.modal(AuditeurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   showFournisseur(row) {
//     this.fournisseurService.setFournisseur(row);
//     if (row.tiersType === 'FONCTIONNEMENT') {
//       this.router.navigate(['/admin/fournisseur/show/FONCTIONNEMENT/' + row.uuid]);
//     } else {
//       this.router.navigate(['/admin/fournisseur/show/MOD/' + row.uuid]);
//     }
//   }
//   editFournisseur(row) {
//     this.fournisseurService.edit = true;
//     this.fournisseurService.setFournisseur(row);
//     this.modal(FournisseurAddComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
//   }
//   onPrinter() {
//     // if (this.type === 'TIERS') {
//     //   this.fournisseurService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'QUOTATION') {
//     //   this.demandeService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'BAILLEUR') {
//     //   this.bailleurService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // }
//   }
//   onExport() {
//     // if (this.type === 'PROGRAMME') {
//     //   this.fournisseurService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'QUOTATION') {
//     //   this.demandeService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'BAILLEUR') {
//     //   this.bailleurService.getExport(this.userSession.uuid, this.filter);
//     // }
//   }
//   onModel() {
//     if (this.type === 'TIERS') {
//       // this.programmeService.getGenerer();
//     } else if (this.type === 'QUOTATION') {
//       // this.pndService.getGenerer();
//     }
//   }
//   onImport() {
//     // this.modalService.dismissAll();
//     // const modalRef = this.modalService.open(ImportationComponent);
//     // modalRef.componentInstance.type = this.type;
//   }
//   delete(row) {
//     // Swal.fire({
//     //   title: '',
//     //   text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
//     //   showCancelButton: true,
//     //   showCloseButton: true,
//     //   cancelButtonText: 'Annuler',
//     //   confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
//     //   confirmButtonColor: '#d33',
//     // }).then((willDelete) => {
//     //   if (willDelete.dismiss) {
//     //   } else {
//     //     this.fournisseurService.getDelete(row.uuid).subscribe((res: any) => {
//     //       if (res.status === 'success') {
//     //         const index = this.fournisseurs.findIndex((x) => {
//     //           return x.uuid === row.uuid;
//     //         });
//     //         if (index !== -1) {
//     //           this.fournisseurs.splice(index, 1);
//     //         }
//     //         Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
//     //       }
//     //     });
//     //   }
//     // });
//   }
//   modal(component, type, size, center, backdrop, style?) {
//     // this.modalService.open(component, {
//     //   ariaLabelledBy: type,
//     //   size: size,
//     //   centered: center,
//     //   backdrop: backdrop
//     // }).result.then((result: any) => {
//     //   if(result == 'new') {
//     //     this.fournisseurService.getList(null, 'MOD').subscribe(res => { return this.fournisseurs = res; }, error => {});
//     //   } else if(result === 'bailleur') {
//     //     this.bailleurService.getList().subscribe(res => { return this.bailleurs = res; }, error => {});
//     //   }
//     // }, (reason) => {});
//   }
// }
