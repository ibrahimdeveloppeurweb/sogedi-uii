// import { Router } from '@angular/router';
// import { Pnd } from '@core/models/projet/pnd';
// import { environment } from '@env/environment';
// // import { Globals } from '@core/utils/globals';
// import { Component, OnInit } from '@angular/core';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// // import { ThemeOptions } from '@core/theme-options';
// import { NgxPermissionsService } from 'ngx-permissions';
// import { Programme } from '@core/models/projet/programme';
// import { PndService } from '@core/services/projet/pnd.service';
// import { GroupeProjet } from '@core/models/projet/groupe-projet';
// import { FilterService } from '@core/services/other/filter.service';
// import { ProjetService } from '@core/services/projet/projet.service';
// import { ProgrammeService } from '@core/services/projet/programme.service';
// import { PndAddComponent } from '@pages/projet/pnd/pnd-add/pnd-add.component';
// import { GroupeProjetService } from '@core/services/projet/groupe-projet.service';
// // import { FormField } from '@core/theme/shared/components/search/search.component';
// // import { ImportationComponent } from '@shared/components/importation/importation.component';
// import { ProgrammeAddComponent } from '@pages/projet/execution/programme/programme-add/programme-add.component';
// import { GroupeProjetAddComponent } from '@pages/projet/execution/groupe/groupe-projet-add/groupe-projet-add.component';

// @Component({
//   selector: 'app-projet',
//   templateUrl: './projet.component.html',
//   styleUrls: ['./projet.component.scss']
// })
// export class ProjetComponent implements OnInit {
//   filter: any;
//   nbrGP?: number = 0;
//   nbrP?: number = 0;
//   nbrPA?: number = 0;
//   nbrPT?: number = 0;
//   nbrPE?: number = 0;
//   nbrPS?: number = 0;
//   montantP?: number = 0;
//   montantPA?: number = 0;
//   montantPT?: number = 0;
//   montantPE?: number = 0;
//   montantPS?: number = 0;
//   totalMB = 0;
//   groupe: GroupeProjet;
//   etatRow = [];
//   pnds: Pnd[] = [];
//   categorieRow = [];
//   groupes: GroupeProjet[] = [];
//   projets: GroupeProjet[] = [];
//   programmes: Programme[] = [];
//   // userSession = Globals.user;
//   env = environment.production;
//   // dtOptions: any = Globals.dataTable;
//   etatTitle: string = "";com
//   categorieTitle: string = "";
//   nameTitle: string = "Libellé";
//   userTitle: string = "Crée par";
//   type: string = 'GROUPE-PROJET';

//   titleHeading: string = 'Groupes de projet d\'exécution'
//   titleDescription: string = 'Liste des groupes de projet d\'exécution'
//   filterData: any;
//   searchProgrammes = [];
//   regions = [];
//   departements = [];
//   unites = [];
//   dtz = [];
//   bailleurs = [];

//   typeRow = [
//     { label: 'GROUPE PROJET', value: 'GROUPE-PROJET' },
//     { label: 'PROJET', value: 'PROJET' },
//   ];

//   countRow = [
//     { key: "0", value: "Tout" },
//     { key: "1", value: "1" },
//     { key: "5", value: "5" },
//     { key: "10", value: "10" },
//     { key: "25", value: "25" },
//     { key: "50", value: "50" },
//     { key: "100", value: "100" },
//     { key: "200", value: "200" }
//   ];

