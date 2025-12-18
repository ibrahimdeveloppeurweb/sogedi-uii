import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Lot } from '@core/models/dmc/lot';
import { LotPersonnelMateriel } from '@core/models/dmc/lot-personnel-materiel';
import { LotPersonnelMaterielService } from '@core/services/dmc/lot-personnel-materiel.service';
import { LotService } from '@core/services/dmc/lot.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { Globals } from '@core/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-duplication',
  templateUrl: './duplication.component.html',
  styleUrls: ['./duplication.component.scss']
})
export class DuplicationComponent implements OnInit {

  title: string = '';
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  personnelMateriel: LotPersonnelMateriel;
  newPersonnelMateriel: LotPersonnelMateriel;
  lots: Lot[] = [];
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private lotPersonnelMaterielService: LotPersonnelMaterielService,
    private uploadService: FolderUploadService,
    private lotService: LotService
  ) {
    this.lots = [];
    this.personnelMateriel = this.lotPersonnelMaterielService.getLotPersonnelMateriel()
    this.title = (this.personnelMateriel.action === 'PERSONNEL') ? 'Duplicalition du pesonnel du lot ' + this.personnelMateriel.numeroLot  : 'Duplicalition du matériel du lot ' + this.personnelMateriel.numeroLot  ;
    this.newForm();
    if(this.personnelMateriel) {
      // this.lotService.getList(this.personnelMateriel.offre).subscribe((res: any) => {
      //   if (res) {
      //     this.lots = res;
      //     this.lots = this.lots.filter(item => item.uuid !== this.personnelMateriel.lot);
      //     return this.lots;
      //   }
      // });
    }
  }

  ngOnInit() {
    this.editForm();
  }

  editForm() {
  }
  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      lot: [null, [Validators.required]],
    });
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      this.newPersonnelMateriel = this.personnelMateriel;
      // this.newPersonnelMateriel.lot = this.f.lot.value;
      const data = {
        action: "DUPLICATION",
        donnee: this.newPersonnelMateriel
      }
      this.modal.close(data);
    }
  }

}
