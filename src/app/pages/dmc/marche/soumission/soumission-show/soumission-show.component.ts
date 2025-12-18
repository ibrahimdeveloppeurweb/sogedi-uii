import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Soumission } from '@core/models/dmc/soumission';
import { SoumissionService } from '@core/services/dmc/soumission.service';
// import { FolderUploadService } from '@core/services/folder-upload.service';

@Component({
  selector: 'app-soumission-show',
  templateUrl: './soumission-show.component.html',
  styleUrls: ['./soumission-show.component.scss']
})
export class SoumissionShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  soumission: Soumission;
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
  fichiers: any[] = []

  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  constructor(
    public modal: NgbActiveModal,
    private soumissionSerice: SoumissionService,
    // private uploadService: FolderUploadService,
  ) {
    this.soumission = this.soumissionSerice.getSoumission()
    this.title = 'Détail sur la soumission ' + this.soumission.numero

    if (this.soumission.folder) {
      this.fichiers = this.soumission.folder.files
      // this.filesContent = this.uploadService.onLoadFiles(this.soumission.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  ngOnInit() {
  }


  onClose() {
    this.modal.close();
  }

}
