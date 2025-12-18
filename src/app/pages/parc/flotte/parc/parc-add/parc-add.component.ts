import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Parc } from '@core/models/parc-auto/parc';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ParcService } from '@core/services/parc-auto/parc.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-parc-add',
  templateUrl: './parc-add.component.html',
  styleUrl: './parc-add.component.scss'
})
export class ParcAddComponent implements OnInit {
   title: string = 'Ajouter un parc';
  parc: Parc;
  form: FormGroup;
  edit: boolean = false;
  loading:boolean = false;
  submit: boolean = false;
  civilityRow = [];
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
@Input() modalRefData: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private parcService: ParcService,
    private uploadService: FolderUploadService
  ) {
  }

  ngOnInit(){
    this.newForm();
    this.edit = this.modalRefData?.edit;
      this.parc = this.modalRefData?.parc;
      if (this.edit && this.parc && this.parc.uuid) {
        this.title = `Modifier le parc: ${this.parc.libelle}`;
        this.editForm(); 
      
      }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      ville: [null, [Validators.required]],
      commune: [null]
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.parc};
      this.form.patchValue(data);
      console.log(data)
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.parcService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.emitter.emit({action: 'PARC_ADD', payload: res.data});
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else { return; }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {
    return this.form.controls;
  }

}
