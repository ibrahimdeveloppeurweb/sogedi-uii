import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Valideur } from '@core/models/setting/valideur';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FonctionService } from '@core/services/rh/fonction.service';
import { ValideurService } from '@core/services/setting/valideur.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-valideur-add',
  templateUrl: './valideur-add.component.html',
  styleUrl: './valideur-add.component.scss'
})
export class ValideurAddComponent {
  title: string = '';
    form: FormGroup;
    edit: boolean = false;
    submit: boolean = false;
    required = Globals.required;
    valideurs: Valideur;
     modalRefData: any;
    constructor(
      public modal: NgbActiveModal,
      private formBuild: FormBuilder,
      private emitter: EmitterService,
      private valideurService: ValideurService,
      private uploadService: FolderUploadService
    ) {
      
      
    }
  
    ngOnInit() {
      this.newForm();
      this.edit = this.modalRefData?.edit;
      this.valideurs = this.modalRefData?.valideurs;
      console.log(this.modalRefData?.valideurs)

      if (this.edit && this.valideurs && this.valideurs.uuid) {
        this.title = `Modifier le valideur : ${this.valideurs.libelle}`;
        this.editForm(); 
      } else {
        this.title = "Ajouter un valideur";
      }
    }
  
    editForm() {
      if (this.edit) {
        const data = {...this.valideurs};
        this.form.patchValue(data);
      }
    }
    newForm() {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],libelle: ['', Validators.required],
        lien: ['', Validators.required],
        value: ['', Validators.required],
        permission: ['', Validators.required],
      });
    }
  
    onClose(){
      this.form.reset()
      this.modal.close('ferme');
    }
    onSubmit() {
      this.submit = true;
      if (this.form.valid) {
        const form = this.form.value;
        const data = { ...form }; 
        this.valideurService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.modal.close('new');
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'VALIDEUR_UPDATED', payload: res.data});
              } else {
                this.form.reset()
                this.emitter.emit({action: 'VALIDEUR_ADD', payload: res.data});
              }
            }
            this.emitter.stopLoading();
          },
          error => { });
        } else {
          return;
        }
      }
      get f() {return this.form.controls;}

}
