import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Annee } from '@core/models/setting/annee';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-annee-add',
  templateUrl: './annee-add.component.html',
  styleUrls: ['./annee-add.component.scss']
})
export class AnneeAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  annee: Annee;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private anneeService: AnneeService
  ) {
    this.edit = this.anneeService.edit;
    this.annee = this.anneeService.getAnnee();
    this.title = (!this.edit) ? 'Ajouter un année' : 'Modifier le année ' + this.annee.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.anneeService.getAnnee()};
      this.form.patchValue(data);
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
      this.anneeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'ANNEE_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'ANNEE_ADD', payload: res.data});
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
