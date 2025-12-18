// import { Router } from '@angular/router';
// // import { Globals } from '@shared/utils/globals';
// import { Type } from '@core/models/budget/type';
// import { Component, OnInit } from '@angular/core';
// import { Annee } from '@core/models/setting/annee';
// import { Budget } from '@core/models/budget/budget';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { FilterService } from '@core/services/other/filter.service';
// import { NgxPermissionsService } from 'ngx-permissions';
// import { EmitterService } from '@core/services/extra/emitter.service';
// import { TypeService } from '@core/services/budget/type.service';
// import { AnneeService } from '@core/services/setting/annee.service';
// import { TypeAddComponent } from './type/type-add/type-add.component';
// import { BudgetService } from '@core/services/budget/budget.service';
// import { BudgetAddComponent } from './budget/budget-add/budget-add.component';
// // import { ImportationComponent } from '@core/components/importation/importation.component';
// // import { FormField } from '@core/theme/shared/components/search/search.component';

// @Component({
//   selector: 'app-budget',
//   templateUrl: './budget.component.html',
//   styleUrls: ['./budget.component.scss']
// })
// export class BudgetComponent implements OnInit {
//   filter: any;
//   types: Type[] = [];
//   annees: any[] = [];
//   listTypes: any[] = [];
//   budgets: Budget[] = [];
//   listBudgets: any[] = [];
//   listAnnees: Annee[] = [];
//   // userSession = Globals.user;
//   type: string = 'BUDGET';
//   etatRow = [
//     {label: 'EN ATTENTE', value: 'ATTENTE'},
//     {label: 'VALIDE', value: 'VALIDE'},
//     {label: 'EN COURS', value: 'EN COURS'},
//     {label: 'REJETE', value: 'REJETE'},
//     {label: 'REVISION', value: 'REVISION'},
//     {label: 'TERMINER', value: 'TERMINER'}
//   ];
//   typeRow = [
//     { label: 'BUDGET PRÉVISIONNEL', value: 'BUDGET' },
//     { label: 'MODÈLE DE BUDGET'   , value: 'TYPE_BUDGET' }
//   ];
//   typeBudget = [
//     { key: 'FONCTIONNEMENT', value: 'FONCTIONNEMENT' },
//     { key: 'PROJET'        , value: 'PROJET' }
//     // { key: 'CHARGES'        , value: 'CHARGES' },
//     // { key: 'PRODUITS'       , value: 'PRODUITS' },
//     // { key: 'IMMOBILISATION', value: 'IMMOBILISATION' },
//   ];
//   typeModel = [
//     { key: "CHARGES"         , value: "CHARGES" },
//     { key: "PRODUITS"        , value: "PRODUITS" },
//     { key: "IMMOBILISATIONS", value: "IMMOBILISATIONS" }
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
//   event = {
//     categorie: null,
//     code: null,
//     count: null,
//     create: null,
//     dateD: null,
//     dateF: null,
//     etat: null,
//     max: null,
//     min: null,
//     name: null,
//     label: null,
//     libelle: null,
//     autre: null,
//     ordre: "DESC",
//     type: "BUDGET",
//     uuid: null
//   }

//   // inputs: FormField<string>[] = [
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "type_budget",
//   //     label: "Type de budget",
//   //     top: true,
//   //     multiple: false,
//   //     options: this.typeBudget,
//   //     groups: ['ALL'],
//   //     value:null,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "exercice",
//   //     label: "Année d'exercice",
//   //     top: true,
//   //     multiple: false,
//   //     options: this.annees,
//   //     groups: ['ALL'],
//   //     value:null,
//   //     column: 3
//   //   }),
//   //   new FormField<string>({
//   //     controlType: "dropdown",
//   //     key: "model_budget",
//   //     label: "Modèle de budget",
//   //     top: true,
//   //     multiple: false,
//   //     options: this.typeModel,
//   //     groups: ['ALL'],
//   //     value:null,
//   //     column: 6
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
//   //     controlType: "dropdown",
//   //     key: 'count',
//   //     label: 'Nombre',
//   //     options: this.countRow,
//   //     groups: ['ALL'],
//   //     value: '25',
//   //     top: false,
//   //     column: 3
//   //   }),
//   // ];

