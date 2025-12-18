import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { Contrat } from '@core/models/rh/contrat';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ContratService } from '@core/services/rh/contrat.service';
import { ResiliationService } from '@core/services/rh/resiliation.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-contrat-resilie',
  templateUrl: './contrat-resilie.component.html',
  styleUrls: ['./contrat-resilie.component.scss']
})
export class ContratResilieComponent implements OnInit {

  title: string = '';
  contrat: Contrat;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    public router: Router,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private resiliationService: ResiliationService,
    private contratService: ContratService
  ) {
    this.contrat = this.contratService.getContrat();
    this.title = 'Résiliation de contrat ' + this.contrat.code + ' de ' + this.contrat.agent.nom ;
    this.newForm();
  }

  ngOnInit(): void {
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      contrat: [this.contrat.uuid],
      id: [null],
      date: [null, [Validators.required]],
      motif: [null, [Validators.required]]
    });
  }
 
  onSubmit(item) {
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.resiliationService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close(res.data);
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'RESILIATION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'RESILIATION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return ;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() {return this.form.controls;}

}
