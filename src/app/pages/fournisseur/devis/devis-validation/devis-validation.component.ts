// import { Component, OnInit, Inject } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Router } from '@angular/router';
// import { Location, DOCUMENT } from '@angular/common';
// import { Ligne } from '@core/models/budget/ligne';
// import { Mission } from '@core/models/rh/mission';
// import { LigneService } from '@core/services/budget/ligne.service';
// import { EmitterService } from '@core/services/emitter/emitter.service';
// import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { DemandeService } from '@core/services/rh/demande.service';
// import { MissionService } from '@core/services/rh/mission.service';
// import { NoteFraisService } from '@core/services/rh/note-frais.service';
// import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
// // import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';
// // import { Globals } from '@core/theme/shared/utils/globals';
// import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Demande } from '@core/models/rh/demande';
// import { DevisTiers } from '@core/models/tiers/devis';
// import { DevisTiersService } from '@core/services/tiers/devis.service';
// import { DevisShowComponent } from '../devis-show/devis-show.component';
// import { BudgetService } from '@core/services/budget/budget.service';
// @Component({
//   selector: 'app-devis-validation',
//   templateUrl: './devis-validation.component.html',
//   styleUrls: ['./devis-validation.component.scss']
// })
// export class DevisValidationComponent implements OnInit {
//   title: string = '';
//   niveau: string = '';
//   devis: DevisTiers;
//   form: FormGroup;
//   ligneSelected: any;
//   projetSelected: any;
//   tresorerieSelected: any;
//   osTypeSelected: any;
//   edit: boolean = false;
//   isLoadingHouse = false;
//   isLoadingRental = false;
//   submit: boolean = false;
//   // required = Globals.required;
//   datasLignes: any[] = []
//   typeTresorerie = [
//     { label: 'Banque', value: 'BANQUE' },
//     { label: 'Caisse', value: 'CAISSE' }
//   ];
//   modePaiement = [
//     { label: 'Chèque ', value: 'CHEQUE' },
//     { label: 'Espèce ', value: 'ESPECE' },
//     { label: 'Virement', value: 'VIREMENT' }
//   ];
//   ligne: Ligne;
//   budget: any;
//   uuid: string = null;
//   budgets: any[] = [];
//   budgetSelected: any;
//   lignes: any[] = [];

//   montant: any = 0;
//   solde: any = 0;
//   depense: any = 0;

//   constructor(
//     public router: Router,
//     public modale: NgbActiveModal,
//     private formBuild: FormBuilder,
//     private modalService: NgbModal,
//     private ligneService: LigneService,
//     private budgetService: BudgetService,
//     private devisService: DevisTiersService,
//     @Inject(DOCUMENT) private document: Document
//   ) {
//     this.edit = this.devisService.edit;
//     this.uuid = this.devisService.uuid;
//     this.niveau = this.devisService.niveau;
//     this.title = (!this.edit) ? 'Validation du dévis tiers' : '' ;
//     this.newForm();
//     this.getBudgets();
//   }

//   ngOnInit(): void {
//     // this.devisService.getSingle(this.uuid).subscribe(res => {
//     //   if (res) {
//     //     this.devis = res.data;
//     //     this.edit = this.devis.budget ? true : false;
//     //     this.f.uuid.setValue(this.devis.uuid)
//     //     this.editForm(this.devis)
//     //   }
//     // })
//   }

//   getBudgets() {
//     // this.budgetService.getList(null, null, null).subscribe(res => {
//     //   if (res) {
//     //     this.budgets = res;
//     //     if(this.edit) this.selectBudget(this.devis.budget.uuid);
//     //     return this.budgets;
//     //   }
//     // })
//   }

//   getLignes(budget) {
//     this.lignes = budget.optionBudgets;
//     if (this.edit) {
//       let lignesUuid: any[] = [];
//       this.lignes.forEach(elt => {
//         lignesUuid.push(elt.uuid);
//       });
//       this.getMontants(lignesUuid);
//     }
//   }

