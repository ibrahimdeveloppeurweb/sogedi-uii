import { Component, OnInit } from '@angular/core';
import { Auditeur } from '@core/models/tiers/auditeur';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AuditeurService } from '@core/services/tiers/auditeur.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-auditeur-add',
  templateUrl: './auditeur-add.component.html',
  styleUrls: ['./auditeur-add.component.scss']
})
export class AuditeurAddComponent implements OnInit {
  form: FormGroup;
  title: string = '';
  auditeur: Auditeur;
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
    private auditeurService: AuditeurService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.auditeurService.edit;
    this.auditeur = this.auditeurService.getAuditeur();
    this.newForm();
    this.title = (!this.edit) ? "Ajouter un auditeur" : "Modifier l'auditeur " + this.auditeur.nom;
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      type: ['AUDITEUR'],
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
      const data = {...this.auditeurService.getAuditeur()};
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.auditeur.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.auditeur.file)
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
      this.auditeurService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('auditeur');
            if (data) {
              this.emitter.emit({action: 'AUDITEUR_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'AUDITEUR_ADD', payload: res.data});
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
