import { FormBuilder, FormGroup } from '@angular/forms';
import { Component, Input, OnInit } from '@angular/core';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
declare var $: any;

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent implements OnInit {
  @Input() file: any[] = [];
  @Input() inFile: any[] = [];
  @Input() title: string = '';
  @Input() showBrowse: boolean = true;
  @Input() showRemove: boolean = true;
  @Input() showCaption: boolean = true;
  @Input() extensions = ['jpg', 'png', 'gif', 'svg', 'jpeg', 'docx', 'xls', 'xlsx', 'csv', 'pdf'];
  edit: boolean = false;
  folderForm: FormGroup;
  public filesList = [];
  selectedFiles: FileList[];
  fileContent: any;

  constructor(private fb: FormBuilder,
    private folderUploadServive: FolderUploadService) {
    this.folderForm = this.fb.group({
      file: ''
    });
    this.fileContent = this.folderUploadServive.getDataFileUpload();
  }

  ngOnInit() {
    if (this.edit == false) {
      $("#input-id-file").fileinput({
        language: 'fr',
        uploadUrl: "deleted",
        showClose: false,
        showPreview: true,
        showUpload: false,
        showCaption: this.showCaption,
        showRemove: this.showRemove,
        removeIcon: '<i class="ri-delete-bin-6-line"></i>',
        removeClass: 'btn btn-danger btn-icon rounded-3',
        removeLabel:'',
        showBrowse: this.showBrowse,
        browseClass: 'btn btn-primary rounded-3',
        browseIcon: '<i class="ri-upload-line"></i>',
        browseLabel: 'Charger',
        allowedFileExtensions: this.extensions,
        deleteUrl: '',
        dropZoneTitle: `<small>Glissez et déposez les fichiers ici <br>Type et taille de fichiers acceptés: <b class="text-uppercase">${this.extensions}</b> (<b>100 Mo</b>)</small>`,
        dropZoneClickTitle: " <br><small>(ou cliquez pour sélectionner le fichier)</small>",
        fileActionSettings: {
          showDrag: false,
          showUpload: false,
          showCaption: false,
          removeClass: 'btn btn-danger btn-sm rounded-3',
          removeIcon: '<i class="ri-delete-bin-6-line"></i>',
          zoomIcon: '<i class="ri-zoom-in-line"></i>',
          zoomClass: 'btn btn-primary btn-sm rounded-3',
          rotateIcon: '<i class="ri-restart-line"></i>',
          rotateClass: 'btn btn-info btn-sm rounded-3',
        },
        maxFileSize: 100000,
        initialPreviewAsData: true,
        initialPreview: this.inFile,
        initialPreviewConfig: this.file,
      });
      $('.fileinput-remove').css("background-color", "#f83245");
      $('.fileinput-remove').css("margin-right", "1%");
      $('#input-id-file').on('filezoomhidden', function () {
        $("#body").addClass("modal-open");
      });

      $("#input-id-file").on('fileremoved', (event, id, index) => {
        var filesss = $("#input-id-file").fileinput('getFileList');

        if (filesss.length > 0) {
          this.fileContent = filesss;
          this.folderUploadServive.setDataForFileUpload(filesss[0]);
          this.fileContent = this.folderUploadServive.getDataFileUpload();
        } else {
          this.fileContent = undefined;
          this.folderUploadServive.setDataForFileUpload('');
        }
        return this.fileContent = undefined;
      });
    }
  }

  sauvegarderFile(event: any) {
    this.folderUploadServive.setDataForFileUpload(null);
    this.filesList = event.target.files;
    if (this.filesList.length != 0) {
      this.folderUploadServive.setDataForFileUpload(this.filesList[0]);
      this.fileContent = this.folderUploadServive.getDataFileUpload();
    } else {
      this.folderUploadServive.setDataForFileUpload('');
    }
  }
}
