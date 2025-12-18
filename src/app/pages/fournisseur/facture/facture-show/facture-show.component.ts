import { FormGroup } from '@angular/forms';
import { Facture } from '@core/models/tiers/facture';
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FactureService } from '@core/services/tiers/facture.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-facture-show',
  templateUrl: './facture-show.component.html',
  styleUrls: ['./facture-show.component.scss']
})
export class FactureShowComponent implements OnInit {
  form: FormGroup;
  facture: Facture;
  fileContent: any;
  filesContent: any;
  title: string = '';
  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];

  constructor(
    public modal: NgbActiveModal,
    private factureService: FactureService,
    private uploadService: FolderUploadService
  ) {
    this.facture = this.factureService.getFacture();
    this.title = 'Détail de la facture ' + this.facture.libelle

    this.filesContent = this.uploadService.onLoadFiles(this.facture.folder);
    this.files = this.filesContent.files;
    this.inFiles = this.filesContent.inFiles;
  }

  ngOnInit() {
  }

  onClose() {
    this.modal.close();
  }
}
