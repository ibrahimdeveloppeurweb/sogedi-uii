import { Component, OnInit } from '@angular/core';
import { Budget } from '@core/models/budget/budget';
import { BudgetService } from '@core/services/budget/budget.service';
// import { Globals } from '@core/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { PlanningBudgetService } from '@core/services/budget/planning-budget.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { Location } from "@angular/common";

@Component({
  selector: 'app-budget-consult',
  templateUrl: './budget-consult.component.html',
  styleUrls: ['./budget-consult.component.scss']
})
export class BudgetConsultComponent implements OnInit {
  title = '';
  dataSourceInfo: any;
  dataSourcePlanning: any
  // userSession = Globals.user
  dtOptions: any = {};
  form: FormGroup;

  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;

  constructor(
    public modale: NgbActiveModal,
    public _location: Location,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private budgetService: BudgetService,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private planningBudgetService: PlanningBudgetService
  ) {
    this.dataSourceInfo = this.budgetService.getBudget()
    this.dataSourcePlanning = this.planningBudgetService.getPlanningBudget()
    console.log('dataSourceInfo',this.dataSourceInfo)
    console.log('dataSourcePlanning',this.dataSourcePlanning)
  }

  ngOnInit(): void {
    this.newForm()
    
  }

  newForm() {
    this.filesContent = this.uploadService.onLoadFiles(this.dataSourcePlanning.folder)
    this.files = this.filesContent.files;
    this.inFiles = this.filesContent.inFiles;

    this.form = this.formBuild.group({
      uuid: [this.dataSourcePlanning.uuid],
      id: [null],
      motif: ['PIECE_JOINT']
    });
  }
  editType(row) {
    this.modalService.dismissAll();
    this.budgetService.setBudget(row);
  }

  printerType(row): void {
    // this.typeService.getPrinter('SHOW', this.userSession.uuid, row.uuid);
  }

  onSubmit() {
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(form, files, null);
      this.planningBudgetService.add(data).subscribe(
        res => {
          if (res.status === "success") {
            this.modale.close("ferme");
            this._location.back();
          }
        },
        error => {}
      );
    } else {
      return;
    }
  }
  modal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {
    });
  }

}