//   // inputs: FormField<string>[] = [
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'code',
//   //     type: 'text',
//   //     label: 'N° du groupe de projet',
//   //     groups: ['PROGRAMME', 'PND', 'GROUPE-PROJET'],
//   //     top: true
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'libelle',
//   //     type: 'text',
//   //     label: 'Libellé',
//   //     groups: ['GROUPE-PROJET', 'PND'],
//   //     top: true
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'name',
//   //     type: 'text',
//   //     label: 'Nom du programme',
//   //     groups: ['PROGRAMME'],
//   //     top: true
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: 'etat',
//   //     label: 'Etat',
//   //     options: [
//   //       { key: "ATTENTE", value: "ATTENTE" },
//   //       { key: "EN COURS", value: "EN COURS" },
//   //       { key: "TERMINE", value: "ACHEVÉ" },
//   //       { key: "SUSPENDU", value: "SUSPENDU" },
//   //     ],
//   //     groups: ['PROGRAMME', 'PND'],
//   //     top: false,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'text',
//   //     type: 'text',
//   //     label: 'Nom du projet',
//   //     groups: ['PROJET'],
//   //     column: 3,
//   //     top: true
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'numero',
//   //     type: 'text',
//   //     label: 'Numéro du projet',
//   //     groups: ['PROJET'],
//   //     column: 3,
//   //     top: true
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "region",
//   //     label: "Region",
//   //     top: true,
//   //     multiple: true,
//   //     options: this.regions,
//   //     groups: ["PROJET"],
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "departement",
//   //     label: "Département",
//   //     top: true,
//   //     multiple: true,
//   //     options: this.departements,
//   //     groups: ["PROJET"],
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "dtz",
//   //     label: "Direction territoriale",
//   //     top: false,
//   //     multiple: true,
//   //     options: this.dtz,
//   //     groups: ["PROJET"],
//   //     column: 6
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "unite",
//   //     label: "Unité de cordination",
//   //     top: false,
//   //     options: this.unites,
//   //     groups: ["PROJET"],
//   //     column: 6
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "programme",
//   //     label: "Programme",
//   //     top: false,
//   //     options: this.searchProgrammes,
//   //     groups: ["PROJET"],
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "bailleur",
//   //     label: "Bailleur",
//   //     top: false,
//   //     options: this.bailleurs,
//   //     groups: ["PROJET"],
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'dateCreation',
//   //     type: 'date',
//   //     label: 'Date de création',
//   //     groups: ['ALL'],
//   //     top: false,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'dateD',
//   //     type: 'date',
//   //     label: 'Date de début',
//   //     groups: ['ALL'],
//   //     top: false,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'dateF',
//   //     type: 'date',
//   //     label: 'Date de fin',
//   //     groups: ['ALL'],
//   //     top: false,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "textbox",
//   //     key: 'user',
//   //     type: 'text',
//   //     label: 'Créé par',
//   //     groups: ['PROGRAMME', 'PND', 'GROUPE-PROJET'],
//   //     top: false,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: 'count',
//   //     label: 'Nombre',
//   //     options: this.countRow,
//   //     groups: ['ALL'],
//   //     top: false,
//   //     column: 3
//   //   }),
//   // ];

//   widget: any[] = []
//   user: any

//   constructor(
//     public router: Router,
//     // public globals: ThemeOptions,
//     private modalService: NgbModal,
//     private pndService: PndService,
//     private projetService: ProjetService,
//     private filterService: FilterService,
//     private programmeService: ProgrammeService,
//     private groupeProjetService: GroupeProjetService,
//     private permissionsService: NgxPermissionsService
//   ) {
//     this.user = JSON.parse(localStorage.getItem('sgd_token')) ? JSON.parse(localStorage.getItem('sgd_token')) : null;
//     const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
//     this.permissionsService.loadPermissions(permission);

//     this.groupeProjetService.getListAgent(this.user.agent).subscribe((res: any) => {
//       this.groupes = res;
//     }, error => { });

//     this.groupeProjetService.getCountAgent(this.user.agent).subscribe((res: any) => {
//       this.widget = res.data.widget;
//     }, error => { });
//     this.getFilterData();
//   }

//   ngOnInit() {
//   }

