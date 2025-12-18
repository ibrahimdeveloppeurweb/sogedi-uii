import {
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
// import { Globals } from '@appRoot/theme/shared/utils/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PlainteService } from '@core/services/plainte/plainte.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NoteTraitementPlainteService } from '@core/services/plainte/note-traitement-plainte.service';

@Component({
  selector: 'app-note-traitement-add',
  templateUrl: './note-traitement-add.component.html',
  styleUrls: ['./note-traitement-add.component.scss']
})


export class NoteTraitementAddComponent implements OnInit {
  title = null;
  type = '';
  edit: boolean = false;
  activity: any;
  prospect: any;
  form: FormGroup;
  submit = false;
  // required = Globals.required;
  // config: AngularEditorConfig = {
  //   editable: true,
  //   spellcheck: true,
  //   height: '15rem',
  //   minHeight: '5rem',
  //   placeholder: 'Entrer le text ici...',
  //   translate: 'no',
  //   defaultFontName: 'Arial',
  //   customClasses: [
  //     {
  //       name: "quote",
  //       class: "quote",
  //     },
  //     {
  //       name: 'redText',
  //       class: 'redText'
  //     },
  //     {
  //       name: "titleText",
  //       class: "titleText",
  //       tag: "h1",
  //     },
  //   ]
  // };
  files: any[] = [];
  inFiles: any[] = [];
  constructor(
    public modal: NgbActiveModal,
    public toastr: ToastrService,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private plainteService: PlainteService,
    private uploadService: FolderUploadService,
    private noteTraitementPlainteService: NoteTraitementPlainteService
  ) {
    this.title = 'Ajouter une nouvelle note';
    this.newForm()
  }

  ngOnInit(): void {
  }

  newForm(){
    this.form = this.formBuild.group({
      uuid: [null],
      plainte: [this.plainteService.uuid],
      objet: [null, [Validators.required]],
      description: [null, [Validators.required]],
    })
  }
  onSubmit() {
    this.submit = true;
    this.emitter.loading();
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, null);
      this.noteTraitementPlainteService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'NOTE_TRAITEMENT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'NOTE_TRAITEMENT_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  toast(msg, title, type): void {
    if (type === 'info') {
      this.toastr.info(msg, title);
    } else if (type === 'success') {
      this.toastr.success(msg, title);
    } else if (type === 'warning') {
      this.toastr.warning(msg, title);
    } else if (type === 'error') {
      this.toastr.error(msg, title);
    }
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  onReset() {
    this.form.reset()
  }
  get f(): any { return this.form.controls; }
}
