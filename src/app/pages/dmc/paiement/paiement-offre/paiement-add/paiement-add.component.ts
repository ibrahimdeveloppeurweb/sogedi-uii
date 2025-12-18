import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Marche } from '@core/models/dmc/marche';
import { Paiement } from '@core/models/dmc/paiement';
import { MarcheService } from '@core/services/dmc/marche.service';
import { PaiementService } from '@core/services/dmc/paiement.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-paiement-add',
  templateUrl: './paiement-add.component.html',
  styleUrls: ['./paiement-add.component.scss']
})
export class PaiementAddComponent implements OnInit {

  title: string = '';
  paiement: Paiement
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  marcheSelected: any
  tiersSelected: any
  marche: Marche

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private paiementService: PaiementService,
    private marcheService: MarcheService
  ) {
    this.edit = this.paiementService.edit;
    this.title = 'Ajouter un nouveau paiement';
    this.newForm();
   }

  ngOnInit(): void {
    this.editForm()
  }

  newForm(){
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      marche: [null, [Validators.required]],
      tiers: [null, [Validators.required]],
      date: [null, [Validators.required]],
      montant: [null],
      tva: [18, [Validators.required]]
    });
  }

  editForm(){
    if (this.edit) {
    const data = {...this.paiementService.getPaiement()};
    // data.date = DateHelperService.getFormatFrenchDateTimeInverse(data.date);
    this.form.patchValue(data);
    }
  }

  setMarcheUuid(uuid){
    if (uuid) {
      // this.form.controls['marche'].setValue(uuid);
      // this.marcheService.getSingle(uuid).subscribe(res => {
      //   this.marche = res;
      //   this.form.controls['montant'].setValue(this.marche.montant)
      // }, error => {});
    } else {
      // this.f.marche.setValue(null);
    }
  }

  setTiersUuid(uuid){
    if (uuid) {
      // this.f.tiers.setValue(uuid);
    } else {
      // this.f.tiers.setValue(null);
    }
  }

  onSubmit(){
    this.submit = true;
    if (this.form.valid) {
      const data = this.form.value;
      const form = this.uploadService.onSaveFileUpload(data, null);
      this.paiementService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'PAIEMENT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'PAIEMENT_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => {});
    } else {
      return;
    }
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }

  reset(){
    this.form.reset()
  }

  get f() {
    return this.form.controls;
  }

}
