import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FamilleService } from '@core/services/ressource/famille.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-classe-add',
  templateUrl: './classe-add.component.html',
  styleUrls: ['./classe-add.component.scss']
})
export class ClasseAddComponent implements OnInit {

  title: string = '';
  classe: any;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private familleService: FamilleService,
    private uploadService: FolderUploadService,
    private classeService: ClasseService
  ) {
    this.title = (!this.edit) ? 'Ajouter une classe' : 'Modifier la classe: ';
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null],
      libelle: [null],
      comptes: this.formBuild.array([]),
    });
  }
  editForm() {
    if (this.edit) {

    }
  }

  add(){
      return this.comptes.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          numero: [null, [Validators.required]],
          libelle: [null, [Validators.required]],
        }),
      )
  }

  delete(i){
      return this.comptes.removeAt(i)
  }

  itemAdd(){
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          numero: [null, [Validators.required]],
          libelle: [null, [Validators.required]],
        })
      )
    }
    return arr
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.classeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'CLASSE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'CLASSE_ADD', payload: res.data });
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
  get comptes() { return this.form.get('comptes') as FormArray; }


}
