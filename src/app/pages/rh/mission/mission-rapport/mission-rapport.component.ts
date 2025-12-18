import { Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DOCUMENT } from '@angular/common';
import { Mission } from '@core/models/rh/mission';
import { Globals } from '@core/helpers/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DateHelperService } from '@core/helpers/date-helper.service';

@Component({
  selector: 'app-mission-rapport',
  templateUrl: './mission-rapport.component.html',
  styleUrl: './mission-rapport.component.scss'
})
export class MissionRapportComponent implements OnInit {

  uuid: string = null;
  title: string = '';
  mission: Mission;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  loading: boolean = false;
  required = Globals.required;
  statutResultatRow = [
    { label: 'OUI', value: 'OUI' },
    { label: 'NON', value: 'NON' },
  ]

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private missionService: MissionService,
    private uploadService: FolderUploadService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.uuid = this.missionService.uuid;
    this.edit = this.missionService.edit;
    this.title = 'Rapport de mission' ;
    this.newForm();
  }

  ngOnInit(): void {
    this.missionService.show(this.uuid).subscribe(res => {
      if (res) {
        this.mission = res;
        this.f['mission'].setValue(this.mission.uuid)
        this.editForm();
      }
    }, error => { });
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      mission: [null, [Validators.required]],
      dateR: [null, [Validators.required]],
      nbLitre: [0, [Validators.required]],
      montantC: [0, [Validators.required]],
      montantR: [0, [Validators.required]],
      recommandation: [null],
      resultats: this.formBuild.array([]),
      options: this.formBuild.array([])
    });
  }

  editForm() {
    if(this.mission && this.mission.resultatMissions.length > 0) {
      this.mission.resultatMissions.forEach((item) => {
        this.resultats.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [null],
            attendu: [item.attendu, [Validators.required]],
            realise: [null, [Validators.required]],
            observation: [null, [Validators.required]],
          })
        );
      })
    }
    if(this.mission && this.mission.calendrierMissions.length > 0) {
      this.mission.calendrierMissions.forEach((item) => {
        const date = 'Du '+ DateHelperService.getFormatFrenchDate(item.debut) + ' au ' + DateHelperService.getFormatFrenchDate(item.fin)
        this.option.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [item.id],
            date: [date, [Validators.required]],
            activite: [item.activite, [Validators.required]],
            distance: [item.distance, [Validators.required]],
            sejour: [null, [Validators.required]],
            realise: ['OUI', [Validators.required]],
            observation: [null]
          })
        );
      })
    }
  }
  onCalcule(){
    var mtn =  this.mission.note.montantCarburation - this.f['montantC'].value
    this.f['montantR'].setValue(mtn)
  }
  onSubmit() {
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.missionService.rapport(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.document.location.reload();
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
  get resultats() { return this.form.get('resultats') as FormArray; }
  get option() { return this.form.get('options') as FormArray; }
}

