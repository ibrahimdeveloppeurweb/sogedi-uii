//  import { Component, OnInit } from "@angular/core";
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Decompte } from "@appRoot/model/projet/decompte";
// import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap";
// import { Paiement } from "@appRoot/model/tresorerie/paiement";
// import { Globals } from "@appRoot/theme/shared/utils/globals";
// import { EmitterService } from "@appRoot/service/emitter.service";
// import { DecompteService } from "@appRoot/service/projet/decompte.service";
// import { FolderUploadService } from "@appRoot/service/folder-upload.service";
// import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
// import { PaiementService } from "@appRoot/service/tresorerie/paiement.service";
// import { DateHelperService } from "@appRoot/theme/shared/utils/date-helper.service";

// @Component({
//   selector: "app-paiement-add",
//   templateUrl: "./paiement-add.component.html",
//   styleUrls: ["./paiement-add.component.scss"]
// })
// export class PaiementAddComponent implements OnInit {

//   form: FormGroup;
//   title: string = '';
//   sourceTitle: string = "";
//   referenceTitle: string = "";
//   paiementFactureForm: FormGroup
//   selectedType?: any;
//   paiement: Paiement
//   decompte: Decompte
//   edit: boolean = false;
//   submit: boolean = false;
//   required = Globals.required;
//   selectedDecompte?: any
//   files: any[] = [];
//   inFiles: any[] = [];
//   filesContent: any;
//   totalMontant: number
//   resul: string
//   isNew: boolean = false
//   visible: boolean = true

//   projet: any;
//   numeroProjet = "";
//   montantMarche: number

//   modeRow = [
//     {label: 'CHÈQUE', value: 'CHEQUE'},
//     {label: 'ESPÈCE', value: 'ESPECE'},
//     {label: 'MOBILE', value: 'MOBILE'},
//     {label: 'VIREMENT', value: 'VIREMENT'},
//   ]

//   constructor(
//     public modal: NgbActiveModal,
//     private formBuild: FormBuilder,
//     private emitter: EmitterService,
//     private paiementService: PaiementService,
//     private decompteService: DecompteService,
//     private uploadService: FolderUploadService,
//   ){
//     this.edit = this.paiementService.edit;
//     this.paiement = this.paiementService.getPaiement();
//     this.title = (!this.edit) ? "Ajouter un nouveau paiement" : "Modifier le paiement " + this.paiement.numero;
//     this.newForm();
//   }

//   ngOnInit(): void {
//     this.onCalcul()
//     this.editForm()
//   }

