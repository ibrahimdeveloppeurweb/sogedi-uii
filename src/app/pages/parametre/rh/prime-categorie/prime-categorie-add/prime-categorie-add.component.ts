

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Prime } from '@core/models/rh/prime';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CategoryPrimeService } from '@core/services/rh/categorie-prime.service';
import { PrimeService } from '@core/services/rh/prime.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';


@Component({
  selector: 'app-prime-categorie-add',
  templateUrl: './prime-categorie-add.component.html',
  styleUrl: './prime-categorie-add.component.scss'
})
export class PrimeCategorieAddComponent {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  categories = [
    { label: 'Directeur', value: 'DIRECTEUR' },
    { label: 'Chef de projet', value: 'CHEF PROJET' },
    { label: 'Chef de service', value: 'CHEF SERVICE' },
    { label: 'Chauffeur', value: 'CHAUFFEUR' },
    { label: 'Participant externe', value: 'PARTICIPANT EXTERNE' },    
  ];
  categorie: any;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private categoryPrimeService: CategoryPrimeService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.categoryPrimeService.edit;
    this.categorie = this.categoryPrimeService.getCategory();
    this.title = (!this.edit) ? 'Ajouter une categorie  ' : 'Modifier la categorie  ' + this.categorie.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.categoryPrimeService.getCategory()};
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      libelle: [null, [Validators.required]],
    });
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.categoryPrimeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PRIME_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'PRIME_UPDATED', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  get f() { return this.form.controls; }
}

