import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Marche } from '@core/models/dmc/marche';
import { MarcheService } from '@core/services/dmc/marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-marche-document',
  templateUrl: './marche-document.component.html',
  styleUrls: ['./marche-document.component.scss']
})
export class MarcheDocumentComponent implements OnInit {

  marche: Marche;
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileExiste: any;
  @Input() fileName: string;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private route: ActivatedRoute,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private marcheService: MarcheService
  ) {
    this.fileExiste = this.uploadService.getDataFolderUpload();
    this.marche = this.marcheService.getMarche();
    this.fileName = this.marcheService.getFileName();
    // this.title = (!this.edit) ? "Ajouter un programme" : "Modifier le programme " + this.programme.libelle;

    if (this.fileName === "lettre") {
      this.title = "Ajouter la lettre d'annonce"
    } else if (this.fileName === "dao") {
      this.title = "Ajouter le DAO physique"
    } else {
      this.title = "Ajouter un fichier" ;
    }
    this.newForm();
  }

  ngOnInit(): void {
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [this.marche.uuid],
      action: ['UPLOAD'],
      id: [null]
    });
  }

  onSubmit() {
    this.fileExiste = this.uploadService.getDataFolderUpload();
    this.submit = true;
    if (this.form.valid && this.fileExiste) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(form, files);
      this.marcheService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('MARCHE_ADD');
            this.modal.dismiss();
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'MARCHE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'MARCHE_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      Swal.fire(
        'Attention !',
        'Aucun document n\'a été joint!',
        'warning'
      );
      return;
    }
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}

}
