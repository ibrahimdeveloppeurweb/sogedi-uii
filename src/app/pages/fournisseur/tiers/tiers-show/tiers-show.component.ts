// import { DecompteService } from '@core/services/projet/decompte.service';
// import { ConstatService } from '@core/services/projet/constat.service';
// import { OsService } from '@core/services/dmc/os.service';
// import { FournisseurService } from '@core/services/tiers/fournisseur.service';
// import { Component, OnInit } from '@angular/core';
// import { Location } from '@angular/common';
// import { ActivatedRoute, Router } from '@angular/router';
// import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { ToastrService } from 'ngx-toastr';
// import { AvenantService } from '@core/services/dmc/avenant.service';
// import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { ProjetService } from '@core/services/projet/projet.service';
// // import { ETAT_PROJET, NATURE_TRAVAUX, TYPE_PROJET } from '@core/theme/shared/utils/functions';
// // import { Globals } from '@core/theme/shared/utils/globals';
// import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
// import { OsShowComponent } from '@pages/dmc/marche/contrat/os/os-show/os-show.component';
// import { environment } from '@env/environment';
// import { OldConstatShowComponent } from '@pages/projet/execution/old-constat/old-constat-show/old-constat-show.component';
// import { OldAttachementShowComponent } from '@pages/projet/execution/old-attachement/old-attachement-show/old-attachement-show.component';
// import { AttachementProjetService } from '@core/services/projet/attachement-projet.service';
// import { DecompteShowComponent } from '@pages/projet/execution/decompte/decompte-show/decompte-show.component';
// import { OldDecompteShowComponent } from '@pages/projet/execution/old-decompte/old-decompte-show/old-decompte-show.component';
// import { OldDecompte } from '@core/models/projet/decompte';
// // import { NON_DEFINI } from '@core/theme/constants/common';
// import { OldPaiementShowComponent } from '@pages/projet/execution/old-paiement/old-paiement-show/old-paiement-show.component';
// import { PaiementService } from '@core/services/tresorerie/paiement.service';
// import { PaiementShowComponent } from '@pages/tresorerie/paiement/paiement-show/paiement-show.component';

// @Component({
//   selector: 'app-tiers-show',
//   templateUrl: './tiers-show.component.html',
//   styleUrls: ['./tiers-show.component.scss']
// })
// export class TiersShowComponent implements OnInit {
//   dtOptions: any = {}
//   publicUrl: string = environment.publicUrl

//   tabType: string = 'DOSSIER'

//   fichiers: any[] = []
//   files: any[] = [];
//   inFiles: any[] = [];
//   filesContent: any;

//   tiers: any
//   projets: any[] = []
//   offres: any[] = []
//   contrats: any[] = []
//   os: any[] = []
//   constats: any[] = []
//   oldConstats: any[] = []
//   attachements: any[] = []
//   oldAttachements: any[] = []
//   decomptes: any[] = []
//   oldDecomptes: any[] = []
//   paiements: any[] = []
//   oldPaiements: any[] = []

//   evaluations: any[] = []
//   courriers: any[] = []

//   // PROJET
//   // TYPE_PROJET = TYPE_PROJET;
//   // NATURE_TRAVAUX = NATURE_TRAVAUX;
//   // ETAT_PROJET = ETAT_PROJET;

//   // ATTACHEMENT
//   // nonDefini = NON_DEFINI;

//   constructor(
//     private _location: Location,
//     private route: ActivatedRoute,
//     private modalService: NgbModal,
//     public modale: NgbActiveModal,
//     private toastr: ToastrService,
//     private uploadService: FolderUploadService,
//     private tiersService: FournisseurService,
//     private router: Router,
//     private projetService: ProjetService,
//     private contratMarcheService: ContratMarcheService,
//     private osService: OsService,
//     private constatService: ConstatService,
//     private attachementService: AttachementProjetService,
//     private decompteService: DecompteService,
//     private paiementService: PaiementService
//     ) {
//       this.tiers = this.tiersService.getFournisseur()
//       // this.tiersService.getSingle(this.tiers ? this.tiers.uuid : this.route.snapshot.params['id']).subscribe((res) => {
//       //   if (res) {
//       //     this.tiers = res