//   constructor(
//     public router: Router,
//     private modalService: NgbModal,
//     private emitter: EmitterService,
//     private typeService: TypeService,
//     private anneeService: AnneeService,
//     private filterService: FilterService,
//     private budgetService: BudgetService,
//     private permissionsService: NgxPermissionsService,
//   ) {
//     // this.budgetService.getList().subscribe(res => {
//     //   this.budgets = res;
//     //   for (const key in this.budgets) {
//     //     this.listBudgets.push({
//     //       key: this.budgets[key].id,
//     //       value: this.budgets[key].title+' '+this.budgets[key].detail
//     //     });
//     //   }
//     // }, error => { });

//     // this.anneeService.getList().subscribe(res => {
//     //   this.listAnnees = res;
//     //   for (const key in this.listAnnees) {
//     //     this.annees.push({
//     //       key: this.listAnnees[key].id,
//     //       value: this.listAnnees[key].libelle
//     //     });
//     //   }
//     // }, error => { })
//     const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
//     this.permissionsService.loadPermissions(permission);
//   }

//   ngOnInit() {
//     this.onFilter(this.event)
//     this.emitter.event.subscribe(data => {
//       if (data.action === "BUDGET_ADD") {
//         // this.budgetService.getList().subscribe(
//         //   res => {
//         //     return (this.budgets = res);
//         //   },
//         //   error => {}
//         // );
//       }
//       if (data.action === "TYPE_ADD") {
//         // this.typeService.getList().subscribe(
//         //   res => {
//         //     return (this.types = res);
//         //   },
//         //   error => {}
//         // );
//       }
//     });
//   }
//   getFormatage(data) {
//     const groupedResults: any = {};    
//     const getTitle = (element: any) => {
//       if (element.element.sousClasses && element.element.sousClasses.length > 0) {
//         return element.element.sousClasses.map((sousClasse: any) => sousClasse.title).join(', ');
//       } else {
//         return element.element.title;
//       }
//     };

//     // Boucle sur les éléments du tableau
//     data.optionComptes.forEach((element: any) => {
//       const key = 'classe'; 
//       if (!groupedResults[element.element[key]]) {
//         groupedResults[element.element[key]] = [];
//       }
//       groupedResults[element.element[key]].push(getTitle(element));
//     });
//   }

//   loadList(type) {
//     if(type === 'TYPE_BUDGET') {
//       // this.typeService.getList().subscribe(res => {return this.types = res;}, error => { });
//     } else if(type === 'BUDGET') {
//       // this.budgetService.getList().subscribe(res => {return this.budgets = res; }, error => { });
//     }
//   }
  
//   onFilter($event) {
//     this.filterService.type = this.type;
//     this.types = [];
//     this.budgets = [];
//     this.filter = null;
    
//     this.filterService.search($event, 'budget', null).subscribe(
//       res => {
//         this.filter = this.filterService.filter;
//         console.log('onFilter ii',this.filter)
//         if (this.type === 'BUDGET') {
//           this.budgets = res.data;
//           return this.budgets;
//         } else if (this.type === 'TYPE_BUDGET') {
//           this.types = res.data;
//           return this.types;
//         }
//       }, err => { }
//     )
//   }


