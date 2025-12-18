import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NoteTraitementPlainteService } from '@core/services/plainte/note-traitement-plainte.service';

@Component({
  selector: 'app-file',
  templateUrl: './file.component.html',
  styleUrls: ['./file.component.scss']
})
export class FileComponent implements OnInit {
  note: any;
  date: any;
  file: any;
  detail: any;
  extension: any;
  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];
  publicUrl = environment.publicUrl;
  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  @ViewChild("option", { static: false }) previewOptions: ElementRef;
  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private noteService: NoteTraitementPlainteService
  ) {
    // this.note = this.noteService.getNote()
    console.log(this.note)
  }

  ngOnInit() {
  }
  showFile(file) {
    // this.noteService.setFile(file);
    // this.file = this.noteService.getFile();
    // this.noteService.setNote(this.note);
    this.modall(this.previewFiles, 'modal-basic-title', 'xl', true, 'static');
  }
  modall(component, type, size, center, backdrop, style?) {
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }).result.then(result => { }, reason => { }
      );
  }
  getFileInitPreview(file) {
    const fileType = file.mimeType;
    if (
      fileType == 'image/png' ||
      fileType == 'image/x-png' ||
      fileType == 'image/pjpeg' ||
      fileType == 'image/jpg' ||
      fileType == 'image/jpeg' ||
      fileType == 'image/gif'
    ) {
      return this.publicUrl + '/' + file.fullPath
    }
    else if (fileType == 'application/pdf') {
      return 'assets/images/pdf.png'
    }
    else if (
      fileType == 'application/msword' ||
      fileType == 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ) {
      return 'assets/images/docs.png'
    }
    else if (
      fileType == 'application/excel' ||
      fileType == 'application/msexcel' ||
      fileType == 'application/x-msexcel' ||
      fileType == 'application/x-ms-excel' ||
      fileType == 'application/x-excel' ||
      fileType == 'application/x-dos_ms_excel' ||
      fileType == 'application/xls' ||
      fileType == 'application/x-xls' ||
      fileType == 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
      fileType == 'application/vnd.ms-excel') {
      return 'assets/images/xlsx.png'
    } else {
      return 'assets/images/document.png'
    }
  }
  onClose() {
    this.modal.close('ferme');
  }
}
