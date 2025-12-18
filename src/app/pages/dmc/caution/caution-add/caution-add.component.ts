import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticationService } from '@core/services/auth/auth.service';
import { Caution } from '@core/models/dmc/caution';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { CautionService } from '@core/services/dmc/caution.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ProjetService } from '@core/services/projet/projet.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';

@Component({
  selector: 'app-caution-add',
  templateUrl: './caution-add.component.html',
  styleUrls: ['./caution-add.component.scss']
})
export class CautionAddComponent implements OnInit {

  form: FormGroup;
  user: any;
  tiers: Fournisseur;
  title: string = '';
  caution: Caution;
  projet: any;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  selectedEtablissement: any;
  selectedEntreprise: any;
  etsType = "BANQUE"
  etsLabel  = "Banque";
  selectedProjet: any

  banqueRow = [
    { value: "NSIA BANQUE", label: "NISA BANQUE" },
    { value: "UBA", label: "UBA" },
    { value: "BICICI", label: "BICICI" },
    { value: "BNI", label: "BNI" },
    { value: "SGBCI", label: "SGBCI" },
    { value: "FMI", label: "FMI" },
  ]

  entrepriseRow = [
    { value: "ENTREPRISE_TRAVAUX", label: "Entreprise des travaux" },
    { value: "MISSION_CONTROLE", label: "Mission de contrôle" },
  ]

  typeRow = [
    { value: "EXECUTION", label: "Bonne exécution" },
    { value: "DEMARRAGE", label: "Avance de démarrage" },
    { value: "GARANTIE", label: "Retenue de garantie" },
    { value: "RISQUE_TIERS", label: "Responsabilité civile" },
    { value: "RISQUE_CHANTIERS", label: "Assurance tous risques chantiers" },
    { value: "RESPONSABILITE_DECENNALE", label: "Responsabilité décennale" },
  ]

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private cautionService: CautionService,
    private emitter: EmitterService,
    private auth: AuthenticationService,
    private projetService: ProjetService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.cautionService.edit;
    this.projet = this.projetService.getProjet();
    // this.user = this.auth.getDataToken()
    this.newForm()
    this.title = (this.edit)?'Modifier la caution':'Ajouter une nouvelle caution';
  }

  ngOnInit() {
    this.editForm()
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      type: [null, [Validators.required]],
      projet: [null, [Validators.required]],
      numero: [null, [Validators.required]],
      etablissement: [null, [Validators.required]],
      representant: [null, [Validators.required]],
      montant: [null],
      dateD: [null, [Validators.required]],
      dateF: [null],
      entreprise: [null, [Validators.required]],
      nbJour: [null]
    })
  }

  editForm() {
    if (this.edit) {
      const data = {...this.cautionService.getCaution()};
      // this.f.entreprise.setValue(data.tiers.type)
      // data.dateD = DateHelperService.getFormatFrenchDateTime(data.dateD);
      // data.dateF = DateHelperService.getFormatFrenchDateTime(data.dateF);
      this.form.patchValue(data);
      this.onTypeChange(data.type)
      if(data.etablissement){
        this.selectedEtablissement = {
          title: data.etablissement ? data.etablissement.nom : null,
          detail: data.etablissement ? data.etablissement.type : null,
        }
        this.f['etablissement'].setValue(data.etablissement.uuid)
      }

      if(data.projet){
        this.selectedProjet = {
          title: data.projet ? data.projet.libelle : null,
          detail: data.projet ? data.projet.libelle : null,
        }
        this.f['projet'].setValue(data.projet.uuid)
      }
      this.filesContent = this.uploadService.onLoadFiles(data.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
   }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.cautionService.add(data).subscribe(
        res => {
          if (res.status === 'success') {  
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'CAUTION_UPDATED', payload: res.data });
            } else {
              this.form.reset()
              this.emitter.emit({ action: 'CAUTION_ADD', payload: res.data });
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

  onTypeChange(type) {
    switch (type) {
      case 'EXECUTION':
         this.etsType = 'ASSURANCE';
         this.etsLabel = 'Assurance'
        break;

      default:
            this.etsType = 'BANQUE';
            this.etsLabel = 'Banque'
        break;
    }
  }

  setEtablissementUuid(uuid) {
    if (uuid) {
      this.f['etablissement'].setValue(uuid);
    } else {
      this.f['etablissement'].setValue(null);
    }
  }

  setProjetUuid(uuid){
    if (uuid) {
      this.f['projet'].setValue(uuid);
    } else {
      this.f['projet'].setValue(null);
    }
  }

  get f() {
    return this.form.controls;
  }

}
