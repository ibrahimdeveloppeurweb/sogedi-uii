import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Grade } from '@core/models/rh/grade';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GradeService } from '@core/services/rh/grade.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-grade-add',
  templateUrl: './grade-add.component.html',
  styleUrls: ['./grade-add.component.scss']
})
export class GradeAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  grade: Grade;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private gradeService: GradeService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.gradeService.edit;
    this.grade = this.gradeService.getGrade();
    this.title = (!this.edit) ? 'Ajouter une catégorie socio-professionnelle' : 'Modifier la catégorie socio-professionnelle ' + this.grade.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.gradeService.getGrade()};
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      // prime: [0, [Validators.required]],
    });
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.gradeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'GRADE_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'GRADE_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  get f() { return this.form.controls; }
}
