import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Os } from '@core/models/dmc/os';
import { OsService } from '@core/services/dmc/os.service';

@Component({
  selector: 'app-os-show',
  templateUrl: './os-show.component.html',
  styleUrls: ['./os-show.component.scss']
})
export class OsShowComponent implements OnInit {

  form: FormGroup;
  title: string = '';
  os: Os;
  fichiers: any[] = []
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  contratM: ContratMarche

  constructor(
    public modal: NgbActiveModal,
    private osService: OsService,
    private uploadService: FolderUploadService,
    private contratMarcheService: ContratMarcheService
  ) {
    this.os = this.osService.getOs()
    console.log('this.os', this.os)
    this.title = 'Détail sur l\'OS ' + this.os.code

    if (this.os.folder) {
      this.fichiers = this.os.folder.files
      this.filesContent = this.uploadService.onLoadFiles(this.os.folder)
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
