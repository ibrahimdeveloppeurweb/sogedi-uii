import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { Budget } from '@core/models/budget/budget';
import { PlanningBudget } from '@core/models/budget/planning-budget';
import { BudgetService } from '@core/services/budget/budget.service';
import { PlanningBudgetService } from '@core/services/budget/planning-budget.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { ImportationService } from '@core/services/other/importation.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { ElaborationAddComponent } from '../../elaboration/elaboration-add/elaboration-add.component';
import { PlanningAddComponent } from '../planning-add/planning-add.component';

@Component({
  selector: 'app-planning-list',
  templateUrl: './planning-list.component.html',
  styleUrl: './planning-list.component.scss'
})
export class PlanningListComponent {
   etat(arg0: any) {
     throw new Error('Method not implemented.');
   }
   filterForm: FormGroup;
   userSession = Globals.user;
   breadCrumbItems!: Array<{}>;
   counts = GlobalComponent.counts;
   isLoading: boolean = false;
   plannings: PlanningBudget[] = [];
   filterCollapsed: boolean = false;
   @Input() filter: any;
   // userSession = Globals.user;
   dtOptions: any = {};
   budget = "BUDGET";
   user:any
 
   constructor(
     public router: Router,
     private modalService: NgbModal,
     private emitter: EmitterService,
     private budgetService: BudgetService,
     private formBuilder: FormBuilder,
     private filterService: FilterService,
     private permissionsService: NgxPermissionsService,
     private importationService: ImportationService,
     private planningBudgetService: PlanningBudgetService,
     private tokenService: TokenStorageService
   ) {
    this.user = this.tokenService.getDataToken(); 
     const permission = this.tokenService.getPermissionToken();
     this.permissionsService.loadPermissions(permission);
   }
 
   ngOnInit() {
     this.loadPlannings();
     this.initFilterForm()
     this.emitter.event.subscribe((data) => {
       if (data.action === 'PLANNING_BUDGET') {
         this.loadPlannings();
       }
     });
   }
 
   appendToList(row): void {
     this.plannings.unshift(row);
   }
 
   update(row): void {
     const index = this.plannings.findIndex(x => x.uuid === row.uuid);
     if (index !== -1) {
       this.plannings[index] = row;
     }
   }
 
   /**
      * Initialiser le formulaire de filtre
   */
   initFilterForm() {
     this.filterForm = this.formBuilder.group({
       code: [null],
       dateF: [null],
       dateD: [null],
       count: [10]
     });
   }
 
   loadPlannings() {
     this.planningBudgetService.index(this.user.agent, null).subscribe(
       res => {
         return (this.plannings = res);
       },
       error => { }
     );
   }
   add() {
     this.modalService.dismissAll();
     this.budgetService.edit = false;
     this.modal(PlanningAddComponent, "modal-basic-title", "xl", true, "static");
   }
 
   goToDataGrid() {
     this.router.navigate(["/outils/data-grid"]);
   }
   show(row, type?) {
     this.budgetService.setBudget(row);
     this.router.navigate(["/admin/budget/" + row.uuid + "/" + type]);
   }
 
   onFilter() {
     this.plannings = [];
     const filterData = { ...this.filterForm.getRawValue() };
 
     this.filterService.search(filterData, "budget/agent", this.user.agent).subscribe(
       res => {
         this.filter = this.filterService.filter;
         this.plannings = res.data;
         return this.plannings;
       },
       err => { }
     );
   }
   onResetFilterForm() {
     this.filterForm.reset();
     this.filterForm.get('count')?.setValue(25);
   }
 
 
 
   notifier(uuid, type?, menu?) {
     Swal.fire({
       title: "",
       text:
         "Voulez-vous " + type === "validation"
           ? "envoyer en validation"
           : "clôturer" + " ce planning ?",
       showCancelButton: true,
       showCloseButton: true,
       cancelButtonText: "Annuler",
       confirmButtonText: '<i class="fas fa-check"></i> Valider',
       confirmButtonColor: "#1bc943"
     }).then(willDelete => {
       if (willDelete.dismiss) {
       } else {
         const formData = new FormData();
         formData.append("type", type);
         formData.append("interface", menu);
         this.planningBudgetService
           .notifier(uuid, formData)
           .subscribe((res: any) => {
             if (res.status === "success") {
               this.emitter.emit({ action: "PLANNING_BUDGET", payload: res });
               if (type === "cloturer") {
                 Swal.fire(
                   "",
                   "Ce planning à été clôturer avec succès !",
                   "success"
                 );
               } else {
                 Swal.fire(
                   "",
                   "Les directions ont été nofitier a été éffectuée avec succès !",
                   "success"
                 );
               }
             }
           });
       }
     });
   }
 
   dupliquer(uuid) {
     Swal.fire({
       title: "",
       text: "Voulez-vous dupliquer ce budget ?",
       showCancelButton: true,
       showCloseButton: true,
       cancelButtonText: "Annuler",
       confirmButtonText: '<i class="fas fa-check"></i> Valider',
       confirmButtonColor: "#1bc943"
     }).then(willDelete => {
       if (willDelete.dismiss) {
       } else {
         const data = {
           jour: null,
           uuid: uuid
         };
         this.budgetService.dupliquer(data).subscribe((res: any) => {
           if (res.status === "success") {
             this.update(res.data);
             this.emitter.emit({ action: "BUDGET_ADD", payload: res });
             Swal.fire(
               "",
               "La validation a été éffectuée avec succès !",
               "success"
             );
           }
         });
       }
     });
   }
 
