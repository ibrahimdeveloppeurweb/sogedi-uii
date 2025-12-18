import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AbsenceMotif } from '@core/models/rh/absence-motif';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-absence-motif-add',
  templateUrl: './absence-motif-add.component.html',
  styleUrls: ['./absence-motif-add.component.scss']
})
export class AbsenceMotifAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  absenceMotif: AbsenceMotif;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private absenceMotifSerice: AbsenceMotifService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.absenceMotifSerice.edit;
    this.absenceMotif = this.absenceMotifSerice.getAbsenceMotif();
    // this.title = (!this.edit) ? 'Ajouter un grade' : 'Modifier le grade ' + this.grade.libelle;
    this.title = (!this.edit) ? 'Ajouter un motif d\'absence' : 'Modifier le motif d\'absence : ' + this.absenceMotif.libelle ;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.absenceMotifSerice.getAbsenceMotif()};
      this.form.patchValue(data);
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      jour: [null, [Validators.required]],
    });
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.absenceMotifSerice.add(data).subscribe(
        res => {
          if (res.status === 'success') {
              this.modal.close('new');           
              this.form.reset()
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

}
