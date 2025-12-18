import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { CircuitService } from '@core/services/setting/circuit.service';
import { Circuit } from '@core/models/setting/circuit';

@Component({
  selector: 'app-circuit-add',
  templateUrl: './circuit-add.component.html',
  styleUrls: ['./circuit-add.component.scss']
})
export class CircuitAddComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  circuit: Circuit;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private circuitService: CircuitService
  ) {
    this.edit = this.circuitService.edit;
    this.circuit = this.circuitService.getCircuit();
    this.title = (!this.edit) ? 'Ajouter un circuit' : 'Modifier le circuit ' + this.circuit.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.circuitService.getCircuit()};
      this.form.patchValue(data);
    }
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      value: [null, [Validators.required]],
    });
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      this.circuitService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'CIRCUIT_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'CIRCUIT_ADD', payload: res.data});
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
