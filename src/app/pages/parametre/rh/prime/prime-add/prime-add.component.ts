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
  selector: 'app-prime-add',
  templateUrl: './prime-add.component.html',
  styleUrl: './prime-add.component.scss'
})
export class PrimeAddComponent {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  categories : any[]  = [];
  prime: Prime;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private primeService: PrimeService,
    private uploadService: FolderUploadService,
    private categoryPrimeService: CategoryPrimeService
  ) {
    this.edit = this.primeService.edit;
    this.prime = this.primeService.getPrime();
    this.title = (!this.edit) ? 'Ajouter une prime de mission' : 'Modifier la prime de mission ' + this.prime?.niveau?.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
     this.loadCategorie();
  }

  loadCategorie(refresh?) {
    if (!this.categories || this.categories.length === 0 || refresh) {
       this.categoryPrimeService.index().subscribe(
        (res: any[]) => {
          this.categories = (res || []).map(item => Globals.formatCreatedAt(item));          
        },
        (error) => {
        }
      );
    }
  }

  editForm() {
    if (this.edit) {
      const data = {...this.primeService.getPrime()};
      this.form.patchValue(data);
      this.f['niveau'].setValue(data.niveau?.uuid);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      niveau: [null, [Validators.required]],
      prime: [0, [Validators.required]],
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
      this.primeService.add(data).subscribe(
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
