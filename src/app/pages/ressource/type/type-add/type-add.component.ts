import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Type } from '@core/models/ressource/type';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { TypeRessourceService } from '@core/services/ressource/type-ressource.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-type-add',
  templateUrl: './type-add.component.html',
  styleUrl: './type-add.component.scss'
})
export class TypeAddComponent implements OnInit {
  title: string = '';
  type: Type;
  form: FormGroup; 
  edit: boolean = false;
  submit: boolean = false;
  validation = GlobalComponent.validation;
  civilityRow = [];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private typeService: TypeRessourceService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.typeService.edit;
    this.type = this.typeService.getType();
    this.title = (!this.edit) ? 'Ajouter une type' : 'Modifier la type: ' + this.type.libelle;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.typeService.getType() };
      this.form.patchValue(data);
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.typeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('ferme');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'TYPE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'TYPE_ADD', payload: res.data });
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
