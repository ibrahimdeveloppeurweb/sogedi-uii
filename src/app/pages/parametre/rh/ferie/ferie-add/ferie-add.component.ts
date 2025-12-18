

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Annee } from '@core/models/setting/annee';
import { JourFerie } from '@core/models/setting/jour-ferie';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { JourFerieService } from '@core/services/setting/jour-ferie.service copy';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import moment from 'moment';

@Component({
  selector: 'app-ferie-add',
  templateUrl: './ferie-add.component.html',
  styleUrl: './ferie-add.component.scss'
})
export class FerieAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  jourFerie: JourFerie;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private jourFerieService: JourFerieService
  ) {
    this.edit = this.jourFerieService.edit;
    this.jourFerie = this.jourFerieService.getJourFerie();
    this.title = (!this.edit) ? 'Ajouter jour ferié' : 'Modifier le jour ferié ' + this.jourFerie.dateFormat;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.jourFerieService.getJourFerie()};
      this.form.patchValue({
        uuid: data.uuid,
        id: data.id,
        date: moment(data.date).format('YYYY-MM-DD'),
      });
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      date: [null, [Validators.required]],
    });
  }
  onOpenCalendar(container) {
    container.monthSelectHandler = (event: any): void => {
      container._store.dispatch(container._actions.select(event.date));
    };
    container.setViewMode('year');
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      this.jourFerieService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'FERIE_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'FERIE_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
}

