// import { ToastrService } from 'ngx-toastr';
// import { environment } from '@env/environment';
// import { Component, OnInit } from '@angular/core';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { FileService } from '@core/services/other/file.service';
// // import { Globals } from '@appRoot/theme/shared/utils/globals';
// import { AuthenticationService } from '@core/services/auth/auth.service';
// import { CommentaireService } from '@core/services/other/commentaire.service';
// import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { VersionDocumentService } from '@core/services/other/version-document.service';
// import { MesValidationsFilterService } from '@core/services/other/mes-validations-filter.service';
// // import { FileViewerComponent } from '@core/theme/shared/components/file-viewer/file-viewer.component';

// @Component({
//   selector: 'app-validation',
//   templateUrl: './validation.component.html',
//   styleUrls: ['./validation.component.scss']
// })
// export class ValidationComponent implements OnInit {
//   // userSession = Globals.user;
//   event = {
//     categorie: null,
//     code: null,
//     count: 10,
//     create: null,
//     dateD: null,
//     dateF: null,
//     etat: null,
//     max: null,
//     min: null,
//     name: null,
//     ordre: "ASC",
//     type: "DOCUMENT",
//     uuid: null
//   }

//   token: any
//   filter: any;
//   default: string = "DOCUMENT";
//   type: string = 'DOCUMENT'
//   widget: any;
//   dtOptions: any = {};
//   documents: any[];
//   publicUrl = environment.publicUrl

//   constructor(
//     private auth: AuthenticationService,
//     private toastr: ToastrService,
//     private filterService: MesValidationsFilterService,
//     private versionDocumentService: VersionDocumentService,
//     private fileService: FileService,
//     private modalService: NgbModal,
//     private commentaireService: CommentaireService,
//     private uploadService: FolderUploadService
//   ) {
//     // this.token = this.auth.getDataToken() ? this.auth.getDataToken() : null;
//   }

//   ngOnInit() {
//     // this.dtOptions = Globals.dataTable;
//     this.loadData()
//   }

//   loadData() {
//     this.filterService.dashboard(this.event, 'mes-validations', this.token.agent).subscribe(
//       res => {
//         this.widget = res ? res.widget : null;
//         this.onFilter(this.event);
//       }, err => { }
//     )
//   }

//   onReload() {
//     this.onFilter(this.event);
//   }

//   onFilter($event) {
//     $event.type = this.default
//     this.filterService.type = this.type;
//     this.filter = null;
//     this.documents = [];
//     this.filterService.search($event, 'mes-validations', this.token.agent).subscribe(
//       res => {
//         this.filter = this.filterService.filter
//         if (this.type === 'DOCUMENT') {
//           this.documents = res.data;
//           return this.documents;
//         }
//       }, err => { }
//     )
//   }

//   onChangeLoad($event) {
//     this.type = $event;
//     if (this.type === 'DOCUMENT') {
//       this.default = 'DOCUMENT';
//       this.event.type = $event;
//       this.onFilter(this.event);
//     }
//     this.default = $event;
//   }

//   // VALIDATION DOCUMENTS

//   downloadVersionDocument(item) {
//     let data = item.file
//     if (data) {
//       window.open(this.publicUrl + '/' + data.fullPath, "_blank");
//     } else {
//       this.toastr.warning('Aucun document téléchargeable disponible.', 'Attention', {
//         progressBar: true,
//         tapToDismiss: true,
//         timeOut: 5000,
//         easeTime: 2000
//       })
//     }
//   }

//   validation(row) {
//     const swalWithBootstrapButtons = Swal.mixin({
//       customClass: {
//         confirmButton: 'btn btn-success ml-1',
//         cancelButton: 'btn btn-warning  ml-1'
//       },
//       buttonsStyling: false
//     })

//     swalWithBootstrapButtons.fire({
//       title: '',
//       text: "Voulez-vous valider ou rejeter ce document ?",
//       showCancelButton: true,
//       showCloseButton: true,
//       cancelButtonText: '<i class="fas fa-window-close"></i> Rejeter',
//       confirmButtonText: '<i class="fas fa-check"></i> Valider',
//       confirmButtonColor: '#1bc943',
//     }).then((result: any) => {
//       if (result.isConfirmed) {
//       } else if (result.dismiss === Swal.DismissReason.cancel) {
//         this.rejeterDocument(row)
//       } else if (result.dismiss == 'backdrop') {

//       } else if (result.value == true) {
//         this.validerDocument(row)
//       }
//     })
//   }

//   validerDocument(row) {
//     console.log(row)
//     Swal.fire({
//       title: 'Commentaire',
//       input: 'textarea',
//       inputAttributes: {
//         autocapitalize: 'off',
//         placeholder: 'Laisser un commentaire'
//       },
//       showCancelButton: true,
//       cancelButtonText: 'Annuler',
//       confirmButtonText: 'Valider <i class="fas fa-check"></i>',
//       confirmButtonColor: 'green',
//       preConfirm: (motif) => {
//       },
//       allowOutsideClick: () => !Swal.isLoading()
//     }).then((result: any) => {
//       const data = { uuid: row.uuid };
//       this.versionDocumentService.validate(data).subscribe((res: any) => {
//         if (res.status === 'success') {
//           if (result.value && result.value.length > 0) {
//             const file = this.uploadService.getDataFileUpload()
//             // const form = { contenu: result.value, document: row.document.uuid, user: this.userSession.uuid }
//             // const data = this.uploadService.onSaveFormData(form, null, file);
//             this.commentaireService.add(data).subscribe((res: any) => {
//               console.log(res)
//               if (res.status === 'success') {
//                 this.uploadService.setDataForFileUpload(null);
//                 const index = this.documents.findIndex(x => x.id === row.id);
//                 if (index !== -1) { this.documents.splice(index, 1); }
//                 Swal.fire('', 'Validation éffectuée avec succès !', 'success');
//               }
//             })
//           } else {
//             const index = this.documents.findIndex(x => x.id === row.id);
//             if (index !== -1) { this.documents.splice(index, 1); }
//             Swal.fire('', 'Validation éffectuée avec succès !', 'success');
//           }
//         }
//       });
//     })
//   }

//   rejeterDocument(row) {
//     Swal.fire({
//       title: 'Motif du rejet',
//       input: 'textarea',
//       inputAttributes: {
//         autocapitalize: 'off',
//         placeholder: 'Veuillez être préciser le motif de votre refus'
//       },
//       showCancelButton: true,
//       cancelButtonText: 'Annuler',
//       confirmButtonText: 'Rejeter <i class="fas fa-window-close"></i>',
//       confirmButtonColor: 'red',
//       preConfirm: (motif) => {
//       },
//       allowOutsideClick: () => !Swal.isLoading()
//     }).then((result: any) => {
//       if (result.value) {
//         const data = {
//           motif: result.value,
//           uuid: row.uuid
//         }
//         this.versionDocumentService.rejete(data).subscribe((res: any) => {
//           if (res.status === 'success') {
//             const index = this.documents.findIndex(x => x.id === row.id);
//             if (index !== -1) { this.documents.splice(index, 1); }
//             Swal.fire('', 'Refus éffectué avec succès !', 'success');
//           }
//         });
//       }
//     })
//   }

//   show(item) {
//     this.fileService.setFile(item.file)
//     // this.modal(FileViewerComponent, 'modal-basic-title', 'lg', true, 'static');
//   }

//   modal(component, type, size, center, backdrop, style?) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {}, (reason) => {});
//   }

// }
