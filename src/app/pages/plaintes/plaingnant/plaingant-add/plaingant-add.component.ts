import { environment } from '@env/environment';
// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { ValidatorsEnums } from '@theme/enums/validators.enums';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
declare var $: any;
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { Plaignant } from '@core/models/plainte/plaignant';
import { PlaignantService } from '@core/services/indemnisation/plaignant.service';
import { GlobalComponent } from 'src/app/global-component';

defineLocale('fr', frLocale);

@Component({
  selector: 'app-plaingant-add',
  templateUrl: './plaingant-add.component.html',
  styleUrls: ['./plaingant-add.component.scss']
})
export class PlaingantAddComponent implements OnInit {
  publicUrl = environment.publicUrl;
  title: string = '';
  plaignant: Plaignant;
  form: FormGroup;
  edit: boolean = false;
  loading: boolean = false;
  submit: boolean = false;
  validation = GlobalComponent.validation;
  // required = Globals.required;
  civilityRow = [
    {label: 'Monsieur', value: 'Mr'},
    {label: 'Madame', value: 'Mme'},
    {label: 'Mademoiselle', value: 'Mlle'}
  ];
  pieceRow = [
    {label: 'Carte d\'identité', value: 'CNI'},
    {label: 'Attestation d\'identité', value: 'ATTESTATION'},
    {label: 'Carte Consulaire', value: 'CATRE_CONSULAIRE'},
    {label: 'Passeport', value: 'PASSEPORT'},
    {label: 'Permis de conduire', value: 'PERMIS_CONDUIRE'},
    {label: 'Autres pieces', value: 'AUTRE'}
  ];
  maritalRow = [
    {label: 'Célibataire', value: 'CELIBATAIRE'},
    {label: 'Marié(e)', value: 'MARIE'},
    {label: 'Veuve/Veuf', value: 'VEUVE'}
  ];
  affinite = [
    {label: 'PERE', value: 'PERE'},
    {label: 'MERE', value: 'MERE'},
    {label: 'FRERE', value: 'FRERE'},
    {label: 'SOEUR', value: 'SOEUR'},
    {label: 'CONJOINT', value: 'CONJOINT'},
    {label: 'AUTRE', value: 'AUTRE'},
  ];
  regimeRow = [
    {label: 'Communauté de biens', value: 'COMMUNAUTE'},
    {label: 'Séparation de biens', value: 'SEPARATION'}
  ];
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  piecesJustificatives = [
    {label: 'Carte d\'identité (CNI) /Autre documents'},
    {label: 'Récépissé de mariage en cas de mariage légal'},
    {label: 'Pièce d\'identité du conjoint'},
    {label: 'Documents enfants dans le cas ou le plaignant a des enfants'},
    {label: 'Autre document'},
  ]
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private plaingantService: PlaignantService,
    private localeService: BsLocaleService,
    public activeModal: NgbActiveModal,
    private uploadService: FolderUploadService
  ) {
    this.localeService.use('fr');
    this.edit = this.plaingantService.edit;
    this.plaignant = this.plaingantService.getPlaignant();
    this.title = (!this.edit) ? 'Ajouter un plaignant' : 'Modifier le plaignant ' + this.plaignant.nom ;
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      dateN: [null],
      lieuN: [null],
      nbrEnfant: [0],
      domicile: [null],
      autrePiece: [null],
      profession: [null],
      codePostal: [null],
      dateExpirePiece: [null],
      cnps: [null],
      cmu: [null],
      situationMatrimoniale: ['CELIBATAIRE'],
      nom: [null, [Validators.required]],
      civilite: ['Mr'],
      numPiece: [null],
      contact: [null, [Validators.required]],
      piece: ['CNI'],
      dateEmission: [null],
      nationalite: [null],
      sexe: [{ value: 'Masculin', disabled: true }, [Validators.required]],
      email: [null],
      nomConjoint: [null],
      contactConjoint: [null],
      regime: ['COMMUNAUTE'],
      dateM: [null],
      nomUrgence: [null],
      contactUrgence: [null],
      affinite: ['PERE'],
    });
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.plaingantService.getPlaignant() };
      data.dateN = data.dateN ? DateHelperService.getFormatFrenchDateTime(data.dateN) : null;
      data.dateM = data.dateM ? DateHelperService.getFormatFrenchDateTime(data.dateM) : null;
      data.dateEmission = data.dateEmission ? DateHelperService.getFormatFrenchDateTime(data.dateEmission) : null;
      data.dateExpirePiece = data.dateExpirePiece ? DateHelperService.getFormatFrenchDateTime(data.dateExpirePiece) : null;
      this.form.patchValue(data);
      this.onSexe();
      this.f['situationMatrimoniale'].setValue(data.situationMatrimoniale)
      this.f['regime'].setValue(data.regime)
      this.filesContent = this.uploadService.onLoadFiles(this.plaignant.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(this.plaignant.file)
      this.file = this.fileContent.file;
      this.inFile = this.fileContent.inFile;
    }
  }
  onSexe() {
    if(this.f['civilite'].value === 'Mr') {
      this.f['sexe'].setValue('Masculin');
    } else if(this.f['civilite'].value === 'Mme') {
      this.f['sexe'].setValue('Féminin');
    } else if(this.f['civilite'].value === 'Mlle') {
      this.f['sexe'].setValue('Féminin');
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload();
      const file = this.uploadService.getDataFileUpload();


      const data = this.uploadService.onSaveFormData(form, files, file);
      this.plaingantService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'PLAIGNANT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'PLAIGNANT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  // onClose(){
  //   this.form.reset()
  //   this.modal.close('ferme');
  // }

  close() {
    this.activeModal.close('Close');
  }

  get f() {return this.form.controls;}
  onChangeDate() {
    if (this.f['dateEmission'].value && this.f['dateExpirePiece'].value) {
      const compare = DateHelperService.compareNgbDateStruct(this.f['dateEmission'].value, this.f['dateExpirePiece'].value);
      if (!compare && this.f['dateEmission'].value && this.f['dateExpirePiece'].value) {
        Swal.fire(
          'Attention !',
          'La Date d\'emission ne peut être supérieur à la date d\'expiration !',
          'warning'
        );
        this.form.get('dateExpirePiece').reset();
      }
    }
  }
  onCheckContact() {
    if(this.f['contact'].value && this.f['contactConjoint'].value) {
      if(this.f['contact'].value === this.f['contactConjoint'].value) {
        Swal.fire(
          'Attention !',
          'Le contact du plaignant doit être différent de celui du conjoint!',
          'warning'
        );
        this.form.get('contactConjoint').reset();
      }
    }
  }
}
