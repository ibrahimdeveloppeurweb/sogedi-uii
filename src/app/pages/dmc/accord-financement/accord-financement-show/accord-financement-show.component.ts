// import { Component, OnInit } from '@angular/core';

// import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { environment } from "@env/environment";
// import { Financement } from '@core/models/dmc/financement';
// // import { Globals } from '@core/utils/globals';
// import { FinancementService } from '@core/services/dmc/financement.service';
// import { AccordFinancementAddComponent } from '../accord-financement-add/accord-financement-add.component';
// import { FolderUploadService } from '@core/services/other/folder-upload.service';

// @Component({
//   selector: 'app-accord-financement-show',
//   templateUrl: './accord-financement-show.component.html',
//   styleUrls: ['./accord-financement-show.component.scss']
// })
// export class AccordFinancementShowComponent implements OnInit {
//   title: string = "";
//   dtOptions: any = {};
//   financement: Financement;
//   // global = {country: Globals.country, device: Globals.device};
//   faker = [
//     {id: 1},{id: 2},
//   ];
//   publicUrl = environment.publicUrl;

//   inFile: any[] = [];
//   files: any[] = [];
//   inFiles: any[] = [];
//   filesContent: any;


//   constructor(
//     public modale: NgbActiveModal,
//     private modalService: NgbModal,
//     private financementService: FinancementService,
//     private uploadService: FolderUploadService,
//   ) {
//     this.financement = this.financementService.getFinancement();
//     this.title = "Détails de l'accord de financement numero " + this.financement.numero;
//     this.filesContent = this.uploadService.onLoadFiles(this.financement.folder)
//     this.files = this.filesContent.files;
//     this.inFiles = this.filesContent.inFiles;
//   }

//   ngOnInit() {
//     // this.dtOptions = Globals.dataTable;
//   }

//   onReturnLibelle(value) {
//     if (value === "GRE_A_GRE") {
//       return 'Gré à gré'
//     } else if (value === "ENTETE_DIRECT") {
//       return 'Entente directe'
//     }
//   }

//   editFinancement(row) {
//     this.financementService.setFinancement(row);
//     this.financementService.edit = true;
//     this.modal(AccordFinancementAddComponent, 'modal-basic-title', 'xl', true, 'static');
//   }
//   printFinancement(financement) {}
//   delete(financement) {}
//   modal(component, type, size, center, backdrop) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {}, (reason) => {});
//   }

// }
