import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Facture } from '@core/models/tiers/facture';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { PaiementTiers } from '@core/models/tiers/paiement-tiers';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FactureService } from '@core/services/tiers/facture.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { PaiementTiersService } from '@core/services/tiers/paiement-tiers.service';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-paiement-add',
  templateUrl: './paiement-add.component.html',
  styleUrls: ['./paiement-add.component.scss']
})
export class PaiementAddComponent implements OnInit {

  loading: boolean = false;
  isLoading: boolean = false;
  validation = GlobalComponent.validation;
  form: FormGroup;
  title: string = '';
  paiement: PaiementTiers;
  fournisseur: Fournisseur;
  facture: Facture;
  selectedfacture: Facture;
  factures: Facture[];
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;

  Modes = [
    {value: 'ESPECE', label: 'Espèce'},
    {value: 'CAISSE', label: 'Caisse'},
    {value: 'CHEQUE', label: 'Chèque'},
    {value: 'VIREMENT', label: 'Virement'},
  ]

  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  uuid: any;

  readonly = false;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private factureService: FactureService,
    private paiementService: PaiementTiersService,
    private uploadService: FolderUploadService,
    private fournisseurService: FournisseurService
  ) {
    this.uuid = this.fournisseurService.uuid;
    this.getFactures();
    this.edit = this.paiementService.edit;
    this.paiement = this.paiementService.getPaiement();
    this.readonly = this.paiementService.readonly;
    this.title = (!this.edit) ? 'Enregistrer un nouveau paiement fournisseur ' : 'Modifier le paiement ' + this.paiement.libelle ;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      code: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      mode: [null,[Validators.required]],
      description: [null],
      datePaiement: [null,[Validators.required]],
      montant: [0],
      etat: ['ATTENTE'],
      facture: [null,[Validators.required]]
    })
  }

  editForm() {
    if (this.edit) {
      // const data = { ...this.paiementService.getPaiement() }
      // this.f.code.setValue(data.code)
      // this.f.libelle.setValue(data.libelle)
      // this.f.mode.setValue(data.mode)
      // this.f.montant.setValue(data.montant)
      // this.f.etat.setValue(data.etat)
      // this.f.facture.setValue(data.facture.uuid)
      // data.datePaiement = DateHelperService.getFormatFrenchDate(data.datePaiement);
      // this.form.patchValue(data);
      /* this.filesContent = this.uploadService.onLoadFiles(data.folder);
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles; */
    }
  }

  selectFacture(uuid) {
    if (uuid) {
      this.f['facture'].setValue(uuid);
      const facture = this.factures.find(elt => elt.uuid === uuid);
      this.f['montant'].setValue(facture.total);
    } else {
      this.f['facture'].setValue(null);
      this.factures = [];
    }
  }

  checkFacture() {
    let facture = this.factureService.getFacture();
    if(facture) this.selectFacture(facture.uuid);
  }

  getFactures() {
    this.factureService.index(this.uuid, null, null).subscribe((res: any) => {
      this.factures = res
      this.checkFacture();
    }, error => {})
  }

  onSubmit() {
    this.submit = true;
    console.log('this.form.value', this.form.value);
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.paiementService.add(data).subscribe(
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

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() {return this.form.controls;}

}
