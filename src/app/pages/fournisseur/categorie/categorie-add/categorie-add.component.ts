import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Categorie } from '@core/models/tiers/categorie';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CategorieService } from '@core/services/tiers/categorie.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-categorie-add',
  templateUrl: './categorie-add.component.html',
  styleUrls: ['./categorie-add.component.scss']
})
export class CategorieAddComponent implements OnInit {

  title: string = '';
  categorie: Categorie;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;

  tiersTypeRow = [
    { label: 'FONCTIONNEMENT', value: 'FONCTIONNEMENT' },
    { label: 'MOD', value: 'MOD' }
  ];


  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private categorieService: CategorieService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.categorieService.edit;
    this.title = (!this.edit) ? 'Ajouter une catégorie' : 'Modifier la catégorie ';
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      type: [null],
    });
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.categorieService.getCategorie() };
      this.form.patchValue(data);
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.categorieService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'MARQUE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'MARQUE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() { return this.form.controls; }

}
