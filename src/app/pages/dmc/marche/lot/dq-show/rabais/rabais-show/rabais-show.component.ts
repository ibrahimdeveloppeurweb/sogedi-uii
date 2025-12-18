import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RabaisService } from '@core/services/dmc/rabais.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-rabais-show',
  templateUrl: './rabais-show.component.html',
  styleUrls: ['./rabais-show.component.scss']
})
export class RabaisShowComponent implements OnInit {
  rabais: any;
  title: string = "";
  // userSession = Globals.user;

  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  constructor(
    public router: Router,
    public modale: NgbActiveModal,
    private modalService: NgbModal,
    private rabaisService: RabaisService,
    private uploadService: FolderUploadService
  ) {
    this.rabais = this.rabaisService.getRabais();
    this.title = "Détails du rabais " + this.rabais.code;

    if (this.rabais.folder) {
      this.filesContent = this.uploadService.onLoadFiles(this.rabais.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  ngOnInit() { }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {}, (reason) => {});
  }

  onClose() {
    this.modale.close();
  }

}
