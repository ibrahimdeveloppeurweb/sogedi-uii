// import { Component, Input, OnInit } from '@angular/core';
// import { Categorie } from '@core/models/tiers/categorie';
// import { EmitterService } from '@core/services/extra/emitter.service';
// import { CategorieService } from '@core/services/tiers/categorie.service';
// import { ImportationService } from '@core/services/other/importation.service';
// // import { ImportationComponent } from '@core/theme/shared/components/importation/importation.component';
// // import { Globals } from '@core/theme/shared/utils/globals';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { CategorieAddComponent } from '../categorie-add/categorie-add.component';
// import { CategorieShowComponent } from '../categorie-show/categorie-show.component';

// @Component({
//   selector: 'app-categorie-list',
//   templateUrl: './categorie-list.component.html',
//   styleUrls: ['./categorie-list.component.scss']
// })
// export class CategorieListComponent implements OnInit {

//   @Input() categories: Categorie[];
//   @Input() action: boolean = true;
//   // userSession = Globals.user
//   dtOptions: any = {};
//   filter: any;
//   type = 'CATEGORIE';

//   constructor(
//     private emitter: EmitterService,
//     private modalService: NgbModal,
//     private categorieService: CategorieService,
//     private importationService: ImportationService
//   ) {}

//   ngOnInit() {
//     // this.dtOptions = Globals.dataTable;
//   }

//   addCategorie() {
//     this.modalService.dismissAll();
//     this.categorieService.edit = false;
//     this.modal(CategorieAddComponent, 'modal-basic-title', 'md', true, 'static');
//   }

//   showCategorie(row) {
//     this.categorieService.setCategorie(row)
//     this.modal(CategorieShowComponent, 'modal-basic-title', 'md', true, 'static')
//   }

//   editCategoie(row){
//     this.categorieService.edit = true;
//     this.categorieService.setCategorie(row);
//     this.modal(CategorieAddComponent, 'modal-basic-title', 'md', true, 'static');
//   }

//   delete(item) {
//     Swal.fire({
//       title: '',
//       text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
//       showCancelButton: true,
//       showCloseButton: true,
//       cancelButtonText: 'Annuler',
//       confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
//       confirmButtonColor: '#d33',
//     }).then((willDelete) => {
//       if (willDelete.dismiss) {
//       } else {
//         // this.categorieService.getDelete(item.uuid).subscribe((res: any) => {
//         //   if (res.status === 'success') {
//         //     const index = this.categories.findIndex(x => x.id === item.id);
//         //     if (index !== -1) { this.categories.splice(index, 1); }
//         //     Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
//         //   }
//         // });
//       }
//     });
//   }

//   onPrinter() {
//     // this.categorieService.getPrinter('LISTE',  this.userSession.uuid, this.filter);
//   }

//   onExport() {
//     // this.categorieService.getExport(this.userSession.uuid, this.filter);
//   }

//   onModel(){
//     this.categorieService.getGenerer();
//   }

//   onImportation() {
//     this.modalService.dismissAll();
//     this.importationService.setType(this.type);
//     // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
//   }


//   modal(component, type, size, center, backdrop, style?) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {
//       if(result == 'new') {
//         // this.categorieService.getList().subscribe(res => { return this.categories = res; }, error => {});
//       }
//     }, (reason) => {});
//   }

// }
