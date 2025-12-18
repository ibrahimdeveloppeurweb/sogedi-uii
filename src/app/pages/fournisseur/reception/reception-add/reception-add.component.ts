import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Commande } from '@core/models/tiers/commande';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Reception } from '@core/models/tiers/reception';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CommandeService } from '@core/services/tiers/commande.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { ReceptionService } from '@core/services/tiers/reception.service';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-reception-add',
  templateUrl: './reception-add.component.html',
  styleUrls: ['./reception-add.component.scss']
})
export class ReceptionAddComponent implements OnInit {

  loading: boolean = false;
  isLoading: boolean = false;
  validation = GlobalComponent.validation;
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  uuid: any;

  reception: Reception;
  commandes: Commande[] = [];

  typeRow = [
    {label:'Reception partielle', value:'PARTIELLE'},
    {label:'Reception definitve', value:'DEFINITIVE'},
  ];

  constructor(
    public modal: NgbActiveModal,
    public route: ActivatedRoute,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private commandeService: CommandeService,
    private receptionService: ReceptionService,
    private uploadService: FolderUploadService,
    private fournisseurService: FournisseurService
  ) {
    this.reception = this.receptionService.getReception();
    this.edit = this.receptionService.edit;
    this.uuid = this.fournisseurService.uuid;

    this.title = (!this.edit) ? 'Ajouter un bon de reception' : 'Modifier le bon de reception ';
    this.commandeService.index(this.uuid).subscribe(res => { return this.commandes = res; }, error => {});

    this.newForm();
  }

  ngOnInit() {
    this.editForm()
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      date: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      commande: [null, [Validators.required]],
      type:  ['PARTIELLE', [Validators.required]],
      prc: [null],
      description: [null],
    })
  }

  editForm() {
    if (this.edit) {
      const data = {...this.receptionService.getReception()};
      // data.date = DateHelperService.getFormatFrenchDateTimeInverse(data.date);
      this.form.patchValue(data);
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.receptionService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'RECEPTION_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'RECEPTION_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => {
      });
    } else {
      return;
    }
  }
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {  return this.form.controls; }
}
