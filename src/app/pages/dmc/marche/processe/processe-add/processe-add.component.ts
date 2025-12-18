import { Component, OnInit } from '@angular/core';
import { Processe } from '@core/models/dmc/processe';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@core/theme/shared/utils/globals';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProcesseService } from '@core/services/dmc/processe.service';

@Component({
  selector: 'app-processe-add',
  templateUrl: './processe-add.component.html',
  styleUrls: ['./processe-add.component.scss']
})
export class ProcesseAddComponent implements OnInit {

  processe: Processe;
  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  circuitSelected: any;
  // required = Globals.required;
  typeRow = [
    { label: "AOO (Appel d'Offres National Ouvert)", value: "AOO"},
    { label: "AOI (Appel d'Offres International Ouvert)", value: "AOI"},
    { label: "AMI + AOR (Appel d'Offres Restreint précédé d'un Appel à Manifestation d'Intérêt)", value: "AMI + AOR"},
    { label: "AOR (Appel d'Offres Restreint)", value: "AOR"},
    { label: "PQL + AO (Appel d'Offres Ouvert Précédé d'une Préqualification)", value: "PQL + AO"},
    { label: "PSL (Procédure Simplifiée à compétition Limitée)", value: "PSL"},
    { label: "PSO (Procédure Simplifiée à compétition Ouverte)", value: "PSO"},
    { label: "Contrat passé en Procédure Simplifiée avec demande de Cotation (PSC)", value: "PSC"},
    { label: "G/G (marché de Gré à Gré)", value: "G/G"},
    { label: "DSP (convention de Délégation de Service Public, préciser si Parténariat Public Privé)", value: "DSP"},
  ]

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private processeService: ProcesseService
  ) {
    this.edit = this.processeService.edit;
    this.processe = this.processeService.getProcesse();
    this.title = (!this.edit) ? 'Ajouter une procedure de marché' : 'Modifier la procedure de marché ' + this.processe.libelle;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      type: [null, [Validators.required]],
      nb: [0, [Validators.required, Validators.min(0)]],
      options: this.formBuild.array([]),
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.processeService.getProcesse()};
      this.form.patchValue(data);
      data.options.forEach((item) => {
        this.options.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [item.id],
            niveau: [item.niveau, [Validators.required]],
            etape: [item.etape.uuid, [Validators.required]],
            title: [item.etape.title],
            details: [item.etape.details]
          })
        );
      })
    }
  }
  setEtapeUuid(uuid, item) {
    if (uuid) {
      item.get('etape').setValue(uuid)
    }else{
      item.get('etape').setValue(null)
    }
  }
  addOption(){
    this.f['nb'].setValue(this.f['nb'].value + 1)
    this.options.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        niveau: [this.f['nb'].value, [Validators.required]],
        etape: [null, [Validators.required]]
      })
    );
  }
  loadOption() {
    this.options.controls.length = 0;
    let length = this.f['nb'].value + 1
    if (this.options.controls.length < length) {
      for (let i = 1; i < length; i++) {
        this.options.push(
          this.formBuild.group({
            uuid: [null],
            id: [null],
            niveau: [i, [Validators.required]],
            etape: [null, [Validators.required]]
          })
        );
      }

    }
  }
  onDeleteOption(i){
    this.options.removeAt(i);
    this.f['nb'].setValue((this.f['nb'].value - 1) > 0 ? (this.f['nb'].value - 1) : 0)
    this.options.controls.forEach((item, index) => {
      item.get("niveau").setValue((index + 1))
    });
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      this.processeService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PROCESSES_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'PROCESSES_ADD', payload: res.data});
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
  get options() { return this.form.get('options') as FormArray; }
}
