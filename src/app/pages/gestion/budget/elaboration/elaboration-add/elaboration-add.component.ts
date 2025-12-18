import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Agent } from '@core/models/rh/agent';
import { Departement } from '@core/models/setting/departement';
import { BesoinService } from '@core/services/budget/besoin.service';
import { PlanningBudgetService } from '@core/services/budget/planning-budget.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AgentService } from '@core/services/rh/agent.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-elaboration-add',
  templateUrl: './elaboration-add.component.html',
  styleUrl: './elaboration-add.component.scss'
})
export class ElaborationAddComponent {
title: string = "";
  isLoadingHouse = false;
  isLoadingRental = false;
  programmeSelected: any;
  departements: Departement[] = [];

  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  userSession = Globals.user;
  agentSelected: any;
  demandeurRow = [
    { label: "Moi-même", value: "LUI-MEME" },
    { label: "Autre agent", value: "AUTRE" }
  ];
  currentDate = new Date();
  agent: Agent;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private planningBudgetService: PlanningBudgetService,
    private uploadService: FolderUploadService,
    private besoinService: BesoinService
  ) {
    this.edit = this.planningBudgetService.edit;
    this.title = !this.edit ? "Ajouter un budget prévisionnel" : "Modifier un budget prévisionnel";
    this.newForm();
  }
  public searchControl: FormControl;

  ngOnInit(): void {}

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      type: ["PLANIFIE", [Validators.required]],
      structure: ['DIRECTION', [Validators.required]],
      departement: [null],
      demandeur: ["LUI-MEME", [Validators.required]],
      agent: [this.userSession.uuid],
      planification: [null]
    });
  }

  setAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
    } else {
      this.agent = null;
      this.f['agent'].setValue(null);
    }
  }
  setProgrammeUuid(uuid) {
    if (uuid) {
      this.f['planification'].setValue(uuid);
    } else {
      this.f['planification'].setValue(null);
    }
  }
  onDemandeur() {
    if (this.f['demandeur'].value === "LUI-MEME") {
      this.f['agent'].setValue(this.userSession.uuid);
    } else {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.besoinService.create(data).subscribe(
        res => {
          if (res.status === "success") {
            this.modal.close("success");
            this.emitter.emit({ action: "PLANNING_BUDGET", payload: res.data });
            this.emitter.emit({ action: "PLANNING_ELABORATION", payload: res.data });            
          }
          this.emitter.stopLoading();
        },
        error => {}
      );
    } else {
      return;
    }
  }

  onClose() {
    this.form.reset();
    this.modal.close("ferme");
  }
  
  selectDepartement(value) {
    this.f['departement'].setValue(null);

    if (!this.edit) {
      const found = this.departements.find(item => item.uuid === value);
      if (found) {
        this.f['departement'].setValue(found.uuid);
      }
    } else {
      this.f['departement'].setValue(value);
    }
  }
  
  get f() {
    return this.form.controls;
  }
}