//       //     if (this.tiers) {
//       //       this.tiers.contrats.forEach((contrat) => {
//       //         this.contrats.push(contrat)
//       //       })

//       //       this.tiers.contratMarches.forEach((contrat) => {
//       //         this.contrats.push(contrat)
//       //       })
//       //     }

//       //     if (this.tiers.folder) {
//       //       this.fichiers = this.tiers.folder.files
//       //       this.filesContent = this.uploadService.onLoadFiles(this.tiers.folder)
//       //       this.files = this.filesContent.files;
//       //       this.inFiles = this.filesContent.inFiles;
//       //     }
//       //   }
//       // })
//   }

//   ngOnInit(): void {
//     // this.dtOptions = Globals.dataTable;
//   }

//   onChangeTab(value) {
//     this.tabType = value
//     if (value === 'DOSSIER') {

//     } else if (value === 'PROJET') {
//       if (this.contrats && this.contrats.length > 0) {
//         this.projets = []
//         this.contrats.forEach((contrat) => {
//           contrat.lots.forEach((lot) => {
//             if (lot.projet) {
//               this.projets.push(lot.projet)
//             }
//           })
//         })

//         if (this.projets && this.projets.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun projet.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun projet.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'DAO') {
//       if (this.tiers.paiementOffres && this.tiers.paiementOffres.length > 0) {
//         this.offres = this.tiers.paiementOffres
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun dossier d\'appel d\'offre.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'CONTRAT') {
//       if (this.contrats && this.contrats.length > 0) {

//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun marché (contrat).', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//       if (this.contrats && this.contrats.length === 0) {
//         this.toastr.warning('Ce tiers n\'a aucun contrat.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'OS') {
//       if (this.contrats && this.contrats.length > 0) {
//         this.os = []
//         this.contrats.forEach((contrat) => {
//           if (contrat.ordreServices) {
//             contrat.ordreServices.forEach((os) => {
//               this.os.push(os)
//             })
//           }
//         })
//         if (this.os && this.os.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun OS.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun OS.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'CONSTAT') {
//       if (this.contrats && this.contrats.length > 0) {
//         this.constats = []
//         this.oldConstats = []
//         this.contrats.forEach((contrat) => {
//           contrat.lots.forEach((lot) => {
//             if (lot.projet) {
//               if (lot.projet.nouveau === 'NON') {
//                 lot.projet.oldConstats.forEach((constat) => {
//                   this.oldConstats.push(constat)
//                 })
//               } else {
//                 lot.constats.forEach((constat) => {
//                   this.constats.push(constat)
//                 })
//               }
//             } else {
//               lot.constats.forEach((constat) => {
//                 this.constats.push(constat)
//               })
//             }
//           })
//         })

//         if (this.constats && this.constats.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun constat.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }

//         if (this.oldConstats && this.oldConstats.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun constat simplifié.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun constat.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'ATTACHEMENT') {
//       if (this.contrats && this.contrats.length > 0) {
//         this.attachements = []
//         this.oldAttachements = []
//         this.contrats.forEach((contrat) => {
//           contrat.lots.forEach((lot) => {
//             if (lot.projet) {
//               if (lot.projet.nouveau === 'NON') {
//                 lot.projet.oldAttachements.forEach((attachement) => {
//                   this.oldAttachements.push(attachement)
//                 })
//               } else {
//                 if (lot.dq && lot.dq.length > 0) {
//                   lot.dq.forEach((dq) => {
//                     dq.attachements.forEach((attachement) => {
//                       this.attachements.push(attachement)
//                     })
//                   })
//                 }
//               }
//             } else {
//               if (lot.dq && lot.dq.length > 0) {
//                 lot.dq.forEach((dq) => {
//                   dq.attachements.forEach((attachement) => {
//                     this.attachements.push(attachement)
//                   })
//                 })
//               }
//             }
//           })
//         })

//         if (this.attachements && this.attachements.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun attachement.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }

