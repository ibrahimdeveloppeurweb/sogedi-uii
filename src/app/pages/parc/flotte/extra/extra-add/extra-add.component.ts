import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { Extra } from '@core/models/parc-auto/extra';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ExtraService } from '@core/services/parc-auto/extra.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-extra-add',
  templateUrl: './extra-add.component.html',
  styleUrls: ['./extra-add.component.scss']
})
export class ExtraAddComponent implements OnInit {

  title: string = '';
  extra: Extra;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  validation = GlobalComponent.validation;
  civilityRow = [];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private extraService: ExtraService
  ) {
    this.edit = this.extraService.edit;
    this.extra = this.extraService.getExtra();
    this.title = (!this.edit) ? 'Ajouter un extra ' : 'Modifier l\'extra' ;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      kilometrage: [null],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.extraService.getExtra() };
      this.form.patchValue(data);
    }
  }
  onSubmit() {

  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }

}