//   newForm() {
//     this.form = this.formBuild.group({
//       id: [null],
//       uuid: [null],
//       decompte: [null],
//       numero: [null],
//       dateP: [null],
//       echeance: [null],
//       acompte: [null],
//       rembourser: [null],
//       montantHt: [null],
//       montantTva: [null],
//       options: this.formBuild.array(this.itemPaiement()),
//       fonctionnement: ['SOGEDI', [Validators.required]]
//     })
//   }
//   editForm() {
//     if (this.edit) {
//       const data = {...this.paiementService.getPaiement()};
//       this.form.patchValue(data);
//       data.decompte = data.decompte ? data.decompte : null;
//       if(data.options.length > 0 ) {
//         this.options.controls = [];
//         data.options.forEach((item) => {
//           var date = DateHelperService.getFormatFrenchDate(item.date);
//           this.options.push(
//             this.formBuild.group({
//               id: [item.id],
//               uuid: [item.uuid],
//               tresorerie: [item.tresorerie.uuid],
//               numero: [item.numero],
//               montant: [item.montant],
//               mode: [item.mode],
//               date: [date],
//               contact: [item.source],
//               reference: [item.reference],
//             })
//           )
//         })
//       }
//       this.f.decompte.setValue(data.decompte)
//     }
//   }
//   setTresorerieUuid(uuid, item){
//     if(uuid){
//       item.get('tresorerie').setValue(uuid)
//     }else {
//       item.get('tresorerie').setValue(null)
//     }
//   }
//   setDecompteUuid(uuid) {
//     if(uuid){
//       this.f.decompte.setValue(uuid)
//       this.onLoadDecompte(uuid)
//     }else {
//       this.isNew = false
//       this.f.decompte.setValue(null)
//     }
//   }
//   onLoadDecompte(uuid) {
//     this.decompteService.getSingle(uuid).subscribe((res: any) => {
//       if(res) {
//         this.decompte = res;
//         this.projet = this.decompte.attachementProjet.dq.lot.projet;
//         if(this.projet) {
//           this.numeroProjet = this.projet ? this.projet.numero : 'NON DEFINI';
//           this.montantMarche = this.projet ? this.projet.budget : 'NON DEFINI';
//         }
//         if(res.facture && res.facture !== null && res.facture !== "null") {
//           this.f.numero.setValue(res.facture.numero)
//           this.f.acompte.setValue(res.facture.acompte)
//           this.f.montantHt.setValue(res.facture.montantHt)
//           this.f.rembourser.setValue(res.facture.rembourser)
//           this.f.montantTva.setValue(res.facture.montantTva)
//           this.f.dateP.setValue(res.dateP)
//           this.f.echeance.setValue(res.echeance)
//           this.isNew = true
//         }
//       }
//     })
//   }
//   itemPaiement(){
//     const arr: any[] = [];
//     if (!this.edit) {
//       arr.push(
//         this.formBuild.group({
//           uuid: [null],
//           montant: [null],
//           mode: ["ESPECE"],
//           date: [null],
//           source: [null],
//           numero: [null],
//           reference: [null],
//           tresorerie: [null],
//         })
//       )
//     }
//     return arr
//   }
//   addPaiement() {
//     return this.options.push(
//       this.formBuild.group({
//         uuid: [null],
//         date: [null, [Validators.required]],
//         source: [null, [Validators.required]],
//         numero: [null, [Validators.required]],
//         montant: [null, [Validators.required]],
//         mode: ['ESPECE', [Validators.required]],
//         reference: [null, [Validators.required]],
//         tresorerie: [null, [Validators.required]]
//       }),
//     )
//   }
//   deletePaiement(i) {
//     this.options.removeAt(i)
//   }
//   onChangeLibelle(value, item) {
//     if(value === 'CHEQUE'){
//       this.sourceTitle = "Banque"
//       this.referenceTitle = "N° cheque"
//     }
//     if(value === 'MOBILE'){
//       this.sourceTitle = "Opérateur"
//       this.referenceTitle = "N° de transaction"
//     }
//     if(value === 'MOBILE'){
//       this.sourceTitle = "Opérateur"
//       this.referenceTitle = "N° de transaction"
//     }
//     if(value === 'VIREMENT'){
//       this.referenceTitle = "N° virement"
//       this.sourceTitle = "Banque"
//     }
//     item.get('source').setValue(null)
//     item.get('reference').setValue(null)
//     item.get('source').clearValidators();
//     item.get('reference').clearValidators();
//   }
//   onCalcul(){
//     let total = 0;
//     this.options.controls.forEach(elem => {
//       total += elem.value.montant
//     })
//     this.totalMontant = total;
//     if(this.totalMontant && this.f.montantProjet){
//       if(this.totalMontant >= this.f.montantProjet.value){
//         this.visible = false;
//         if(this.totalMontant > this.f.montantProjet.value){
//           this.onVerification()
//         }
//       }else {
//         this.visible = true
//       }
//     }
//   }

//   onVerification() {
//     Swal.fire({
//       title: '',
//       text: 'Le montant total de paiement ne doit pas être supérieur au montant du projet?',
//       icon: 'warning',
//       showCancelButton: true,
//       showCloseButton: true,
//       cancelButtonText: 'Annuler <i class="feather icon-x-circle"></i>',
//     }).then((willDelete) => {
//       if (!willDelete.dismiss) {
//       }
//     });
//   }
//   onConfirme() {
//     Swal.fire({
//       title: '',
//       text: 'Voulez-vous vraiment valider l\'enregistrement ?',
//       type: 'warning',
//       showCancelButton: true,
//       showCloseButton: true,
//       cancelButtonText: 'Annuler',
//       confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
//       confirmButtonColor: '#1bc943',
//     }).then((willDelete) => {
//       if (!willDelete.dismiss) {
//         this.onSubmit();
//       }
//     });
//   }
//   onSubmit() {
//     this.submit = true;
//     if (this.form.valid) {
//       const form = this.form.value;
//       const files = this.uploadService.getDataFolderUpload()
//       const file = this.uploadService.getDataFileUpload()
//       const data = this.uploadService.onSaveFormData(form, files, file);
//       this.paiementService.add(data).subscribe(
//         res => {
//           if (res.status === 'success') {
//             this.uploadService.setDataForFolderUpload(null);
//             this.uploadService.setDataForFileUpload(null);
//             this.modal.close('new');
//             this.modal.dismiss();
//             if (this.form.value.uuid) {
//               this.emitter.emit({action: 'PAIEMENT_UPDATED', payload: res.data});
//             } else {
//               this.emitter.emit({action: 'PAIEMENT_ADD', payload: res.data});
//             }
//           }
//           this.emitter.stopLoading();
//         },
//         error => { });
//     } else {
//       return;
//     }
//   }
//   onClose() {
//     this.form.reset()
//     this.modal.close('ferme');
//   }
//   get f() {return this.form.controls;}
//   get r() {return this.paiementFactureForm.controls;}
//   get options() { return this.form.get('options') as FormArray; }
// }
