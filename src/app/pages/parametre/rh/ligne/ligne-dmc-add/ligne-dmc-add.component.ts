import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from '@env/environment';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { LigneService } from '@service/budget/ligne.service';
import { EmitterService } from '@appRoot/service/emitter.service';
import { Ligne } from '@appRoot/model/budget/ligne';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@appRoot/theme/shared/utils/globals';
import { NgxPermissionsService } from 'ngx-permissions';
import { FolderUploadService } from '@appRoot/service/folder-upload.service';

@Component({
  selector: 'app-ligne-dmc-add',
  templateUrl: './ligne-dmc-add.component.html',
  styleUrls: ['./ligne-dmc-add.component.scss']
})
export class LigneDmcAddComponent implements OnInit {

  env = environment.production;
  dtOptions: any = {};
  ligne: Ligne;
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  pndSelected: any;
  agentSelected: any;
  anneeSelected: any;
  nbDuree = 0;

  constructor(
    public router: Router,
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private ligneService: LigneService,
    private permissionsService: NgxPermissionsService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.ligneService.edit;
    this.ligne = this.ligneService.getLigne();
    this.title = (!this.edit) ? "Ajouter une ligne budgétaire " : "Modifier la ligne budgétaire " + this.ligne.libelle;
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      annee: [null, [Validators.required]],
      codeLigne: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      montant: [0, [Validators.required, Validators.min(0)]],
      type: ['DMC', [Validators.required]]
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.ligneService.getLigne()};
      this.anneeSelected = data.annee;
      this.form.patchValue(data);
      this.f.annee.setValue(data.annee.uuid)
    }
  }

  setAnneeUuid(uuid) {
    if(uuid) {
      this.f.annee.setValue(uuid)
    } else {
      this.f.annee.setValue(null)
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.ligneService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'LIGNE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'LIGNE_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}
}