//   selectBudget(uuid) {
//     // if (uuid) {
//     //   this.f.budget.setValue(uuid);
//     //   const budget = this.budgets.find(elt => elt.uuid === uuid);
//     //   console.log(budget)
//     //   this.budgetSelected = budget;
//     //   this.getLignes(budget);
//     // } else {
//     //   this.f.budget.setValue(null);
//     //   this.budgets = []
//     // }
//     // console.log(this.lignes)
//   }

//   newForm() {
//     if(this.niveau === 'DG' || this.niveau === 'DGA'){
//       this.form = this.formBuild.group({
//         uuid: [null],
//         id: [null],
//         status: ['LIGNE'],
//         projet: [null],
//         budget: [null, [Validators.required]],
//         lignesBudgetaires: [null, [Validators.required]],
//         budgetDispo: [0],
//         os: ['OUI'],
//         typeOs: [0],
//         dateOs: [0],
//         specifOs: [0],
//         niveau: [this.niveau]
//       });
//     }else if(this.niveau === 'DAFC'){
//       this.form = this.formBuild.group({
//         uuid: [null],
//         id: [null],
//         status: ['LIGNE'],
//         date: [null],
//         budget: [null, [Validators.required]],
//         lignesBudgetaires: [null, [Validators.required]],
//         projet: [null],
//         budgetDispo: [0],
//         os: ['OUI', [Validators.required]],
//         typeOs: [null],
//         dateOs: [0],
//         specifOs: [0],
//         niveau: [this.niveau]
//       });

//       //
//       this.form.get('os').valueChanges.subscribe(res => {
//         // this.f.typeOs.setValue(null);
//         // this.f.dateOs.setValue(null);
//         // this.f.specifOs.setValue(null);
//         if (res === "OUI") {
//           this.form.get('typeOs').setValidators(Validators.required);
//           this.form.get('dateOs').setValidators(Validators.required);
//           this.form.get('specifOs').setValidators(Validators.required);

//         } else {
//           this.form.get('typeOs').clearValidators();
//           this.form.get('dateOs').clearValidators();
//           this.form.get('specifOs').clearValidators();
//         }
//         this.form.get('typeOs').updateValueAndValidity();
//         this.form.get('dateOs').updateValueAndValidity();
//         this.form.get('specifOs').updateValueAndValidity();
//       });

//     }else{
//       this.form = this.formBuild.group({
//         uuid: [null],
//         id: [null],
//         status: ['LIGNE'],
//         date: [null],
//         budget: [null, [Validators.required]],
//         lignesBudgetaires: [null, [Validators.required]],
//         projet: [null],
//         budgetDispo: [0],
//         os: ['OUI'],
//         typeOs: [0],
//         dateOs: [0],
//         specifOs: [0],
//         niveau: [this.niveau]
//       });
//     }
//   }

//   editForm(devis) {
//     if (this.edit) {
//       // this.f.uuid.setValue(devis.uuid);
//       // this.f.id.setValue(devis.id);

//       // const tab2 = [];
//       // const lignes = devis.lignes
//       // lignes.forEach(elt => {
//       //   tab2.push(elt.uuid)
//       // });
//       // this.f.lignesBudgetaires.setValue(tab2);

//       // this.projetSelected = devis.projet;
//       // //data.date = DateHelperService.getFormatFrenchDateTime(data.date);
//       // //this.form.patchValue(devis);
//       // this.f.uuid.setValue(this.devis.uuid)
//       // this.f.projet.setValue(this.devis.projet ? this.devis.projet.uuid : null)
//     }
//   }

//   show(row?) {
//     this.router.navigate(['/outils/gantt/devis/' + row.uuid + '/BORDEREAU/VALIDATION']);
//   }
//   setLigneUuid(uuid) {
//     // console.clear();
//     // console.log('ligne', uuid);
//     // this.f.lignesBudgetaires.setValue(uuid);
//     // console.log('lignes', this.f.lignesBudgetaires.value)
//     // this.getMontants(uuid);
//   }

