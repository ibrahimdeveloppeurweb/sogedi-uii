import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { CompteService } from '@core/services/comptabilite/compte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-compte',
  templateUrl: './compte.component.html',
  styleUrl: './compte.component.scss'
})

export class CompteComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
    validation = GlobalComponent.validation;
  

  classeSelected = []

  classes = []

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private classeService: ClasseService,
    private compteService: CompteService
  ) {
    this.title = (!this.edit) ? 'Ajouter un ou plusieurs comptes principaux' : 'Modifier le compte principal: ';
    this.classeService.index().subscribe(res => {
      this.classes = res
    })
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      classe: [null],
      comptes: this.formBuild.array([]),
    });
  }
  onChange(uuid){
    if(uuid){
      // this.classeService.getElement(uuid).subscribe(res =>{
      //   this.elements = res
      // })
    }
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
          numero: [null],
          libelle: [null],
        }),
      )
  }

  setClasseUuid(uuid){
    if(uuid){
      this.f['classe'].setValue(uuid)
    }else(
      this.f['classe'].setValue(null)
    )
  }
  
  delete(i){
      return this.comptes.removeAt(i)
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.compteService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'SOUSCLASSE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'SOUSCLASSE_ADD', payload: res.data });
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

