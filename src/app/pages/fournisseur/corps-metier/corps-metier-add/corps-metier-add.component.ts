import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CorpsMetier } from '@core/models/tiers/corps-metier';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CorpsMetierService } from '@core/services/tiers/corps-metier.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-corps-metier-add',
  templateUrl: './corps-metier-add.component.html',
  styleUrls: ['./corps-metier-add.component.scss']
})
export class CorpsMetierAddComponent implements OnInit {


  title: string = '';
  corpsMetier: CorpsMetier;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private corpsMetierService: CorpsMetierService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.corpsMetierService.edit;
    this.title = (!this.edit) ? 'Ajouter un corps de métier' : 'Modifier le corps de métier';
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
      const data = { ...this.corpsMetierService.getCorpsMetier() };
      this.form.patchValue(data);
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.corpsMetierService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'MARQUE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'MARQUE_ADD', payload: res.data });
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
