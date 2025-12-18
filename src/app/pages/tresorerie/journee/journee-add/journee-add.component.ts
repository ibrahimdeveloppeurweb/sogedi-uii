import { Component, OnInit } from '@angular/core';
import { Journee } from '@core/models/tresorerie/journee';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { JourneeService } from '@core/services/tresorerie/journee.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-journee-add',
  templateUrl: './journee-add.component.html',
  styleUrls: ['./journee-add.component.scss']
})
export class JourneeAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  journee: Journee;
  edit: boolean = false;
  submit: boolean = false;
  tresorerie: Tresorerie;
  loading: boolean = false;
  validation = GlobalComponent.validation;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private journeeService: JourneeService,
    private uploadService: FolderUploadService,
    private tresorerieService: TresorerieService
  ) {
    this.edit = this.journeeService.edit;
    this.journee = this.journeeService.getJournee();
    this.tresorerie = this.tresorerieService.getTresorerie();
    this.title = (!this.edit) ? 'Ajouter une journée' : "Modifier la journée : " + this.journee.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }


  editForm() {
    if (this.edit) {
      const data = { ...this.journeeService.getJournee() };
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      date: [null, [Validators.required]],
      reelI: [0, [Validators.required]],
      theoriqueI: [0, [Validators.required]],
      tresorerie: [this.tresorerie.uuid, [Validators.required]]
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
      this.journeeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'JOURNEE_UPDATED', payload: res.data });
            } else {
              this.form.reset()
              this.emitter.emit({ action: 'JOURNEE_ADD', payload: res.data });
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
