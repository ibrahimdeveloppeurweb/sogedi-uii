import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { CompteService } from '@core/services/comptabilite/compte.service';
import { SousCompteService } from '@core/services/comptabilite/sous-compte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-sous-compte-add',
  templateUrl: './sous-compte-add.component.html',
  styleUrls: ['./sous-compte-add.component.scss']
})
export class SousCompteAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  classeSelected = []

  classes = []
  comptes = []

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    // private classeService: ClasseService,
    private classeService: ClasseService,
    private compteService: CompteService,
    private sousCompteService: SousCompteService
  ) {
    this.title = (!this.edit) ? 'Ajouter un sous compte' : 'Modifier le sous compte: ';
    this.classeService.index().subscribe(res => {
      this.classes =  res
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
      classe: [null, [Validators.required]],
      compte: [null, [Validators.required]],
      souscomptes: this.formBuild.array([]),
    });
  }
  onChange(uuid){
    if(uuid){
      this.compteService.index(uuid).subscribe(res =>{
        this.comptes = res
      })
    }
  }
  editForm() {
    if (this.edit) {
      
    }
  }
  add(){
      return this.souscomptes.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          numero: [null, [Validators.required]],
          libelle: [null, [Validators.required]],
        }),
      )
  }

  delete(i){
    return this.souscomptes.removeAt(i)
  }


  setClasseUuid(uuid){
    if(uuid){
      this.f['classe'].setValue(uuid)
    }else(
      this.f['classe'].setValue(null)
    )
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.sousCompteService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'ADD', payload: res.data });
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
  get souscomptes() { return this.form.get('souscomptes') as FormArray; }

}
