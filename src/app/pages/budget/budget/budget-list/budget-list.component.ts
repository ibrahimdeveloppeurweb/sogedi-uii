// import { ImportationComponent } from "@component/importation/importation.component";
import { Router } from "@angular/router";
import { NgbActiveModal, NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { EmitterService } from "@core/services/extra/emitter.service";
import * as moment from "moment";
// import { Globals } from "@core/utils/globals";
import { Component, Input, OnInit } from "@angular/core";
import { NgxPermissionsService } from "ngx-permissions";
import { Budget } from "@core/models/budget/budget";
import { BudgetService } from "@core/services/budget/budget.service";
import { ImportationService } from "@core/services/other/importation.service";
import { BudgetShowComponent } from "../budget-show/budget-show.component";
import Swal from "sweetalert2/dist/sweetalert2.js";
import { LigneBudgetaireAddComponent } from "../../ligne-budgetaire/ligne-budgetaire-add/ligne-budgetaire-add.component";
import { BudgetAddComponent } from "../budget-add/budget-add.component";
import { FormBuilder, FormGroup } from "@angular/forms";
import { GlobalComponent } from "src/app/global-component";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { Globals } from "@core/helpers/globals";
import { TypeAddComponent } from "@pages/parametre/budget/type/type-add/type-add.component";

@Component({
    selector: "app-budget-list",
    templateUrl: "./budget-list.component.html",
    styleUrls: ["./budget-list.component.scss"]
})
export class BudgetListComponent implements OnInit {
    etat(arg0: any) {
        throw new Error('Method not implemented.');
    }
    filterForm: FormGroup;
    userSession = Globals.user;
    breadCrumbItems!: Array<{}>;
    counts = GlobalComponent.counts;
    isLoading: boolean = false;

    filterCollapsed: boolean = false;
    @Input() budgets: Budget[];
    @Input() filter: any;
    // userSession = Globals.user;
    dtOptions: any = {};
    budget = "BUDGET";
    theming = GlobalComponent.theming;

    constructor(
        public router: Router,
        private modalService: NgbModal,
        private emitter: EmitterService,
        private budgetService: BudgetService,
        private formBuilder: FormBuilder,
        private permissionsService: NgxPermissionsService,
        private importationService: ImportationService,
        private tokenService: TokenStorageService
    ) {
        const permission = this.tokenService.getPermissionToken();
        this.permissionsService.loadPermissions(permission);
    }

    ngOnInit() {
        this.loadBudget();
        this.initFilterForm()
        this.emitter.event.subscribe((data) => {
            if (data.action === 'BUDGET_ADD') {
                this.loadBudget();
            }
        });
    }

    appendToList(row): void {
        this.budgets.unshift(row);
    }

    update(row): void {
        const index = this.budgets.findIndex(x => x.uuid === row.uuid);
        if (index !== -1) {
            this.budgets[index] = row;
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

    loadBudget() {
        this.budgetService.index().subscribe(
            res => {
                return (this.budgets = res);
            },
            error => { }
        );
    }
    addBudget() {
        this.modalService.dismissAll();
        this.budgetService.edit = false;
        this.modal(BudgetAddComponent, "modal-basic-title", "xl", true, "static");
    }

    goToDataGrid() {
        this.router.navigate(["/outils/data-grid"]);
    }
    show(row, type?) {
        this.budgetService.setBudget(row);
        // this.router.navigate(['/admin/budget/show', row.uuid, type]);
        this.router.navigate(["/admin/budget/" + row.uuid + "/" + type]);
    }

    onFilter() {
        // this.attestations = [];
        // this.isLoading = true;
        // this.filterService.search(this.filterForm.getRawValue(), 'rh/absence', null).subscribe(
        // res => {
        //     this.attestations = res.data;
        //     this.isLoading = false;
        // }, err => { }
        // )
    }
    onResetFilterForm() {
        this.filterForm.reset();
        this.filterForm.get('count')?.setValue(25);
        this.filterForm.get('type')?.setValue('ATTESTATION');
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
        this.modal(BudgetAddComponent, "modal-basic-title", "xl", true, "static");
    }
    addLigne(row) {
        this.budgetService.setBudget(row);
        this.budgetService.edit = true;
        this.modal(TypeAddComponent, "modal-basic-title", "xl", true, "static");
    }

    printer(row): void {
        this.budgetService.printer("SHOW", this.userSession.uuid, row.uuid);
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
                this.budgetService.delete(item.uuid).subscribe((res: any) => {
                  if (res.status === "success") {
                    this.loadBudget();
                  }
                });
            }
        });
    }

    onPrinter() {
        this.budgetService.printer("LISTE", this.userSession.uuid, this.filter);
    }

    onExport() {
        // this.budgetService.getExport(this.userSession.uuid, this.filter);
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
                        this.loadBudget()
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
                this.modal(
                    LigneBudgetaireAddComponent,
                    "modal-basic-title",
                    "xl",
                    true,
                    "static"
                );
            }
        });
    }

    notifier(uuid, type?) {
        Swal.fire({
            title: "",
            text:
                "Voulez-vous vraiment envoyer ce budget en éléboration et notifier les directions?",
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
                        this.emitter.emit({ action: "BUDGET_ADD", payload: res.data });
                        Swal.fire(
                            "",
                            "Les directions ont été notifiées avec succès !",
                            "success"
                        );
                    }
                });
            }
        });
    }

    showBudget(row, type) {
        this.budgetService.setBudget(row);
        this.router.navigate(['/admin/budget/show', row.uuid, type]);        
    }

    getTimeDifferenceTwoDate(fin) {
        // const endDate = moment(fin);
        // const now = moment();
        // const duration = moment.duration(endDate.diff(now));

        // const days = Math.floor(duration.asDays());
        // const hours = duration.hours();
        // const minutes = duration.minutes();
        // const seconds = duration.seconds();

        // const dayString =
        //   days > 0 ? (days === 1 ? "1 jour, " : days + " jours, ") : "";
        // const hourString = hours > 0 ? hours + " heures, " : "";
        // const minuteString = minutes > 0 ? minutes + " minutes, " : "";
        // const secondString = seconds > 0 ? seconds + " secondes" : "0 seconde";

        // return dayString + hourString + minuteString + secondString;
    }
}
