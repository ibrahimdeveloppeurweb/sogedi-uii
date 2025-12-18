import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { Vehicule } from '@core/models/parc-auto/vehicule';
import { Visite } from '@core/models/parc-auto/visite';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { VisiteService } from '@core/services/parc-auto/visite.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
// import { Vehicule } from '@model/parc/vehicule';
// import { EmitterService } from '@service/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
// import { VisiteService } from '@service/parc/visite.service';
// import { VehiculeService } from '@service/parc/vehicule.service';
// import { DateHelperService } from '@theme/shared/utils/date-helper.service';
// import { Globals } from '@theme/shared/utils/globals';
// import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { Visite } from '@model/parc/visite';
// import { Fournisseur } from '@appRoot/model/tiers/fournisseur';
// import { FournisseurService } from '@appRoot/service/tiers/fournisseur.service';

@Component({
  selector: 'app-visite-add',
  templateUrl: './visite-add.component.html',
  styleUrls: ['./visite-add.component.scss']
})
export class VisiteAddComponent implements OnInit {
  isLoading: boolean = false;
  loading: boolean = false;
  // title: string = '';
  title: string = "Ajouter une visite";
  files: any[] = [];
  inFiles: any[] = [];
  visite!: Visite;
  form!: UntypedFormGroup;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  validation = GlobalComponent.validation;
  compagnies: Fournisseur [] = [];
  vehicules: Vehicule[] = [];
  compagnieSelected: any;
  vehiculeSelected: any;
  factureSelected: any;
  // file: any[] = [];
  // inFile: any[] = [];
  // files: any[] = [];
  // inFiles: any[] = [];
  filesContent: any;
  fileContent: any;

  constructor(
    private activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private vehiculeService: VehiculeService,
    private visiteService: VisiteService,
    private fournisseurService: FournisseurService,
    private uploadService: FolderUploadService
  ) {
    // this.edit = this.visiteService.edit;
    this.fournisseurService.index('GARAGE').subscribe(res => { this.compagnies = res }, error => {});
    // this.visite = this.visiteService.getVisite();
    // this.title = (!this.edit) ? 'Ajouter une visite' : 'Modifier une visite: ' + this.visite.numero;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
    if (this.edit) {
      this.title = this.visite ? `Modifier une visite: ${this.visite.numero}` : "Ajouter une visite";
      // this.title = (!this.edit) ? 'Ajouter une vidange' : 'Modifier une vidange: ' + this.vidange.numero;
      // this.editForm()
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null, [Validators.required]],
      compagnie: [null, [Validators.required]],
      date: [null, [Validators.required]],
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      facture: [null],
      parc: [null],
      vehicule: [null, [Validators.required]],
      etat: [null, [Validators.required]],
      dateRen: [null],
      description: [null]
    });
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.visiteService.getVisite() };
      this.visite = data;
      data.date = DateHelperService.fromJsonDate(data.date);
      data.dateF = DateHelperService.fromJsonDate(data.dateF);
      data.dateD = DateHelperService.fromJsonDate(data.dateD);
      data.dateRen = DateHelperService.fromJsonDate(data.dateRen);
      this.compagnieSelected = data.tiers;
      //@ts-ignore
      data.compagnie = data.tiers.uuid;
      this.factureSelected = data.facture;
      this.vehiculeService.index().subscribe((res) => this.vehicules = res);
      this.vehiculeSelected = data.vehicule;
      data.vehicule = data.vehicule.uuid;
      this.f['vehicule'].setValue(data.vehicule.uuid)

      data.facture = data.facture ? data.facture.uuid : null;
      this.form.patchValue(data);
      this.filesContent = this.uploadService.onLoadFiles(this.visite.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.visiteService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.loading = false;
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'VISITE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'VISITE_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  setCompagnieUuid(uuid) {
    if (uuid) {
      this.f['compagnie'].setValue(uuid);
    } else {
      this.f['compagnie'].setValue(null);
    }
  }
  setFactureUuid(uuid) {
    if (uuid) {
      this.f['facture'].setValue(uuid);
    } else {
      this.f['facture'].setValue(null);
    }
  }
  setImmatriculationUuid(uuid) {    
    if (uuid) {
      this.f['vehicule'].setValue(uuid)
    } else {
      this.f['vehicule'].setValue(null);    
    }
  }
  onClose() {
    // this.form.reset()
    // this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
}