   rowValidateBudget(uuid) {
     Swal.fire({
       title: "",
       text: "Voulez-vous vraiment envoyer ce budget en validation ?",
       showCancelButton: true,
       showCloseButton: true,
       cancelButtonText: "Annuler",
       confirmButtonText: '<i class="fas fa-check"></i> Valider',
       confirmButtonColor: "#1bc943"
     }).then(willDelete => {
       if (willDelete.dismiss) {
       } else {
         const data = {
           jour: null,
           uuid: uuid
         };
         this.budgetService.validate(data).subscribe((res: any) => {
           if (res.status === "success") {
             this.update(res.data);
             this.emitter.emit({ action: "BUDGET_ADD", payload: res });
             Swal.fire(
               "",
               "La validation a été éffectuée avec succès !",
               "success"
             );
           }
         });
       }
     });
   }
 
   rowActionBudget(uuid, type) {
     Swal.fire({
       title: "",
       text: "Voulez-vous clôturer l'élaboration du budget par les directions ?",
       showCancelButton: true,
       showCloseButton: true,
       cancelButtonText: "Annuler",
       confirmButtonText: '<i class="fas fa-check"></i> Valider',
       confirmButtonColor: "#1bc943"
     }).then(willDelete => {
       if (willDelete.dismiss) {
       } else {
         const formData = new FormData();
         formData.append("type", type);
         this.budgetService.notifier(uuid, formData).subscribe((res: any) => {
           if (res.status === "success") {
             this.emitter.emit({ action: "BUDGET_ADD", payload: res });
             Swal.fire(
               "",
               "L'élaboration du budget par les directions a été cloturé !",
               "success"
             );
           }
         });
       }
     });
   }
 
   editBudget(row) {
     this.budgetService.setBudget(row);
     this.budgetService.edit = true;
     // this.modal(BudgetAddComponent, "modal-basic-title", "xl", true, "static");
   }
   addLigne(row) {
     this.budgetService.setBudget(row);
     this.budgetService.edit = true;
     // this.modal(TypeAddComponent, "modal-basic-title", "xl", true, "static");
   }
 
   printer(row): void {
     this.budgetService.printer("SHOW", this.user.uuid, row.uuid);
   }
 
   delete(item) {
     Swal.fire({
       title: "",
       text: "Voulez-vous vraiment supprimer cet enrégistrement ?",
       showCancelButton: true,
       showCloseButton: true,
       cancelButtonText: "Annuler",
       confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
       confirmButtonColor: "#d33"
     }).then(willDelete => {
       if (willDelete.dismiss) {
       } else {
         // this.budgetService.getDelete(item.uuid).subscribe((res: any) => {
         //   if (res.status === "success") {
         //     const index = this.plannings.findIndex(x => x.id === item.id);
         //     if (index !== -1) {
         //       this.plannings.splice(index, 1);
         //     }
         //     Swal.fire(
         //       "",
         //       "La suppression a été éffectuée avec succès !",
         //       "success"
         //     );
         //   }
         // });
       }
     });
   }
 
   onPrinter() {
     this.budgetService.printer("LISTE", this.user.uuid, this.filter);
   }
 
   onExport() {
     // this.budgetService.getExport(this.user.uuid, this.filter);
   }
 
   onModel() {
     // this.budgetService.getGenerer();
   }
 
   onImportation() {
     this.modalService.dismissAll();
     // this.importationService.setBudget(this.budget);
     // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
   }
 
   modal(component, budget, size, center, backdrop) {
     this.modalService
       .open(component, {
         ariaLabelledBy: budget,
         size: size,
         centered: center,
         backdrop: backdrop
       })
       .result.then(
         (result: any) => {
           if (result === 'success') {
             this.loadPlannings()
           }
         },
         reason => { }
       );
   }
   demarrer(uuid) { }
 
   transformeE(data) {
     Swal.fire({
       title: "",
       text: "Voulez-vous vraiment transformer ce budget en exercice?",
       showCancelButton: true,
       showCloseButton: true,
       cancelButtonText: "Annuler",
       confirmButtonText: '<i class="fas fa-check"></i> Valider',
       confirmButtonColor: "#1bc943"
     }).then(willDelete => {
       if (willDelete.dismiss) {
       } else {
         this.budgetService.setBudget(data);
         // this.modal(
         //     LigneBudgetaireAddComponent,
         //     "modal-basic-title",
         //     "xl",
         //     true,
         //     "static"
         // );
       }
     });
   }
 
   showBudget(row, type) {
     this.budgetService.setBudget(row);
     this.router.navigate(['/admin/budget/show', row.uuid, type]);
   }
 
   getTimeDifferenceTwoDate(fin) {
     const endDate = moment(fin);
     const now = moment();
     const duration = moment.duration(endDate.diff(now));
 
     const days = Math.floor(duration.asDays());
     const hours = duration.hours();
     const minutes = duration.minutes();
     const seconds = duration.seconds();
 
     const dayString =
       days > 0 ? (days === 1 ? "1 jour, " : days + " jours, ") : "";
     const hourString = hours > 0 ? hours + " heures, " : "";
     const minuteString = minutes > 0 ? minutes + " minutes, " : "";
     const secondString = seconds > 0 ? seconds + " secondes" : "0 seconde";
 
     return dayString + hourString + minuteString + secondString;
   }
}
