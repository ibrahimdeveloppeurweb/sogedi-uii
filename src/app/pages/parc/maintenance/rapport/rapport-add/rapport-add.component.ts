import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Globals } from '@core/helpers/globals';
import { Rapport } from '@core/models/parc-auto/rapport';
import { EmitterService } from '@core/services/extra/emitter.service';
import { RapportParcAutoService } from '@core/services/parc-auto/rapport.service';
import { RapportProjetService } from '@core/services/projet/rapport.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';

@Component({
  selector: 'app-rapport-add',
  templateUrl: './rapport-add.component.html',
  styleUrls: ['./rapport-add.component.scss']
})
export class RapportAddComponent implements OnInit {

  title: string = '';
  rapport: Rapport;
  form: FormGroup;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  reparationSelected: any;
  factureSelected: any;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private rapportService: RapportParcAutoService,
    private permissionsService: NgxPermissionsService,
    ) {
    const permission = JSON.parse(localStorage.getItem('permission-agr')) ? JSON.parse(localStorage.getItem('permission-agr')) : [];
    this.permissionsService.loadPermissions(permission);
    this.edit = this.rapportService.edit;
    this.rapport = this.rapportService.getRapport();
    this.title = (!this.edit) ? 'Ajouter un rapport' : 'Modifier un rapport ' + this.rapport.rapport;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      rapport: [null, [Validators.required]],
      date: [null, [Validators.required]],
      reparation: [this.rapportService.rapport.uuid]
    });
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.rapportService.getRapport() };
      this.rapport = data;              
      data.date = DateHelperService.fromJsonDate(data.date);
      this.factureSelected = data.facture;
      this.reparationSelected = data.reparation
      data.reparation = data.reparation.uuid
      this.form.patchValue(data);
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = new FormData();
      data.append("data", JSON.stringify(form));
      this.rapportService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('new');
            this.emitter.emit({ action: 'REPARATION_UPDATED', payload: res.data });            
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  setReparationUuid(uuid) {
    if (uuid) {
      this.f['reparation'].setValue(uuid);
    } else {
      this.f['reparation'].setValue(null);
    }
  }
  setFactureUuid(uuid) {
    if (uuid) {
      this.f['facture'].setValue(uuid);
    } else {
      this.f['facture'].setValue(null);
    }
  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }

}
