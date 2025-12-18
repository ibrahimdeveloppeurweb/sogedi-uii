import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Qualification } from '@core/models/tiers/instructions/qualification';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { QualifiactionService } from '@core/services/tiers/instructions/qualifiaction.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { QualifiactionComponent } from '../qualifiaction/qualifiaction.component';

@Component({
  selector: 'app-uploads',
  templateUrl: './uploads.component.html',
  styleUrls: ['./uploads.component.scss']
})
export class UploadsComponent implements OnInit {

  submit: boolean = false
  selectedFiles: FileList[];
  public filesList = [];
  fileSoumissionLettreName: any
  soumissionLettreForm: FormGroup
  qualifications: Qualification[]

  constructor(
    public router: Router,
    private formBuild: FormBuilder,
    private modalService: NgbModal,
    private uploadService: FolderUploadService,
    private qualificationService: QualifiactionService
  ) {
    this.newForm
  }

  ngOnInit(): void {
  }

  downloadFile(){
  }

  uploadSoumissionLettreFiles(files?){
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      this.selectedFiles.forEach(element => {
        if (this.filesList.length != 0) {
          this.filesList = this.filesList.filter((file) => file.name !== "Soumission lettre")
        }
        this.filesList.push({
          'name': 'Soumission lettre',
          'file': element
        })
      })
      this.fileSoumissionLettreName = this.selectedFiles[0];
    }
  }

  newForm(){
    this.soumissionLettreForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      soumissionLettre: [null]
    })
  }

  onSubmitSoumissionLettre(){
    this.submit = true;
    if (this.soumissionLettreForm.valid) {
      const data = this.soumissionLettreForm.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
    }
  }

  personnel(){}

  qualification(){
    this.modalService.dismissAll();
    this.qualificationService.edit = false;
    this.modal(QualifiactionComponent, 'modal-basic-title', 'xl', true, 'static', 'full-screen')
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if(result == 'new') {
        // this.qualificationService.getList().subscribe(res => { return this.qualifications = res; }, error => {});
      }
    }, (reason) => {});
  }

  get f() { return this.soumissionLettreForm.controls; }

}
