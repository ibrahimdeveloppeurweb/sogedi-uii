import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DiplomeSelection } from '@core/models/dmc/diplome-selection';
import { DiplomeSelectionService } from '@core/services/dmc/diplome-selection.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-diplome-selection-add',
  templateUrl: './diplome-selection-add.component.html',
  styleUrls: ['./diplome-selection-add.component.scss']
})
export class DiplomeSelectionAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  diplome: DiplomeSelection;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private diplomeService: DiplomeSelectionService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.diplomeService.edit;
    this.diplome = this.diplomeService.getDiplome();
    this.title = (!this.edit) ? 'Ajouter un diplôme de selection' : 'Modifier le diplôme de selection : ' + this.diplome.libelle ;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.diplomeService.getDiplome()};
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
      this.diplomeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'DIPLOME_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'DIPLOME_ADD', payload: res.data});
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