//   onChangeLoad($event) {
//     this.type = $event;
//     if (this.type === 'BUDGET') {
//       this.type = 'BUDGET';
//       // this.inputs = [
//       //   new FormField<string>({
//       //     controlType: "dropdown",
//       //     key: "type_budget",
//       //     label: "Type de budget",
//       //     top: true,
//       //     multiple: false,
//       //     options: this.typeBudget,
//       //     groups: ['ALL'],
//       //     value:null,
//       //     column: 3
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "dropdown",
//       //     key: "exercice",
//       //     label: "Année d'exercice",
//       //     top: true,
//       //     multiple: false,
//       //     options: this.annees,
//       //     groups: ['ALL'],
//       //     value:null,
//       //     column: 3
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "textbox",
//       //     key: 'dateCreation',
//       //     type: 'date',
//       //     label: 'Date de création',
//       //     groups: ['ALL'],
//       //     value: null,
//       //     top: false,
//       //     column: 3
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "textbox",
//       //     key: 'dateD',
//       //     type: 'date',
//       //     label: 'Date de début',
//       //     groups: ['ALL'],
//       //     top: false,
//       //     column: 3
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "textbox",
//       //     key: 'dateF',
//       //     type: 'date',
//       //     label: 'Date de fin',
//       //     groups: ['ALL'],
//       //     top: false,
//       //     column: 3
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "dropdown",
//       //     key: 'count',
//       //     label: 'Nombre',
//       //     options: this.countRow,
//       //     groups: ['ALL'],
//       //     value: '25',
//       //     top: false,
//       //     column: 3
//       //   }),
//       // ];
//       this.event.type = $event;
//       this.onFilter(this.event);
//     } else if (this.type === 'TYPE_BUDGET') {      
//       this.type = 'TYPE_BUDGET';
//       // this.inputs = [
//       //   new FormField<string>({
//       //     controlType: "dropdown",
//       //     key: "model_budget",
//       //     label: "Modèle de budget",
//       //     top: true,
//       //     multiple: false,
//       //     options: this.typeModel,
//       //     groups: ['ALL'],
//       //     value:null,
//       //     column: 4
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "textbox",
//       //     key: 'dateCreation',
//       //     type: 'date',
//       //     label: 'Date de création',
//       //     groups: ['ALL'],
//       //     top: true,
//       //     column: 4
//       //   }),
//       //   new FormField<string>({
//       //     controlType: "dropdown",
//       //     key: 'count',
//       //     label: 'Nombre',
//       //     options: this.countRow,
//       //     groups: ['ALL'],
//       //     value: '25',
//       //     top: false,
//       //     column: 4
//       //   }),
//       // ];

//       this.event.type = $event;
//       this.onFilter(this.event);
//     } 
//   }

//   onPrinter() {
//     console.log('this.filter ',this.filter)

//     if (this.type === 'TYPE_BUDGET') {
//       console.log('oco')
//       // this.typeService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     } else if (this.type === 'BUDGET') {
//       // this.budgetService.getPrinter('LISTE', this.userSession.uuid, this.filter);
//     }
//   }
//   onExport() {
//     if (this.type === 'TYPE_BUDGET') {
//       // this.typeService.getExport(this.userSession.uuid, this.filter);
//     } else if (this.type === 'BUDGET') {
//       // this.budgetService.getExport(this.userSession.uuid, this.filter);
//     }
//   }
//   onModel() {
//     // if (this.type === 'TYPE_BUDGET') {
//     //   this.typeService.getGenerer();
//     // } else if (this.type === 'BUDGET') {
//     //   this.budgetService.getGenerer();
//     // } 
//   }
//   onImport() {
//     this.modalService.dismissAll();
//     // const modalRef = this.modalService.open(ImportationComponent);
//     // modalRef.componentInstance.type = this.type;
//   }
//   addBudget() {
//     this.modalService.dismissAll();
//     this.budgetService.edit = false;
//     this.modal(BudgetAddComponent, 'modal-basic-title', 'xl', true, 'static');
//   }
//   addType() {
//     this.modalService.dismissAll();
//     this.budgetService.setBudget(null);
//     this.typeService.edit = false;
//     this.modal(TypeAddComponent, 'modal-basic-title', 'xl', true, 'static');
//   } 
//   modal(component, type, size, center, backdrop) {
//     this.modalService.open(component, {
//       ariaLabelledBy: type,
//       size: size,
//       centered: center,
//       backdrop: backdrop
//     }).result.then((result: any) => {
//     }, (reason) => { });
//   }
// }
