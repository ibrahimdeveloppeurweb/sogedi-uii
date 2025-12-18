import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Nature } from '@model/rh/nature';
import { FolderUploadService } from '@service/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@service/emitter.service';
import { Globals } from '@shared/utils/globals';
import { NatureService } from '@service/rh/nature.service';

@Component({
  selector: 'app-nature-add',
  templateUrl: './nature-add.component.html',
  styleUrls: ['./nature-add.component.scss']
})
export class NatureAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  nature: Nature;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private natureService: NatureService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.natureService.edit;
    this.nature = this.natureService.getNature();
    this.title = (!this.edit) ? 'Ajouter un nature' : 'Modifier le nature ' + this.nature.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.natureService.getNature()};
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]]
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
      this.natureService.add(data).subscribe(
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
