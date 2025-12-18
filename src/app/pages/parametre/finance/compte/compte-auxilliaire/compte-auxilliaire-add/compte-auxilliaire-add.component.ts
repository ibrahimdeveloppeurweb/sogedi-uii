import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { CompteAuxiliaireService } from '@core/services/comptabilite/compte-auxiliaire.service';
import { CompteService } from '@core/services/comptabilite/compte.service';
import { SousCompteService } from '@core/services/comptabilite/sous-compte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-compte-auxilliaire-add',
  templateUrl: './compte-auxilliaire-add.component.html',
  styleUrls: ['./compte-auxilliaire-add.component.scss']
})
export class CompteAuxilliaireAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  classeSelected = []

  classes = []
  comptes = []
  souscomptes = []
  validation = GlobalComponent.validation;
  

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private classeService: ClasseService,
    private compteService: CompteService,
    private sousCompteService: SousCompteService,
    private compteAuxiliaireService: CompteAuxiliaireService,
  ) {
    this.title = (!this.edit) ? 'Ajouter un compte auxiliaire' : 'Modifier le compte auxiliaire: ';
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
      souscompte: [null, [Validators.required]],
      comptesaux: this.formBuild.array([]),
    });
  }
  onChange(uuid, type){
    if(uuid && type === 'CLASSE'){
      this.compteService.index(uuid).subscribe(res =>{
        this.comptes = res
      })
    }
    if(uuid && type === 'COMPTE'){
      this.sousCompteService.index(uuid).subscribe(res =>{
        this.souscomptes = res
      })
    }
  }
  editForm() {
    if (this.edit) {
      
    }
  }
  add(){
      return this.comptesaux.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          numero: [null, [Validators.required]],
          libelle: [null, [Validators.required]],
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

  removeClasse(index: number): void {
    this.comptesaux.removeAt(index);   
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.compteAuxiliaireService.add(form).subscribe(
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
  get comptesaux() { return this.form.get('comptesaux') as FormArray; }

}