//   getMontants(lignes: any[]) {
//     this.montant = 0;
//     this.solde = 0;
//     this.depense = 0;

//     lignes.forEach(item => {
//       const ligne = this.lignes.find(elt => elt.uuid === item);
//       if(ligne){
//         this.montant += ligne.montant
//         this.solde += ligne.solde
//         this.depense += ligne.depense
//       }
//     });
//   }

//   setProjetUuid(uuid) {
//     if (uuid) {
//       // this.f.projet.setValue(uuid);
//     } else {
//       // this.f.projet.setValue(null);
//     }
//   }
//   setTypeUuid(uuid) {
//     if (uuid) {
//       // this.f.typeOs.setValue(uuid)
//     } else {
//       this.osTypeSelected = null
//       // this.f.typeOs.setValue(null)
//     }
//   }
//   onLoadLigne(uuid) {
//     // if(!this.ligne){
//     //   this.ligneService.getSingle(uuid).subscribe((res: any) => {
//     //     if (res) {
//     //       if (res.data) {
//     //         this.ligne = res.data;
//     //         this.f.ligne.setValue(this.ligne.uuid);
//     //         this.f.dotattionBudgetaire.setValue(this.ligne.montant);
//     //         this.f.dotattionBudgetaireA.setValue(this.ligne.solde);
//     //         this.f.engagementsAn.setValue(this.ligne.depense);
//     //         this.f.engagementsAc.setValue(this.devis.montantTTC);
//     //         this.f.engagementsCu.setValue(((this.f.engagementsAn.value) + (this.f.engagementsAc.value)));
//     //         this.f.budgetDispo.setValue(((this.f.dotattionBudgetaire.value) - (this.f.engagementsCu.value)));
//     //       }
//     //     }
//     //   });
//     // }
//   }
//   validation(item) {
//     if(this.form.valid) {
//       if(this.niveau !== "DMC"){
//         this.devisService.validate(this.form.value).subscribe((res: any) => {
//           if (res.status === 'success') {
//             Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
//             this.modale.close(res.data);
//             this.modalService.dismissAll();
//             this.document.location.reload();
//           }
//         });
//       }else{
//         let title = "Voulez-vous vraiment valider ce devis."
//         Swal.fire({
//           title: '',
//           text: title,
//           showCancelButton: true,
//           showCloseButton: true,
//           cancelButtonText: 'Annuler',
//           confirmButtonText: '<i class="fas fa-check"></i> Valider',
//           confirmButtonColor: '#1bc943',
//         }).then((willDelete) => {
//           if (willDelete.dismiss) {
//           } else {
//             Swal.fire({
//               title: "Attention en cliquant sur le bouton valider le bon de commande sera generer automatiquement ?",
//               text: "Attention en cliquant sur le bouton valider le bon de commande sera generer automatiquement ?",
//               showCancelButton: true,
//               confirmButtonText: '<i class="fas fa-check"></i> Oui',
//               cancelButtonText: 'Non',
//               confirmButtonColor: '#1bc943',
//             }).then((result: any) => {
//               if (result.dismiss) {
//               } else {
//                 this.devisService.validate(this.form.value).subscribe((res: any) => {
//                   if (res.status === 'success') {
//                     Swal.fire('', 'La validation a été éffectuée avec succès !', 'success');
//                     this.modale.close(res.data);
//                     this.modalService.dismissAll();
//                     this.document.location.reload();
//                   }
//                 });
//               }
//             });
//           }
//         });
//       }
//     }
//   }
//   onClose(){
//     this.form.reset()
//     this.modale.close('ferme');
//   }
//   modal(component, type, size, center, backdrop, style?) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {
//     }, (reason) => {});
//   }

//   get f() {return this.form.controls;}
// }
