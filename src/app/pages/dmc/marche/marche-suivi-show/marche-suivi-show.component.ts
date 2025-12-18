import { Component, OnInit } from '@angular/core';
import { OptionMarcheService } from '@core/services/dmc/option-marche.service';
import { OptionPlanningMarcheService } from '@core/services/dmc/option-planning-marche.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { environment } from '@env/environment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-marche-suivi-show',
  templateUrl: './marche-suivi-show.component.html',
  styleUrls: ['./marche-suivi-show.component.scss']
})
export class MarcheSuiviShowComponent implements OnInit {


  title = '';
  controls: any;
  option: any;
  proof: any = null

  publicUrl = environment.publicUrl

  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  constructor(
    public modal: NgbActiveModal,
    private optionPlanningMarcheService: OptionPlanningMarcheService,
    private toastr: ToastrService,
    private uploadService: FolderUploadService,
    private optionMarcheService: OptionMarcheService
  ) {
    // this.controls = this.optionPlanningMarcheService.getOptionPlanningMarche()
    // this.option = this.optionPlanningMarcheService.getOptionPlanningMarche()
    this.option = this.optionMarcheService.getOption()
    // if (this.option) {
    //   this.filesContent = this.uploadService.onLoadFiles(this.option.folder)
    //   this.files = this.filesContent.files;
    //   this.inFiles = this.filesContent.inFiles;
    // }
    if (this.option) {
      this.files = this.option.folder ? this.option.folder.files : []
    }
    console.log(this.files)

    // if (this.controls) {
    //   let uuid = this.controls.value.uuid
    //   this.optionPlanningMarcheService.getSingle(uuid).subscribe((res) => {
    //     if (res) {
    //       this.option = res
    //       if (this.option.folder) {
    //         if (this.option.folder.files.length > 0) {
    //           this.proof = this.option.folder.files[this.option.folder.files.length - 1]
    //         } else {
    //           this.proof = this.option.folder.files[0]
    //         }
    //       }
    //     }
    //   })
    // }

    this.title = "Détails de la suivi"
  }

  ngOnInit(): void {
  }

  download(item) {
    let data = item
    console.log(data)
    if (data) {
      window.open(this.publicUrl + '/' + data.fullPath, "_blank");
    } else {
      this.toastr.warning('Aucun document téléchargeable disponible.', 'Attention', {
        progressBar: true,
        tapToDismiss: true,
        timeOut: 5000,
        easeTime: 2000
      })
    }
  }

  onClose() {
    this.modal.close();
  }
}
