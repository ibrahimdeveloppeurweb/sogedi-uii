
import { DOCUMENT } from '@angular/common';
import moment from 'moment';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Component, Inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Mission } from '@core/models/rh/mission';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { MissionService } from '@core/services/rh/mission.service';
import { DateHelperService } from '@core/helpers/date-helper.service';

@Component({
  selector: 'app-mission-repport',
  templateUrl: './mission-repport.component.html',
  styleUrl: './mission-repport.component.scss'
})
export class MissionRepportComponent implements OnInit {
  uuid: string = null;
  title: string = '';
  mission: Mission;
  form: FormGroup;
  edit: boolean = false;
  dateDiff: number = 0;
  submit: boolean = false;
  loading: boolean = false;
  required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private missionService: MissionService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.edit = this.missionService.edit;
    this.uuid = this.missionService.uuid;
    this.missionService.show(this.uuid).subscribe(res => {
      if (res) {
        this.mission = res;
        this.title = 'reporter la mission N°' +this.mission.code;
        this.f['mission'].setValue(this.mission.uuid)
      }
    }, error => { });
  }

  ngOnInit() {
    this.newForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      mission: [null, [Validators.required]],
      debut: [null, [Validators.required]],
      fin: [null, [Validators.required]],
      motif: [null, [Validators.required]],
      options: this.formBuild.array([])
    });
  }
  onChangeDate(){

    if (this.f['debut'].value && this.mission.debut) {
      const compare = DateHelperService.compareNgbDateStruct(this.mission.debut, this.f['debut'].value);
      if (!compare && this.f['debut'].value && this.mission.debut) {
        Swal.fire(
          'Attention !',
          'La nouvelle date de début ne peut être inférieur à l ancienne date de début !',
          'warning'
        );
        this.form.get('debut').reset();
        this.form.get('fin').reset();
      }
    }

    var newDate = DateHelperService.getAddDay(this.f['debut'].value, this.mission.nbJ)
    this.f['fin'].setValue(newDate)
    // this.dateDiff = this.onCalculNbreJour(this.mission.debut, this.f['debut'].value);

    this.mission.calendrierMissions.forEach((item, i) => {
      // var debut = DateHelperService.getAddDayFormat(moment(item.debut).format('YYYY-MM-DD'), this.dateDiff)
      // var fin = DateHelperService.getAddDayFormat(moment(item.fin).format('YYYY-MM-DD'), this.dateDiff)
      this.option.controls.push(
        this.formBuild.group({
          uuid: [item.uuid],
          id: [item.id],
          index: [i],
          departLat: [item.departLat, [Validators.required]],
          departLng: [item.departLng, [Validators.required]],
          arriveLat: [item.arriveLat, [Validators.required]],
          arriveLng: [item.arriveLng, [Validators.required]],
          depart: [item.depart, [Validators.required]],
          arrive: [item.arrive, [Validators.required]],
          activite: [item.activite, [Validators.required]],
          observation: [item.observation],
          // debut: [debut, [Validators.required]],
          // fin: [fin, [Validators.required]],
          distance: [item.distance, [Validators.required]]
        })
      )
    });
  }
  onCalculNbreJour(startDate, endDate) {
    // var debut = moment(startDate); //todays date
    // var fin = moment(endDate); //another date
    // var duration = moment.duration(fin.diff(debut));
    // var days = duration.asDays();
    // return Math.round(days);
  }
  onSubmit() {
    if (this.form.valid) {
      const form = this.form.getRawValue();
      this.missionService.reporter(form).subscribe(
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
  get option() { return this.form.get('options') as FormArray; }

}
