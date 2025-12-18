import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { ClasseService } from '@core/services/comptabilite/classe.service';
import { CompteAuxiliaireService } from '@core/services/comptabilite/compte-auxiliaire.service';
import { CompteService } from '@core/services/comptabilite/compte.service';
import { SousCompteService } from '@core/services/comptabilite/sous-compte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-edit-plan-comptable',
  templateUrl: './edit-plan-comptable.component.html',
  styleUrls: ['./edit-plan-comptable.component.scss']
})
export class EditPlanComptableComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = true;
  submit: boolean = false;
  required = Globals.required;

  classes = []
  comptes = []
  souscomptes = []

  classe: any
  compte: any
  souscompte: any
  compte_aux: any

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private classeService: ClasseService,
    private compteService: CompteService,
    private sousCompteService: SousCompteService,
    private compteAuxiliaireService: CompteAuxiliaireService
  ) {
    this.classe = this.classeService.getClasse()
    this.compte = this.compteService.getCompte()
    this.souscompte = this.sousCompteService.getSousCompte()
    this.compte_aux = this.compteAuxiliaireService.getCompteAux()

    this.title = this.classe ? 'Modifier la classe' : 'Modifier le compte';

    this.classeService.index().subscribe((res) => this.classes = res)
    this.compteService.index().subscribe((res) => this.comptes = res)
    this.sousCompteService.index().subscribe((res) => this.souscomptes = res)

    this.newForm()
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    if (this.classe) {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],
        numero: [null, [Validators.required]],
        libelle: [null, [Validators.required]]
      });
    }
    if (this.compte) {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],
        numero: [null, [Validators.required]],
        libelle: [null, [Validators.required]],
        classe: [null]
      });
    }
    if (this.souscompte) {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],
        numero: [null, [Validators.required]],
        libelle: [null, [Validators.required]],
        classe: [null],
        compte: [null]
      });
    }
    if (this.compte_aux) {
      this.form = this.formBuild.group({
        uuid: [null],
        id: [null],
        numero: [null, [Validators.required]],
        libelle: [null, [Validators.required]],
        classe: [null],
        compte: [null],
        souscompte: [null]
      });
    }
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
      if (this.classe) {
        const data = {...this.classe};
        console.log(data)
        this.form.patchValue(data);
      }
      if (this.compte) {
        const data = {...this.compte};
        console.log(data)
        this.f['classe'].setValue(data.classeUuid)
        this.form.patchValue(data);
      }
      if (this.souscompte) {
        const data = {...this.souscompte};
        console.log(data)
        this.f['classe'].setValue(data.classeUuid)
        this.f['compte'].setValue(data.compteUuid)
        this.form.patchValue(data);
      }
      if (this.compte_aux) {
        const data = {...this.compte_aux};
        this.f['classe'].setValue(data.classeUuid)
        this.f['compte'].setValue(data.compteUuid)
        this.f['souscompte'].setValue(data.sousCompteUuid)
        console.log(data)
        this.form.patchValue(data);
      }
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      if (this.classe) {
        this.classeService.add(form).subscribe(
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
      }

      if (this.compte) {
        this.compteService.add(form).subscribe(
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
      }

      if (this.souscompte) {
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

      }

      if (this.compte_aux) {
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
      }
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
