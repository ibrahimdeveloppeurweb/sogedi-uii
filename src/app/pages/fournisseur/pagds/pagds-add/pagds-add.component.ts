import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PagdsService } from '@core/services/tiers/pagds.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Pagds } from '@core/models/tiers/pagds';

@Component({
  selector: 'app-pagds-add',
  templateUrl: './pagds-add.component.html',
  styleUrls: ['./pagds-add.component.scss']
})
export class PagdsAddComponent implements OnInit {
  form: FormGroup;
  title: string = '';
  pagds: Pagds;
  edit: boolean = false
  submit: boolean = false;
  fileContent: any;
  file: any[] = [];
  inFile: any[] = [];
  filesContent: any;
  files: any[] = [];
  inFiles: any[] = [];
  // required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private pagdsService: PagdsService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.pagdsService.edit;
    this.pagds = this.pagdsService.getPagds();
    this.newForm();
    this.title = (!this.edit) ? "Ajouter un PAGDS" : "Modifier le PAGDS " + this.pagds.nom;
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      type: ['PAGDS'],
      nom: [null, [Validators.required]],
      contact: [null, [Validators.required]],
      email: [null, [Validators.required]],
      adresse: [null],
      fax: [null],
      responsable: [null, [Validators.required]],
      contactResp: [null, [Validators.required]],
      emailResp: [null, [Validators.required]],
      ncc: [null],
      nrc: [null]
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.pagdsService.getPagds()};
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.pagds.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.pagds.file)
      this.file = this.fileContent.file;
      this.inFile = this.fileContent.inFile;
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.pagdsService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('pagds');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PAGDS_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PAGDS_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else {
      return;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f(): any { return this.form.controls; }
}