//         if (this.oldAttachements && this.oldAttachements.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun attachement simplifié.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun attachement.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'DECOMPTE') {
//       if (this.contrats && this.contrats.length > 0) {
//         this.decomptes = []
//         this.oldDecomptes = []
//         this.contrats.forEach((contrat) => {
//           contrat.lots.forEach((lot) => {
//             if (lot.projet) {
//               if (lot.projet.nouveau === 'NON') {
//                 lot.projet.oldDecomptes.forEach((oldDecompte) => {
//                   this.oldDecomptes.push(oldDecompte)
//                 })
//               } else {
//                 if (lot.dq && lot.dq.length > 0) {
//                   lot.dq.forEach((dq) => {
//                     dq.attachements.forEach((attachement) => {
//                       if (attachement.decompte) {
//                         this.decomptes.push(attachement.decompte)
//                       }
//                     })
//                   })
//                 }
//               }
//             } else {
//               if (lot.dq && lot.dq.length > 0) {
//                 lot.dq.forEach((dq) => {
//                   dq.attachements.forEach((attachement) => {
//                     if (attachement.decompte) {
//                       this.decomptes.push(attachement.decompte)
//                     }
//                   })
//                 })
//               }
//             }
//           })
//         })
//         if (this.decomptes && this.decomptes.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun décompte.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }

//         if (this.oldDecomptes && this.oldDecomptes.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun décompte simplifié.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun décompte.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'PAIEMENT') {
//       if (this.contrats && this.contrats.length > 0) {
//         this.paiements = []
//         this.oldPaiements = []
//         this.contrats.forEach((contrat) => {
//           contrat.lots.forEach((lot) => {
//             if (lot.projet) {
//               if (lot.projet.nouveau === 'NON') {
//                 lot.projet.oldDecomptes.forEach((oldDecompte) => {
//                   if (oldDecompte.paiements && oldDecompte.paiements.length > 0) {
//                     oldDecompte.paiements.forEach((paiement) => {
//                       this.oldPaiements.push(paiement)
//                     })
//                   }
//                 })
//               } else {
//                 lot.dq.forEach((dq) => {
//                   dq.attachements.forEach((attachement) => {
//                     if (attachement.decompte) {
//                       if (attachement.decompte.facture) {
//                         if (attachement.decompte.facture.paiement) {
//                           this.paiements.push(attachement.decompte.facture.paiement)
//                         }
//                       }
//                     }
//                   })
//                 })
//               }
//             } else {
//               lot.dq.forEach((dq) => {
//                 dq.attachements.forEach((attachement) => {
//                   if (attachement.decompte) {
//                     if (attachement.decompte.facture) {
//                       if (attachement.decompte.facture.paiement) {
//                         this.paiements.push(attachement.decompte.facture.paiement)
//                       }
//                     }
//                   }
//                 })
//               })
//             }
//           })
//         })

//         if (this.paiements && this.paiements.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun paiement.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }

//         if (this.oldPaiements && this.oldPaiements.length === 0) {
//           this.toastr.warning('Ce tiers n\'a aucun paiement simplifié.', 'Attention', {
//             progressBar: true,
//             tapToDismiss: true,
//             timeOut: 5000,
//             easeTime: 2000
//           })
//         }
//       } else {
//         this.toastr.warning('Ce tiers n\'a aucun paiement.', 'Attention', {
//           progressBar: true,
//           tapToDismiss: true,
//           timeOut: 5000,
//           easeTime: 2000
//         })
//       }
//     } else if (value === 'EVALUATION') {

//     } else if (value === 'COURRIER') {

//     }
//   }

//   // PROJET

//   showProjet(row) {
//     this.projetService.setProjet(row);
//     this.router.navigate(['/admin/projet/lot-execution/show/' + row.uuid]);
//   }

//   // CONTRAT

//   onReturnLibelle(value) {
//     if (value === "BUREAU_ETUDE") {
//       return 'Bureau d\'étude'
//     } else if (value === "MISSION_CONTROLE") {
//       return 'Mission de contrôle'
//     } else if (value === "ENTREPRISE_TRAVAUX") {
//       return 'Entreprise de travaux'
//     } else if (value ===  "FOURNISSEUR_PRESTATAIRE") {
//       return 'Fournisseur / prestataire'
//     } else {
//       return 'Tiers'
//     }
//   }

//   showContrat(row) {
//     this.contratMarcheService.setContrat(row)
//     this.router.navigate(['/admin/dmc/marche/contrat/show/' + row.uuid]);
//   }

