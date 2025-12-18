import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { BailleurService } from '@core/services/tiers/bailleur.service';
import { Bailleur } from '@core/models/tiers/bailleur';
@Component({
  selector: 'app-bailleur-add',
  templateUrl: './bailleur-add.component.html',
  styleUrls: ['./bailleur-add.component.scss']
})
export class BailleurAddComponent implements OnInit {
  form: FormGroup;
  title: string = '';
  bailleur: Bailleur;
  edit: boolean = false
  submit: boolean = false;
  fileContent: any;
  file: any[] = [];
  inFile: any[] = [];
  filesContent: any;
  files: any[] = [];
  inFiles: any[] = [];
  required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private bailleurService: BailleurService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.bailleurService.edit;
    this.bailleur = this.bailleurService.getBailleur();
    this.newForm();
    this.title = (!this.edit) ? "Ajouter un bailleur" : "Modifier le bailleur " + this.bailleur.nom;
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      type: ['BAILLEUR'],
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
      const data = {...this.bailleurService.getBailleur()};
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.bailleur.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.bailleur.file)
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
      this.bailleurService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('bailleur');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'BAILLEUR_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'BAILLEUR_ADD', payload: res.data});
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
