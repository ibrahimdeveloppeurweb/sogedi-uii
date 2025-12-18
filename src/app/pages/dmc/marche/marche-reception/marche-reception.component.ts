import { LotService } from '@core/services/dmc/lot.service';
import { Lot } from '@core/models/dmc/lot';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Marche } from '@core/models/dmc/marche';
import { Publication } from '@core/models/dmc/publication';
import { MarcheService } from '@core/services/dmc/marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';

@Component({
  selector: 'app-marche-reception',
  templateUrl: './marche-reception.component.html',
  styleUrls: ['./marche-reception.component.scss']
})
export class MarcheReceptionComponent implements OnInit {


  form: FormGroup;
  title: string = '';
  publication : Publication
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  marche: Marche;
  type: string
  selectedLot: Lot
  lots: Lot[] = []

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private marcheService: MarcheService,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private lotService: LotService
  ) {
    // this.edit = this.marcheService.edit;
    this.marche = this.marcheService.getMarche();
    this.type = this.marcheService.getDateReceptionType();
    this.lots = this.marche.lots
    this.title = (this.type === 'PROVISOIRE') ? "Définir la date de réception provisoire" : "Définir la date de réception définitive"
    this.newForm();
  }

  ngOnInit(): void {
    // this.editForm();
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  onSubmit() {
    this.f['uuid'].setValue(this.marche.uuid);
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form);
      this.marcheService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'RECEPTION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'RECEPTION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid:  [this.marche.uuid, [Validators.required]],
      type:  [this.type, [Validators.required]],
      lot:  [null, [Validators.required]],
      dateR:  [null, [Validators.required]],
      action:  ['RECEPTION', [Validators.required]]
    })
  }

  onChangeLot(uuid) {
    if (uuid) {
      // this.lotService.getSingle(uuid).subscribe((res) => {
      //   this.f['lot'].setValue(uuid)
      //   this.selectedLot = res.data
      //   if (this.type === 'PROVISOIRE') {
      //     if (this.selectedLot.dateRP) {
      //       this.form.patchValue({
      //         dateR : DateHelperService.getFormatFrenchDate(this.selectedLot.dateRP)
      //       })
      //     }
      //   } else {
      //     if (this.selectedLot.dateRD) {
      //       this.form.patchValue({
      //         dateR : DateHelperService.getFormatFrenchDate(this.selectedLot.dateRD)
      //       })
      //     }
      //   }
      // })
    } else {
      this.f['lot'].setValue(null)
      this.selectedLot = null
    }
  }

  // editForm() {
  //   if (this.edit) {
  //     const data = {...this.marcheService.getMarche()};
  //     if (this.type === 'PROVISOIRE') {
  //       data.dateR = DateHelperService.getFormatFrenchDateTime(data.dateRP);
  //       this.f.type.setValue('PROVISOIRE');
  //     } else {
  //       data.dateR = DateHelperService.getFormatFrenchDateTime(data.dateRD);
  //       this.f.type.setValue('DEFINITIVE');
  //     }

  //     this.form.patchValue(data);
  //     this.f.action.setValue('RECEPTION')
  //   }
  // }

  get f() {
    return this.form.controls;
  }

}
