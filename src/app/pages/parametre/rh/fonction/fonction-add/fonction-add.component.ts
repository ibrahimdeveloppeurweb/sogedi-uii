import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Fonction } from '@core/models/rh/fonction';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FonctionService } from '@core/services/rh/fonction.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-fonction-add',
  templateUrl: './fonction-add.component.html',
  styleUrls: ['./fonction-add.component.scss']
})
export class FonctionAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  fonction: Fonction;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private fonctionService: FonctionService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.fonctionService.edit;
    this.fonction = this.fonctionService.getFonction();
    this.title = (!this.edit) ? 'Ajouter une fonction' : 'Modifier la fonction : ' + this.fonction.libelle ;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.fonctionService.getFonction()};
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
    });
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.fonctionService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'FONCTION_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'FONCTION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
}
