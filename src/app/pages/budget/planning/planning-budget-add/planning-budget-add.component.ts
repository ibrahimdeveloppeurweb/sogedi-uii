// import { Component, OnInit } from '@angular/core';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// // import { Globals } from '@core/theme/shared/utils/globals';
// import { Departement } from '@core/models/setting/departement';
// import { BsLocaleService } from 'ngx-bootstrap/datepicker';
// import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
// import { EmitterService } from '@core/services/extra/emitter.service';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { DepartementService } from '@core/services/setting/departement.service';
// // import { DateHelperService } from '@theme/shared/utils/date-helper.service';
// import { BudgetService } from '@core/services/budget/budget.service';
// import { Budget } from '@core/models/budget/budget';
// import { PlanningBudget } from '@core/models/budget/planning-budget';
// import { PlanningBudgetService } from '@core/services/budget/planning-budget.service';
// // import { FolderUploadService } from '@core/services/folder-upload.service';

// defineLocale('fr', frLocale);
// @Component({
//   selector: 'app-planning-budget-add',
//   templateUrl: './planning-budget-add.component.html',
//   styleUrls: ['./planning-budget-add.component.scss']
// })
// export class PlanningBudgetAddComponent implements OnInit {
//   title: string = '';
//   departement: any;
//   budget: any = [] 
//   planning: PlanningBudget;
//   departements: Departement[] = [];
//   form: FormGroup;
//   uniteSelected: any;
//   budgetSelected: any
//   anneeSelected: any;
//   directionSelected: any;
//   isHidden: boolean = true
//   edit: boolean = false;
//   isLoadingHouse = false;
//   isLoadingRental = false;
//   submit: boolean = false;
//   // required = Globals.required;
//   typeRow = [ {label: 'Budget', value: 'BUDGET'}];
//   // userSession = Globals.user;
//   disabledDates = [];
//   currentDate = new Date();

//   constructor(
//     public modal: NgbActiveModal,
//     private formBuild: FormBuilder,
//     private emitter: EmitterService,
//     private budgetService : BudgetService,
//     private localeService: BsLocaleService,
//     // private uploadService: FolderUploadService,
//     private planningBudgetService: PlanningBudgetService,
//     private departementService: DepartementService
//   ) {
//     this.localeService.use('fr');
//     this.edit = this.planningBudgetService.edit;
//     this.planning = this.planningBudgetService.getPlanningBudget();   
//     this.title = (!this.edit) ? 'Créer un planning de budget' : 'Modifier le planning de budget' ;
//     this.newForm();
//   }

//   ngOnInit(): void {
//     // this.disabledDates =  DateHelperService.onGetJoursFeries(this.currentDate.getFullYear());
//   }

