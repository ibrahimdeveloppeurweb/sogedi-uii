
import { Etape } from '@core/models/dmc/etape';
import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@core/utils/globals';
import { EtapeService } from '@core/services/dmc/etape.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-etape-add',
  templateUrl: './etape-add.component.html',
  styleUrls: ['./etape-add.component.scss']
})
export class EtapeAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  etape: Etape;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private etapeService: EtapeService
  ) {
    this.edit = this.etapeService.edit;
    this.etape = this.etapeService.getEtape();
    this.title = (!this.edit) ? 'Ajouter un etape' : 'Modifier le etape ' + this.etape.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.etapeService.getEtape()};
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]]
    });
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      this.etapeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'ETAPE_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'ETAPE_ADD', payload: res.data});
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