//   // OS

//   showOs(item) {
//     this.osService.setOs(item)
//     this.modal(OsShowComponent, 'modal-basic-title', 'xl', true, 'static')
//   }

//   modal(component, type, size, center, backdrop, style?) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {}, (reason) => {});
//   }

//   // DAO

//   onSubStringLongName(str): any {
//     if (str !== null) {
//       if (str.length > 28) {
//         return str.substring(0, 28) + ' ...';
//       } else {
//         return str;
//       }
//     } else {
//       return '';
//     }
//   }

//   downloadDAO(item) {
//     let data = item.daoFile
//     if (data) {
//       window.open(this.publicUrl + '/' + data.fullPath, "_blank")
//     } else {
//       this.toastr.warning('Aucun fichier téléchargeable disponible.', 'Attention', {
//         progressBar: true,
//         tapToDismiss: true,
//         timeOut: 5000,
//         easeTime: 2000
//       })
//     }
//   }

//   // CONSTAT

//   showConstat(row) {
//     this.constatService.setConstat(row);
//     this.router.navigate(['/admin/projet/constat/show/' + row.uuid]);
//   }

//   showOldConstat(row) {
//     this.projetService.setProjet(row.projet);
//     this.constatService.setOldConstat(row);
//     this.modalService.dismissAll();
//     this.modal(OldConstatShowComponent, 'modal-basic-title', 'xl', true, 'static');
//   }

//   // ATTACHEMENT

//   showAttachement(row) {
//     this.attachementService.setAttachement(row);
//     this.router.navigate(['/admin/projet/attachement/show/' + row.uuid]);
//   }

//   showOldAttachement(row) {
//     this.projetService.setProjet(row.projet);
//     this.attachementService.setOldAttachement(row);
//     this.modalService.dismissAll();
//     this.modal(OldAttachementShowComponent, 'modal-basic-title', 'xl', true, 'static');
//   }

//   // DECOMPTE

//   showDecompte(row) {
//     this.decompteService.setDecompte(row);
//     this.modalService.dismissAll();
//     this.modal(DecompteShowComponent, 'modal-basic-title', 'lg', true, 'static');
//   }

//   showOldDecompte(row) {
//     this.projetService.setProjet(row.projet);
//     this.decompteService.setOldDecompte(row);
//     this.modalService.dismissAll();
//     this.modal(OldDecompteShowComponent, 'modal-basic-title', 'xl', true, 'static');
//   }

//   public getTotal(arr: OldDecompte[], key: string) {
//     const numberArr = arr.map((item) => item[key]);
//     return numberArr.reduce((prev, cur) => {
//       return prev + cur; 
//     }, 0);
//   }


//   // PAIEMENT

//   showPaiement(row) {
//     this.paiementService.setPaiement(row)
//     this.modal(PaiementShowComponent, 'modal-basic-title', 'xl', true, 'static')
//   }

//   showOldPaiement(row) {
//     this.projetService.setProjet(row.projet);
//     this.paiementService.setOldPaiement(row);
//     this.modalService.dismissAll();
//     this.modal(OldPaiementShowComponent, 'modal-basic-title', 'xl', true, 'static');
//   }

//   // HELPERS

//   downloadFile(file) {
//     if (file) {
//       window.open(this.publicUrl + '/' + file.fullPath, "_blank");
//     } else {
//       this.toastr.warning('Aucun fichier téléchargeable disponible.', 'Attention', {
//         progressBar: true,
//         tapToDismiss: true,
//         timeOut: 5000,
//         easeTime: 2000
//       })
//     }
//   }

//   downloadFiles(item) {
//     let files = item.folder ? item.folder.files : null
//     if (files) {
//       files.forEach((file) => {
//         window.open(this.publicUrl + '/' + file.fullPath, "_blank");
//       })
//     } else {
//       this.toastr.warning('Aucun fichier téléchargeable disponible.', 'Attention', {
//         progressBar: true,
//         tapToDismiss: true,
//         timeOut: 5000,
//         easeTime: 2000
//       })
//     }
//   }

//   back(){
//     this._location.back();
//   }
// }
