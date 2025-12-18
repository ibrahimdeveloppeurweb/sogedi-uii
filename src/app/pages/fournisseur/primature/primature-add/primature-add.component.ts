import { Component, OnInit } from '@angular/core';
import { Primature } from '@core/models/tiers/primature';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@core/theme/shared/utils/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PrimatureService } from '@core/services/tiers/primature.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-primature-add',
  templateUrl: './primature-add.component.html',
  styleUrls: ['./primature-add.component.scss']
})
export class PrimatureAddComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  primature: Primature;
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
    private primatureService: PrimatureService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.primatureService.edit;
    this.primature = this.primatureService.getPrimature();
    this.newForm();
    this.title = (!this.edit) ? "Ajouter une primature" : "Modifier la primature " + this.primature.nom;
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      type: ['PRIMATURE'],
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
      const data = {...this.primatureService.getPrimature()};
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.primature.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.primature.file)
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
      this.primatureService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('primature');
            if (data) {
              this.emitter.emit({action: 'PRIMATURE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PRIMATURE_ADD', payload: res.data});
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
