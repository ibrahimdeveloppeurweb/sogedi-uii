import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Marche } from '@core/models/dmc/marche';
import { Publication } from '@core/models/dmc/publication';
import { MarcheService } from '@core/services/dmc/marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';

@Component({
  selector: 'app-marche-publication',
  templateUrl: './marche-publication.component.html',
  styleUrls: ['./marche-publication.component.scss']
})
export class MarchePublicationComponent implements OnInit {


  form: FormGroup;
  title: string = '';
  publication : Publication
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  marche: Marche;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private marcheService: MarcheService,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.marcheService.edit;
    this.marche = this.marcheService.getMarche();
    this.title = (!this.edit) ? "Ajouter la date de publication" : "Modifier la date de publication"
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onSubmit() {
    // this.f.uuid.setValue(this.marche.uuid);
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.marcheService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PUBLICATION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PUBLICATION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid:  [this.marche.uuid, [Validators.required]],
      dateL:  [null, [Validators.required]],
      heureL: [null, [Validators.required]],
      dateC:  [null, [Validators.required]],
      heureC: [null, [Validators.required]],
      action:  ['LANCEMENT', [Validators.required]]
    })
  }

  editForm() {
    if (this.edit) {
      const data = {...this.marcheService.getMarche()};
      // data.dateL = DateHelperService.getFormatFrenchDateTime(data.dateL);
      // data.heureL = DateHelperService.getFormatFrenchTime(data.heureL);
      // this.form.patchValue(data);
      // this.f.action.setValue('LANCEMENT')
    }
  }

  get f() {
    return this.form.controls;
  }

}
