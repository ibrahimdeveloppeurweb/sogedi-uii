import { Location } from '@angular/common';
import { environment } from '@env/environment';
import { ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { ThemeOptions } from '@appRoot/theme-options';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Message } from '@core/models/plainte/message';
import { Plainte } from '@core/models/plainte/plainte';
// import { Globals } from '@appRoot/theme/shared/utils/globals';
import { FilterService } from '@core/services/other/filter.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { PlainteService } from '@core/services/plainte/plainte.service';
import { PlainteAddComponent } from '../plainte-add/plainte-add.component';
import { QualificationAddComponent } from '../qualification-add/qualification-add.component';
import { NoteTraitementPlainteService } from '@core/services/plainte/note-traitement-plainte.service';
import { NoteTraitementAddComponent } from '../note-traitement/note-traitement-add/note-traitement-add.component';

@Component({
  selector: 'app-plainte-show',
  templateUrl: './plainte-show.component.html',
  styleUrls: ['./plainte-show.component.scss']
})
export class PlainteShowComponent implements OnInit {

  // userSession = Globals.user;
  plainte: Plainte;
  messages: Message[];

  filter: any;
  notes: any[] = [];
  uuid: any = '';
  title: string = '';
  type: any = 'PLAINTE';
  viewFilter = false;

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
    // public globals: ThemeOptions,
    public route: ActivatedRoute,
    private _location: Location,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private plainteService: PlainteService,
    private permissionsService: NgxPermissionsService,
    private noteService: NoteTraitementPlainteService

  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    // this.uuid = this.route.snapshot.params.id;
    // this.plainteService.uuid = this.route.snapshot.params.id;
    this.onChangeLoad(this.type)
  }

  ngOnInit(): void {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'PLAINTE_UPDATED' || data.action === 'PLAINTE_QUALIFACTION') {
        this.plainte = data.payload;
      }
    });
  }
  onViewFilter(bool, type?) {
    this.viewFilter = bool;
    if (type == 'PLAINTE') {
      this.type = 'PLAINTE'
      this.onChangeLoad(this.type)
    }
    if (type == 'NOTE') {
      this.type = 'NOTE'
      this.onChangeLoad(this.type)
    }
  }
  onChangeLoad(type): void {
    // if (type === 'PLAINTE') {
    //   if (!this.plainte) {
    //     this.plainteService.getSingle(this.route.snapshot.params.id).subscribe((res: any) => {

    //       if (res) { return this.plainte = res; }
    //     });
    //   }
    // } else if (type === 'NOTE') {
    //   this.noteService.getList(this.route.snapshot.params.id).subscribe((res: any) => {
    //     this.notes = res.data;
    //   });
    // }
  }
  onFilter($event) {
    this.filterService.type = this.type;
    this.filter = null;
    this.filterService.filter($event, "plainte/plainte", this.plainte).subscribe(
      res => {
        this.filter = this.filterService.filter;
      },
      err => { }
    );
  }
  add() {
    this.plainteService.edit = false;
    this.modal(NoteTraitementAddComponent, 'modal-basic-title', 'lg', true, 'static');
  }
  edit(item) {
    this.plainteService.edit = true;
    this.plainteService.setPlainte(item);
    this.modal(PlainteAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  qualifier(item) {
    this.modalService.dismissAll();
    this.plainteService.setPlainte(item);
    this.modal(QualificationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  printer(row): void {
    // this.plainteService.getPrinter("SHOW", this.userSession.uuid, row.uuid);
  }
  cloturer(item) {
    // Swal.fire({
    //   title: "Motif de clôture ",
    //   input: "textarea",
    //   inputAttributes: {
    //     autocapitalize: "off",
    //     placeholder: "Veuillez être préciser le motif de votre refus"
    //   },
    //   showCancelButton: true,
    //   cancelButtonText: "Annuler",
    //   confirmButtonText: '<i class="fas fa-close"></i> Cloturer',
    //   confirmButtonColor: "green",
    //   preConfirm: motif => { },
    //   allowOutsideClick: () => !Swal.isLoading()
    // }).then((result: any) => {
    //   if (result.value) {
    //     const data = {
    //       motif: result.value,
    //       uuid: item.uuid
    //     };
    //     this.plainteService.cloturer(data).subscribe((res: any) => {
    //       if (res) {
    //         this.plainte = res.data
    //         return this.plainte
    //       }
    //     });
    //   }
    // });
  }
  showFile(file) {
    // this.plainteService.setFile(file);
    // this.file = this.plainteService.getFile();
    this.plainteService.setPlainte(this.plainte);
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
  modal(component, type, size, center, backdrop, style?) {
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(result => {
      }, reason => { }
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
  back() { this._location.back(); }
}