//   newForm() {
//     this.form = this.formBuild.group({
//       uuid: [null],
//       id: [null],
//       direction: [null],
//       departement: [null],
//       unite: [null],
//       budget: [],
//       fin: [null, [Validators.required]],
//       debut: [null, [Validators.required]],
//       type: ['BUDGET', [Validators.required]],
//       structure: ['DIRECTION', [Validators.required]],
//     });
//   }
//   onChangeStructure() {
//     // if(this.f.structure.value === "DIRECTION"){
//     //   this.isHidden = this.form.valid && this.f.direction.value ? true : false
//     // }else if(this.f.structure.value === 'DEPARTEMENT'){
//     //   this.isHidden = this.form.valid && this.f.departement.value ? true : false
//     // }else{
//     //   this.isHidden = this.form.valid && this.f.unite.value ? true : false
//     // }
//   }
//   setUniteUuid(uuid) {
//     if (uuid) {
//       // this.f.unite.setValue(uuid);
//     } else {
//       // this.f.unite.setValue(null);
//     }
//     this.onChangeIshHidden()
//   }
//   setBudgetUuid(uuid){
//     if (uuid) {
//       this.f['budget'].setValue(uuid);
//       // this.budgetService.getSingle(uuid).subscribe((res) => {
//       //   if (res) {
//       //     this.budget = res.data;        
//       //   }
//       // });
//     } else {
//       this.f['budget'].setValue(null);
//     }
//   }
//   setDirectionUuid(uuid) {
//     if (uuid) {
//       this.f['direction'].setValue(uuid);
//       if(this.f['structure'].value === 'DEPARTEMENT'){
//         this.onLoadDepartement(uuid)
//       }
//     } else {
//       this.departements = []
//       this.f['direction'].setValue(null);
//     }
//     this.onChangeIshHidden()
//   }
//   onLoadDepartement(uuid) {
//     // this.departementService.getList(null, uuid).subscribe((res: any) => {
//     //   if (res) { this.departements = res;  }
//     // });
//   }
//   selectDepartement(value) {
//     this.f['departement'].setValue(null);
//     if(!this.edit) {
//       this.departements.find(item => {
//         if (item.uuid === value) {
//           this.f['departement'].setValue(item.uuid);
//           return item;
//         }
//       });
//     }
//     this.f['departement'].setValue(value);
//   }
//   onSubmit() {
//     this.submit = true;
//     if (this.form.valid) {
//       const form = this.form.value;
//       // const data = this.uploadService.onSaveFormData(form);
//       // this.planningBudgetService.add(data).subscribe(
//       //   res => {
//       //     if (res.status === 'success') {
//       //       this.modal.close('new');
//       //       if (this.form.value.uuid) {
//       //         this.emitter.emit({action: 'PLANNING_BUDGET', payload: res.data});
//       //       } else {
//       //         this.emitter.emit({action: 'PLANNING_BUDGET', payload: res.data});
//       //       }
//       //     }
//       //   },
//       //   error => { });
//     } else {
//       return;
//     }
//   }
//   onChangeIshHidden() {
//     // if(this.f.structure.value === "DIRECTION"){
//     //   this.isHidden = (this.form.valid && this.f.direction.value) ? false : true
//     // }else if(this.f.structure.value === "DEPARTEMENT"){
//     //   this.isHidden = (this.form.valid && this.f.departement.value) ? false : true
//     // }else{
//     //   this.isHidden = (this.form.valid && this.f.unite.value) ? false : true
//     // }
//   }
//   onChangeDate() {
//     // if (this.f.debut.value && this.f.fin.value) {
//     //   const comparePlanD = DateHelperService.compareNgbDateStruct(this.f.debut.value, this.budget.debutPaniD, 'YYYYMMDD');
//     //   const comparePlanF = DateHelperService.compareNgbDateStruct(this.f.fin.value, this.budget.finPaniD, 'YYYYMMDD');
//     //   const compare = DateHelperService.compareNgbDateStruct(this.f.debut.value, this.f.fin.value, 'YYYYMMDD');

//     //   if (comparePlanD && this.f.debut.value && this.f.fin.value) {
//     //     Swal.fire(
//     //       'Attention !',
//     //       'La date de début ne peut être inférieur à la date de debut de la plannification !',
//     //       'warning'
//     //     );
//     //     this.form.get('debut').reset();
//     //   }
//     //   if (comparePlanF && this.f.debut.value && this.f.fin.value) {
//     //     Swal.fire(
//     //       'Attention !',
//     //       'La date de fin ne peut être supérieur à la date de fin de la plannification !',
//     //       'warning'
//     //     );
//     //     this.form.get('fin').reset();
//     //   }
//     //   if (compare && this.f.debut.value && this.f.fin.value) {
//     //     Swal.fire(
//     //       'Attention !',
//     //       'La date de début ne peut être supérieur à la date de fin !',
//     //       'warning'
//     //     );
//     //     this.form.get('fin').reset();
//     //   }
//     // }
//     this.onChangeIshHidden()
//   }
//   onClose(){
//     this.form.reset()
//     this.modal.close('ferme');
//   }
//   get f() {return this.form.controls;}

//   onCheck() {
//     console.log(this.form.controls)
//   }
// }
