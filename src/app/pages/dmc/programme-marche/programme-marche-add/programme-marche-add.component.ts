import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NumberValueAccessor, Validators } from '@angular/forms';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { Pnd } from '@core/models/projet/pnd';
import { Agent } from '@core/models/rh/agent';
import {ProgrammeMarche} from '@core/models/dmc/programme-marche';
import { AgentService } from '@core/services/rh/agent.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { PndService } from '@core/services/projet/pnd.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ProgrammeMarcheService } from '@core/services/dmc/programme-marche.service';
import { ProgrammeRhService } from '@core/services/rh/programme-rh.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ProgrammeRh } from '@core/models/rh/programme-rh';

@Component({
  selector: 'app-programme-marche-add',
  templateUrl: './programme-marche-add.component.html',
  styleUrls: ['./programme-marche-add.component.scss']
})
export class ProgrammeMarcheAddComponent implements OnInit {
  pnd: Pnd;
  agent: Agent;
  programme: ProgrammeRh;
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  pndSelected: any;
  agentSelected: any;
  anneeSelected: any;
  nbDuree = 0;


  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private pndService: PndService,
    private emitter: EmitterService,
    private agentService: AgentService,
    private uploadService: FolderUploadService,
    private programmeMarcheService: ProgrammeRhService,
  ) {
    this.edit = this.programmeMarcheService.edit;
    this.programme = this.programmeMarcheService.getProgramme();
    console.log(this.programme)
    // this.title = (!this.edit) ? "Ajouter un programme" : "Modifier le programme " + this.programme.libelle;
    this.title = "Ajouter un planning de passation des marchés" ;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      type: ['PLAN_OFFRE'],
      uuid: [null],
      id: [null],
      // pnd: [null],
      description: [null],
      libelle: [null, [Validators.required]],
      annee: [null, [Validators.required]],
      duree: [null],
    });
  }
  editForm() {
    if (this.edit) {
      // this.programmeMarcheService.getSingle(this.programme.list.uuid).subscribe((res) => {
      //   console.log(res)
      //   if (res) {
      //     this.programme = res
      //     const data = {...this.programme};
      //     this.form.patchValue(data);
      //     this.anneeSelected = data.annee;
      //     // this.pndSelected = data.pnd;
      //     // this.f.pnd.setValue(data.pnd.uuid);
      //     this.f.annee.setValue(data.annee.uuid)
      //   }
      // })
    }
  }
  onOpenCalendar(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('year');
  }
  // setPndUuid(uuid) {
  //   this.pnd = null;
  //   if(uuid) {
  //     this.f.pnd.setValue(uuid);
  //   } else {
  //     this.f.pnd.setValue(null);
  //   }
  // }
  setAnneeUuid(uuid) {
    if(uuid) {
      this.f['annee'].setValue(uuid);
    } else {
      this.f['annee'].setValue(null);
    }
  }
  loadPnd(uuid){
    if(!this.pnd) {
      // this.pndService.getSingle(uuid).subscribe(res => {
      //   this.pnd = res
      // }, error => {})
    }
  }
  setAgentUuid(uuid) {
    this.agent = null;
    if(uuid) {
      // this.f.agent.setValue(uuid);
      this.loadAgent(uuid)
    } else {
      // this.f.agent.setValue(null);
    }
  }
  loadAgent(uuid){
    if(!this.agent) {
      // this.agentService.getSingle(uuid).subscribe(res => {
      //   this.agent = res
      // }, error => {})
    }
  }
  onCalcul(){
    let totalDuree = 0;
    // totalDuree = this.f.anFin.value - this.f.anDebut.value
    // this.nbDuree = totalDuree;
    // this.f.duree.setValue(this.nbDuree);
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.programmeMarcheService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('ferme');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PROGRAMME_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PROGRAMME_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}

}