//   onFilter($event) {
//     this.filterService.type = this.type;
//     this.filter = null;
//     this.groupes = [];
//     this.projets = [];
//     this.filterService.search($event, 'gestion/projet', this.user.agent).subscribe(
//       res => {
//         this.filter = this.filterService.filter
//         if (this.type === 'GROUPE-PROJET') {
//           this.groupes = res;
//           return this.groupes;
//         } else if (this.type === 'PROJET') {
//           this.projets = res.data;
//           return this.projets;
//         }
//       }, err => { })
//   }
//   getFilterData() {
//     this.projetService.getFilterData().subscribe(data => {
//       this.filterData = data;
//       for (const key in this.filterData.programmes) {
//         this.searchProgrammes.push({
//           key: this.filterData.programmes[key].id,
//           value: this.filterData.programmes[key].libelle
//         });
//       }
//       for (const key in this.filterData.regions) {
//         this.regions.push({
//           key: this.filterData.regions[key].id,
//           value: this.filterData.regions[key].libelle
//         });
//       }
//       for (const key in this.filterData.dtz) {
//         this.dtz.push({
//           key: this.filterData.dtz[key].id,
//           value: this.filterData.dtz[key].libelle
//         });
//       }
//       for (const key in this.filterData.departements) {
//         this.departements.push({
//           key: this.filterData.departements[key].id,
//           value: this.filterData.departements[key].libelle
//         });
//       }
//       for (const key in this.filterData.unites) {
//         this.unites.push({
//           key: this.filterData.unites[key].id,
//           value: this.filterData.unites[key].libelle
//         });
//       }
//       for (const key in this.filterData.bailleurs) {
//         this.bailleurs.push({
//           key: this.filterData.bailleurs[key].id,
//           value: this.filterData.bailleurs[key].nom
//         });
//       }
//     });
//   }
//   onChangeLoad($event) {
//     this.type = $event
//     if ($event === 'GROUPE-PROJET') {
//       this.nameTitle = 'Nom du projet';
//       this.categorieTitle = "Maitre d'oeuvre";
//       this.titleHeading = 'GROUPE-PROJET'
//       this.titleDescription = 'LISTE DES GROUPES DE PROJET'
//       this.categorieRow = [
//         { label: 'MINISTERE DE L\'EQUIPEMENT ET DE L\'ENTRETIEN ROUTIER', value: 'MEER' },
//         { label: 'SOGEDI', value: 'SOGEDI' }
//       ];
//       this.etatTitle = 'Etat du projet';
//       this.etatRow = [
//         { label: 'ATTENTE', value: 'ATTENTE' },
//         { label: 'EN COURS', value: 'EN COURS' },
//         { label: 'ACHEVÉ', value: 'TERMINE' },
//         { label: 'SUSPENDU', value: 'SUSPENDU' }
//       ];
//       this.groupeProjetService.getListAgent(this.user.agent).subscribe((res: any) => {
//         this.groupes = res;
//         return this.groupes
//       }, error => { });
//     } else if ($event === 'PROJET') {
//       this.nameTitle = 'Nom du projet';
//       this.titleHeading = 'PROJET';
//       this.titleDescription = 'LISTE DES PROJETS';
//       this.categorieRow = [];
//       this.etatTitle = 'Etat';
//       this.etatRow = [
//         {label: 'ATTENTE', value: 'ATTENTE'},
//         {label: 'EN COURS', value: 'EN COURS'},
//         {label: 'TERMINÉ', value: 'TERMINE'},
//         {label: 'ACHEVÉ', value: 'ACHEVE'},
//         {label: 'SUSPENDU', value: 'SUSPENDU'}
//       ];
//       this.projetService.getListAgent(this.user.agent).subscribe((res:any) => {
//         this.projets = res;
//         return this.projets
//       }, error => { });
//     }
//   }
//   onPrinter() {
//     // if (this.type === 'PROGRAMME') {
//     //   this.programmeService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'PND') {
//     //   this.pndService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'GROUPE-PROJET') {
//     //   this.groupeProjetService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // } else if (this.type === 'PROJET') {
//     //   this.projetService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     // }
//   }
//   onExport() {
//     // if (this.type === 'PROGRAMME') {
//     //   this.programmeService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'PND') {
//     //   this.pndService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'GROUPE-PROJET') {
//     //   this.groupeProjetService.getExport(this.userSession.uuid, this.filter);
//     // } else if (this.type === 'PROJET') {
//     //   this.projetService.getExport(this.userSession.uuid, this.filter);
//     // }
//   }
//   onModel() {
//     if (this.type === 'PROGRAMME') {
//       this.programmeService.getGenerer();
//     } else if (this.type === 'PND') {
//       this.pndService.getGenerer();
//     }
//   }
//   onImport() {
//     this.modalService.dismissAll();
//     // const modalRef = this.modalService.open(ImportationComponent);
//     // modalRef.componentInstance.type = this.type;
//   }
//   onReload($event) {
//     this.type = $event;
//     // if (this.type === 'PROGRAMME') {
//     //   this.programmeService.getList().subscribe(res => { this.programmes = res });
//     // } else if (this.type === 'PND') {
//     //   this.pndService.getList().subscribe(res => { this.pnds = res });
//     // } else if (this.type === 'GROUPE-PROJET') {
//     //   this.groupeProjetService.getList().subscribe(res => { this.groupes = res });
//     // } else if (this.type === 'PROJET') {
//     //   this.projetService.getList(null).subscribe(res => { this.projets = res });
//   //   }
//   // }
//   // addPnd() {
//   //   this.modalService.dismissAll();
//   //   this.pndService.edit = false;
//   //   this.modal(PndAddComponent, 'modal-basic-title', 'lg', true, 'static');
//   // }
//   // addProjet() {
//   //   this.modalService.dismissAll();
//   //   this.groupeProjetService.edit = false;
//   //   this.modal(GroupeProjetAddComponent, 'modal-basic-title', 'xl', true, 'static');
//   // }
//   // addProgramme() {
//   //   this.modalService.dismissAll();
//   //   this.programmeService.edit = false;
//   //   this.modal(ProgrammeAddComponent, 'modal-basic-title', 'md', true, 'static');
//   // }
//   // show(row) {
//   //   this.groupeProjetService.setGroupe(row);
//   //   this.router.navigate(['/admin/projet/execution/show/' + row.uuid + '_' + this.user.agent]);
//   // }
//   // edit(row) {
//   //   this.groupeProjetService.edit = true;
//   //   this.groupeProjetService.setGroupe(row);
//   //   this.modal(GroupeProjetAddComponent, 'modal-basic-title', 'xl', true, 'static');
//   // }
//   // print(groupe) {
//   //   this.groupeProjetService.getPrinter('SHOW', this.userSession.uuid, groupe.uuid);
//   // }
//   // delete(groupe) {
//   //   Swal.fire({
//   //     title: '',
//   //     text: 'Voulez-vous vraiment supprimer cet enregistrement ?',
//   //     showCancelButton: true,
//   //     showCloseButton: true,
//   //     cancelButtonText: 'Annuler',
//   //     confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
//   //     confirmButtonColor: '#d33',
//   //   }).then((willDelete) => {
//   //     if (willDelete.dismiss) {
//   //     } else {
//   //       this.groupeProjetService.getDelete(groupe.uuid).subscribe((res: any) => {
//   //         if (res.status === 'success') {
//   //           const index = this.groupes.findIndex((x) => {
//   //             return x.uuid === groupe.uuid;
//   //           });
//   //           if (index !== -1) {
//   //             this.groupes.splice(index, 1);
//   //           }
//   //           Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
//   //         }
//   //       });
//   //     }
//   //   });
//   // }
//   // modal(component, type, size, center, backdrop) {
//   //   this.modalService.open(component, {
//   //     ariaLabelledBy: type,
//   //     size: size,
//   //     centered: center,
//   //     backdrop: backdrop
//   //   }).result.then((result: any) => {
//   //     if (result === 'new' || result === 'GROUPE-PROJET') {
//   //       this.groupeProjetService.getList().subscribe(res => { return this.groupes = res; }, error => { });
//   //     } else if (result === 'programme' || result === 'PROGRAMME') {
//   //       this.programmeService.getList().subscribe(res => { return this.programmes = res; }, error => { });
//   //     } else if (result === 'pnd' || result === 'PND') {
//   //       this.pndService.getList().subscribe(res => { return this.pnds = res; }, error => { });
//   //     }
//   //   }, (reason) => { });
//   // }
//   }
// }

