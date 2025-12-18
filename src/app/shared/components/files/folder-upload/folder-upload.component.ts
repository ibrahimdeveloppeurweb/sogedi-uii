import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';


declare var $: any;

@Component({
  selector: 'app-folder-upload',
  templateUrl: './folder-upload.component.html',
  styleUrls: ['./folder-upload.component.scss']
})
export class FolderUploadComponent implements OnInit {
  @Output() save: EventEmitter<any> = new EventEmitter();

  @Input() filesUploaded: [];
  @Input() files:any[] = [];
  @Input() inFiles:any[] = [];
  @Input() multiple: boolean = true;
  @Input() isAdd: boolean = true;
  @Input() placeholder: string
  @Input() label: string
  @Input() name: string
  @Input() readOnly: boolean = false;

  @Input() showCaption: boolean = false;
  @Input() extensions = ['jpg', 'png', 'gif', 'svg', 'jpeg', 'docx', 'xls', 'xlsx', 'csv', 'pdf'];
  public filesList = [];
  public filesListWithName = [];
  public filesListWithNamePush = [];
  fileName: any;
  FileAdd = [];
  folderForm: FormGroup;
  selectedFiles: FileList[] = [];
  fileContent: any;
  showDel: boolean = true;

  constructor(
    private fb: FormBuilder,
    private folderUploadServive: FolderUploadService
  ) {
    this.folderForm = this.fb.group({
      fileName: ['', [Validators.required]],
      file: ['', [Validators.required]]
    })
    this.fileContent = this.folderUploadServive.getDataFolderUpload()
    if (this.multiple == null || this.multiple == undefined || this.multiple === true) {
      this.multiple = true
    } else {
      this.multiple = false;
    }
  }

  ngOnInit() {
    if (this.files.length > 0) {
      this.showDel = false;
      $('.kv-file-remove').css("display", "none");
      this.__onFileUpload();
    } else {
      this.showDel = true
      if (this.isAdd === true) {
        $('.kv-file-remove').css("display", "revert");
      } else {
        $('.kv-file-remove').css("display", "none");
      }
      this.__onFileUpload();
    }
    if (this.readOnly) {
      this.showDel = false;
      $('.kv-file-remove').css("display", "none");
      this.__onFileUpload();
    }
  }
  __onFileUpload() {
    $("#input-id").fileinput({
      // theme: "explorer",
      language: 'fr',
      uploadUrl: "deleted",
      showPreview: true,
      showUpload: false,
      showRemove: false,
      removeIcon: '<i class="ri-delete-bin-6-line"></i>',
      removeClass: 'btn btn-danger btn-icon rounded-3',
      showBrowse: false,
      deleteUrl: true,
      showCaption: this.showCaption,
      dropZoneTitle: `<small>Glissez et déposez les fichiers ici <br>Taille de fichiers acceptés: <b class="text-uppercase">${this.extensions}</b>, Taille maximun de fichier à télécharger (<b>3 GB</b>)</small>`,
      dropZoneClickTitle: " <br><small>(ou cliquez pour sélectionner le fichier)</small>",
      fileActionSettings: {
        showRemove: true,
        showUpload: false,
        showDrag: false,
        showCaption: false,
        removeClass: 'btn btn-danger btn-sm rounded-3',
        removeIcon: '<i class="ri-delete-bin-6-line"></i>',
        zoomIcon: '<i class="ri-zoom-in-line"></i>',
        zoomClass: 'btn btn-primary btn-sm rounded-3',
        rotateIcon: '<i class="ri-restart-line"></i>',
        rotateClass: 'btn btn-info btn-sm rounded-3',
      },
      maxFileSize: 1000000,
      initialPreviewAsData: true,
      initialPreview: this.inFiles,
      initialPreviewConfig: this.files,
      overwriteInitial: true,
    }).on("filepredelete", function (event, key, jqXHR, data) {
    });
    $('.fileinput-remove').css("display", "none");
    $('.fileinput-remove').css("background-color", "#f83245");
    $('.fileinput-remove').css("margin-right", "1%");
    $('#input-id').on('filezoomhidden', function () {
      // $("#body").addClass("modal-open");
    });
    $('#input-id').on('fileremoved', function (event, id, index) {
      var filesss = $('#input-id').fileinput('getFileList');
      return filesss;
    });
    $('#input-id').on('filepreremove', function (event, id, index) {
      var filesss = $('#input-id-file').fileinput('getFileList');
      if (filesss.length > 0) {
        this.fileContent = filesss
      } else {
        this.fileContent = undefined
      }
      return this.fileContent = undefined;
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0] ? event.target.files[0] : null;
    const type = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'application/pdf',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    const maxSize = 3000; //En méga
    if ((file.size / 1024 / 1024) > maxSize) {
      Swal.fire(
        'Attention !',
        'Ce fichier a une taille supérieur à 3GB !',
        'warning'
      );
      this.f['file'].setValue(null);
      return;
    }
    this.uploadFiles(event);
  }
  uploadFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      // this.selectedFiles.forEach(element => this.filesList.push(element))
      this.filesList.push(this.selectedFiles[0]);
      this.fileName = this.selectedFiles[0];
    }
  }
  sauvegarderFolder() {
    this.folderUploadServive.setDataForFolderUpload(null)
    this.filesListWithNamePush = [];
    this.filesList = $('#input-id').fileinput('getFileList');
    if (this.filesList.length != 0) {
      this.filesListWithName.forEach((itemsWitnName) => {
        this.filesList.forEach((items) => {
          if (itemsWitnName.file == items) {
            this.filesListWithNamePush.push(itemsWitnName)
          }
        })
      });
      this.folderUploadServive.setDataForFolderUpload(this.filesListWithNamePush);
      this.fileContent = this.folderUploadServive.getDataFolderUpload();
      console.log(this.fileContent)
    } else {
      this.folderUploadServive.setDataForFolderUpload('');
    }
    this.save.emit();
  }
  addFiles() {
    if (this.multiple) {
      const data = {
        name: (this.name) ? this.name : this.folderForm.get('fileName').value,
        file: this.selectedFiles[0]
      }
      this.filesListWithName.push(data);
      $('#input-id').fileinput('getFileList')
      this.__onFileUpload();
      $('.file-drop-zone-title').css('display', 'none')
      $('#input-id').fileinput('readFiles', this.selectedFiles);
      this.folderForm.reset()
      this.fileName = '';
    } else {
      if (this.filesListWithName.length == 0) {
        const data = {
          name: this.folderForm.get('fileName').value,
          file: this.selectedFiles[0]
        }
        this.filesListWithName.push(data);
        $('#input-id').fileinput('getFileList')
        this.__onFileUpload();
        $('.file-drop-zone-title').css('display', 'none')
        $('#input-id').fileinput('readFiles', this.selectedFiles);
        this.folderForm.reset()
        this.fileName = '';
      } else {
        this.filesListWithName = [];
        Swal.fire(
          'Attention !',
          'Vous ne pouvez télécharger qu\'un seul fichier!',
          'warning'
        );
      }
    }
  }

  get f() { return this.folderForm.controls; }
}
