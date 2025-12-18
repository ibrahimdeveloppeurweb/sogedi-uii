import {Component, Input, OnInit, OnDestroy} from '@angular/core';
import {FormArray, FormBuilder, UntypedFormGroup, Validators} from "@angular/forms";
import {GlobalComponent} from "../../../../../global-component";
import {Subscription} from "rxjs";
import {EmitterService} from "@services/extra/emitter.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {BsLocaleService} from "ngx-bootstrap/datepicker";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {DateHelperService} from "@core/helpers/date-helper.service";
import Swal from "sweetalert2";
import {ContratMarcheService} from "@services/dmc/contrat-marche.service";
import {MarcheService} from "@services/dmc/marche.service";
import {LotService} from "@services/dmc/lot.service";
import {FournisseurService} from "@services/tiers/fournisseur.service";

@Component({
  selector: 'app-marche-contrat-add',
  templateUrl: './contrat-add.component.html',
  styleUrls: ['./contrat-add.component.scss']
})
export class MarcheContratAddComponent implements OnInit, OnDestroy {
  step: number = 1;
  @Input() modalRefData: any;
  @Input() edit: boolean = false;

  isLoadingVisible: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;

  prefix: string = '+225';
  mask: string = ' 00 00 00 00 00';

  form!: UntypedFormGroup;
  risqueForm!: UntypedFormGroup;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  unsubscribe: Subscription[] = [];
  title: string = "Ajout de contrat marché";

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  lots: any[] = [];
  tiers: any[] = [];

  marche: any;
  contrat: any;

  readonly boolResponse = [
    {label: "NON", value: "NON"},
    {label: "OUI", value: "OUI"},
  ];

  readonly groupeTiers = [
    {label: "BUREAU ETUDE", value: "BUREAU_ETUDE"},
    {label: "MISSION CONTROLE", value: "MISSION_CONTROLE"},
    {label: "ENTREPRISE TRAVAUX", value: "ENTREPRISE_TRAVAUX"},
    {label: "FOURNISSEUR PRESTATAIRE", value: "FOURNISSEUR_PRESTATAIRE"},
  ];

  readonly modePaiement = [
    {label: 'Heure', value: 'HEURE'},
    {label: 'Semaine', value: 'SEMAINE'},
    {label: 'Mois', value: 'MOIS'},
    {label: 'Année', value: 'ANNEE'},
  ];

  readonly typePaiement = [
    {label: 'Salaire', value: 'SALAIRE'},
    {label: 'Contrat', value: 'CONTRAT'},
    {label: 'Commission', value: 'COMMISSION'},
  ];

  readonly typeContrats = [
    {label: 'CONTRAT DE BASE', value: 'CONTRAT'},
    {label: 'AVENANT', value: 'AVENANT'},
  ];

  readonly typeAttributaire = [
    {label: 'Entité unique', value: 'UNIQUE'},
    {label: 'Groupement', value: 'GROUPEMENT'}
  ];

  readonly niveaux = [
    { label: 'MINEUR', value: 'MINEUR' },
    { label: 'FAIBLE', value: 'FAIBLE' },
    { label: 'MOYEN', value: 'MOYEN' },
    { label: 'FORT', value: 'FORT' },
    { label: 'MAJEUR', value: 'MAJEUR' }
  ];

  readonly probabilites = [
    { label: 'QUASI INÉVITABLE', value: 'QUASI_INEVITABLE' },
    { label: 'PROBABLE', value: 'PROBABLE' },
    { label: 'POSSIBLE', value: 'POSSIBLE' },
    { label: 'FAIBLE', value: 'FAIBLE' },
    { label: 'RARISSIME', value: 'RARISSIME' }
  ];

  readonly categories = [
    { label: 'RISQUES ENVIRONNEMENTAUX', value: 'RISQUES_ENVIRONNEMENTAUX' },
    { label: 'RISQUES TECHNIQUES', value: 'RISQUES_TECHNIQUES' },
    { label: 'RISQUES FINANCIERS', value: 'RISQUES_FINANCIERS' },
    { label: 'RISQUES CONTRACTUELS', value: 'RISQUES_CONTRACTUELS' },
    { label: 'RISQUES DE SÉCURITÉ', value: 'RISQUES_SECURITE' }
  ];

  readonly piecesJustificatives = [
    {label: 'Contrat physique signé'},
  ];

  marcheSelected: any;
  maitreOuvrageSelected: any;
  maitreOuvrageDSelected: any;
  chefSelected: any;
  selectedTiers: any;
  dataOfLots: any[] = [];
  dataOfTiers: any[] = [];

  montantRetenueGarantie = 0
  montantPourcentageAvance = 0
  montantPourcentagePenalite = 0

  montantTVA = 0
  montantTvaET = 0
  montantTvaMC = 0

  constructor(
      private formBuilder: FormBuilder,
      private emitter: EmitterService,
      public activeModal: NgbActiveModal,
      private localeService: BsLocaleService,
      private uploadService: FolderUploadService,
      private contratMarcheService: ContratMarcheService,
      private marcheService: MarcheService,
      private lotService: LotService,
      private tiersService: FournisseurService
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.initForm();
    this.edit = this.modalRefData?.edit;
    this.contrat = this.modalRefData?.contrat;
    this.marche = this.modalRefData?.marche;

    this.getMarche();
    this.getLots();

    if (this.edit && this.contrat?.uuid) {
      this.title = `Modifier le contrat marché: ${this.contrat.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un contrat marché";
    }
  }

  private initForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      numero: [null, [Validators.required]],
      contratSigne: ['OUI', [Validators.required]],
      groupeTiers: [this.marche?.typeAO || null, [Validators.required]],

      lots: [null],
      sousProjets: [null],
      dateSign: [null],
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      dureeP: [0, [Validators.required, Validators.min(1)]],
      montant: [null, [Validators.required, Validators.min(0)]],

      typeAttributaire: ['UNIQUE', [Validators.required]],
      chef: [null],
      tiers: [null, [Validators.required]],

      maitreOuvrage: [null, [Validators.required]],
      maitreOuvrageD: [null, [Validators.required]],

      marche: [null, [Validators.required]],

      dateSignT: [null],
      dateSignAC: [null],
      dateAM: [null],

      montantET: [0, [Validators.required, Validators.min(0)]],
      montantMC: [0, [Validators.required, Validators.min(0)]],
      retenueGarantie: [0, [Validators.min(0), Validators.max(100)]],
      prcAvance: [0, [Validators.min(0), Validators.max(100)]],
      prcPenalite: [0, [Validators.min(0), Validators.max(100)]],

      risques: this.formBuilder.array([]),
    });

    // Ajouter des validators conditionnels pour les dates de signature
    this.form.get('contratSigne')?.valueChanges.subscribe(value => {
      this.updateSignatureValidators(value === 'OUI');
    });

    this.risqueForm = this.formBuilder.group({
      id: [null],
      uuid: [null],
      categorie: ['RISQUES_ENVIRONNEMENTAUX', [Validators.required]],
      libelle: [null, [Validators.required]],
      niveau: ['MINEUR', [Validators.required]],
      probabilite: ['QUASI_INEVITABLE', [Validators.required]],
      impact: [null, [Validators.required]],
    });
  }

  private updateSignatureValidators(isRequired: boolean): void {
    const dateFields = ['dateSign', 'dateSignT', 'dateSignAC', 'dateAM'];

    dateFields.forEach(field => {
      const control = this.form.get(field);
      if (control) {
        control.clearValidators();
        if (isRequired) {
          control.setValidators([Validators.required]);
        }
        control.updateValueAndValidity();
      }
    });
  }

  private editForm(): void {
    if (!this.edit || !this.contrat) return;

    const data = { ...this.contrat };

    console.log('data', data);

    // Conversion des dates
    const dateFields = ['dateD', 'dateF', 'dateSign', 'dateSignT', 'dateSignAC', 'dateAM'];
    dateFields.forEach(field => {
      if (data[field]) {
        data[field] = DateHelperService.fromJsonDate(data[field]);
      }
    });

    // Gestion des risques
    if (data.risques?.length > 0) {
      data.risques.forEach((item: any) => {
        this.risques.push(
            this.formBuilder.group({
              id: [item.id],
              uuid: [item.uuid],
              categorie: [item.categorie],
              libelle: [item.libelle],
              niveau: [item.niveau],
              probabilite: [item.probabilite],
              impact: [item.impact],
            })
        );
      });
    }

    this.form.patchValue(data);

    // Mise à jour des sélections
    this.updateSelections(data);

    // Chargement des fichiers
    this.loadFiles();
  }

  private updateSelections(data: any): void {
    // Maître d'ouvrage
    this.maitreOuvrageSelected = data.maitreOuvrage || null;
    this.f['maitreOuvrage'].setValue(data.maitreOuvrage?.uuid || null);

    this.maitreOuvrageDSelected = data.maitreOuvrageD || null;
    this.f['maitreOuvrageD'].setValue(data.maitreOuvrageD?.uuid || null);

    // Lots
    if (data.lots?.length > 0) {
      const arrayOfLots = data.lots.map((item: any) => item.uuid);
      this.dataOfLots = arrayOfLots;
      this.f['lots'].setValue(arrayOfLots);
    }

    // Gestion des tiers selon le type d'attributaire
    if (data.typeAttributaire === 'GROUPEMENT') {
      this.chefSelected = data.chef || null;
      this.f['chef'].setValue(data.chef?.uuid || null);

      if (data.tiers?.length > 0) {
        const arrayOfTiers = data.tiers.map((item: any) => item.uuid);
        this.dataOfTiers = arrayOfTiers;
        this.f['tiers'].setValue(arrayOfTiers);
      }
    } else {
      this.selectedTiers = data.tiers?.[0] || null;
      this.f['tiers'].setValue(data.tiers?.[0]?.uuid || null);
    }
  }

  private loadFiles(): void {
    if (this.contrat?.folder) {
      this.filesContent = this.uploadService.onLoadFiles(this.contrat.folder);
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  getLots(): void {
    if (!this.marche?.uuid) {
      this.lots = [];
      return;
    }

    const subscription = this.lotService.index(this.marche.uuid).subscribe({
      next: (res) => {
        this.lots = res || [];
      },
      error: (error) => {
        console.error('Erreur lors du chargement des lots:', error);
        this.lots = [];
      }
    });

    this.unsubscribe.push(subscription);
  }

  getMarche(): void {
    if (!this.marche?.uuid) {
      this.marche = null;
      return;
    }

    const subscription = this.marcheService.show(this.marche.uuid).subscribe({
      next: (res) => {
        if (res) {
          console.log(res);
          this.marche = res;
          this.marcheSelected = this.marche;
          this.setMarcheUuid(this.marche.uuid);
        } else {
          this.marche = null;
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement du marché:', error);
        this.marche = null;
      }
    });

    this.unsubscribe.push(subscription);
  }

  getTiers(): void {
    if (!this.marche?.typeAO) {
      this.tiers = [];
      return;
    }

    const subscription = this.tiersService.index(this.marche.typeAO).subscribe({
      next: (res) => {
        console.log(res);
        this.tiers = res || [];
      },
      error: (error) => {
        console.error('Erreur lors du chargement des tiers:', error);
        this.tiers = [];
      }
    });

    this.unsubscribe.push(subscription);
  }

  onChangeDate(): void {
    const dateD = this.f['dateD'].value;
    const dateF = this.f['dateF'].value;

    if (dateD && dateF) {
      const isValidDateRange = DateHelperService.compareNgbDateStruct(dateD, dateF);
      if (!isValidDateRange) {
        Swal.fire(
            'Attention !',
            'La date de début ne peut être supérieure à la date de fin !',
            'warning'
        );
        this.form.get('dateF')?.reset();
      }
    }
  }

  setMarcheUuid(marcheUuid: string): void {
    this.loading = false;

    if (!marcheUuid) {
      this.lots = [];
      this.f['marche'].setValue(null);
      return;
    }

    this.isLoadingVisible = true;

    const marcheSubscription = this.marcheService.show(marcheUuid).subscribe({
      next: (res: any) => {
        console.log(res);
        if (res) {
          this.marche = res;
          this.f['marche'].setValue(this.marche.uuid);
          this.f['groupeTiers'].setValue(this.marche.typeAO);
          this.getTiers();
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement du marché:', error);
        this.isLoadingVisible = false;
      }
    });

    const lotSubscription = this.lotService.index(marcheUuid).subscribe({
      next: (res: any) => {
        console.log(res);
        this.lots = res || [];
        this.isLoadingVisible = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des lots:', error);
        this.lots = [];
        this.isLoadingVisible = false;
      }
    });

    this.unsubscribe.push(marcheSubscription, lotSubscription);
  }

  onSelectingLots(values: string[]): void {
    console.log(values);

    if (!values?.length) {
      this.resetLotDependentFields();
      return;
    }

    const selectedLots = values.map(uuid =>
        this.lots.find(item => item.uuid === uuid)
    ).filter(Boolean);

    this.calculateLotData(selectedLots);
  }

  private resetLotDependentFields(): void {
    this.f['dateD'].setValue(null);
    this.f['dateF'].setValue(null);
    this.f['dureeP'].setValue(0);
    this.f['numero'].setValue(null);
  }

  private calculateLotData(lots: any[]): void {
    const startDates: Date[] = [];
    const endDates: Date[] = [];
    let dureePTotal = 0;
    const numeros: string[] = [];

    lots.forEach(lot => {
      dureePTotal += lot.delai || 0;
      startDates.push(new Date(lot.dateD));
      endDates.push(new Date(lot.dateF));
      numeros.push(lot.projet?.numero || lot.numero);
    });

    console.log(startDates, endDates);

    const numero = numeros.length > 1 ? numeros.join(' - ') : numeros[0];
    const dateD = new Date(Math.min(...startDates.map(d => d.getTime())));
    const dateF = new Date(Math.max(...endDates.map(d => d.getTime())));

    console.log(dateD, dateF);

    this.f['dateD'].setValue(DateHelperService.fromJsonDate(dateD));
    this.f['dateF'].setValue(DateHelperService.fromJsonDate(dateF));
    this.f['dureeP'].setValue(dureePTotal);
    this.f['numero'].setValue(numero);

    // Mise à jour du maître d'ouvrage
    if (this.marche?.groupeProjet?.maitreO) {
      const maitreOuvrage = this.marche.groupeProjet.maitreO;
      this.f['maitreOuvrage'].setValue(maitreOuvrage.uuid);
      this.maitreOuvrageSelected = maitreOuvrage;
    }
  }

  setChefUuid(chefUuid: string): void {
    console.log(chefUuid);
    this.f['chef'].setValue(chefUuid || null);
  }

  setMaitreOuvrageUuid(uuid: string): void {
    this.f['maitreOuvrage'].setValue(uuid || null);
  }

  setMaitreOuvrageDUuid(uuid: string): void {
    this.f['maitreOuvrageD'].setValue(uuid || null);
  }

  addRisque(): void {
    if (!this.risqueForm.valid) {
      Object.keys(this.risqueForm.controls).forEach(key => {
        this.risqueForm.get(key)?.markAsTouched();
      });
      return;
    }

    const risqueData = this.risqueForm.value;
    const risqueGroup = this.formBuilder.group({
      id: [null],
      uuid: [null],
      categorie: [risqueData.categorie || 'RISQUES_ENVIRONNEMENTAUX'],
      libelle: [risqueData.libelle, [Validators.required]],
      niveau: [risqueData.niveau || 'MINEUR'],
      probabilite: [risqueData.probabilite || 'QUASI_INEVITABLE'],
      impact: [risqueData.impact, [Validators.required]]
    });

    this.risques.push(risqueGroup);
    this.risqueForm.reset({
      categorie: 'RISQUES_ENVIRONNEMENTAUX',
      niveau: 'MINEUR',
      probabilite: 'QUASI_INEVITABLE'
    });
  }

  onDeleteRisque(item: any, index: number): void {
    this.risques.removeAt(index);
  }

  onConfirm(): void {
    this.submitted = true;
    console.log(this.form);

    if (this.form.invalid) {
      this.markFormGroupTouched(this.form);
      return;
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-primary ms-2",
        cancelButton: "btn btn-danger"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Enregistrement",
      text: "Voulez-vous effectuer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      }
    });
  }

  private markFormGroupTouched(formGroup: UntypedFormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof UntypedFormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  onSubmit(): void {
    if (!this.form.valid) {
      return;
    }

    this.loading = true;
    console.log(this.form);

    const form = this.form.getRawValue();
    const file = this.uploadService.getDataFileUpload();
    const files = this.uploadService.getDataFolderUpload();
    const data = this.uploadService.onSaveFormData(form, files, file);

    const subscription = this.contratMarcheService.add(data).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.loading = false;
          const action = this.form.value.uuid ? 'MARCHE_UPDATED' : 'MARCHE_ADD';
          this.emitter.emit({action, payload: res.data});
          this.activeModal.close('new');
        }
        this.emitter.stopLoading();
      },
      error: (error) => {
        console.error('Erreur lors de la soumission:', error);
        this.submitted = false;
        this.loading = false;
        this.emitter.stopLoading();
      }
    });

    this.unsubscribe.push(subscription);
  }

  goToPreviousStep(): void {
    if (this.step > 1) {
      this.step--;
    }
  }

  goToNextStep(): void {
    // Validation par étapes
    if (!this.validateCurrentStep()) {
      return;
    }

    if (this.step <= 3) {
      this.step++;
    }
  }

  private validateCurrentStep(): boolean {
    switch (this.step) {
      case 1:
        // return this.validateStep1();
        return true;
      case 2:
        return true; // Les risques sont optionnels
      case 3:
        return true; // Les fichiers sont optionnels
      default:
        return true;
    }
  }

  private validateStep1(): boolean {
    const requiredFields = [
      'marche', 'numero', 'contratSigne', 'dateD', 'dateF',
      'dureeP', 'montant', 'typeAttributaire', 'tiers',
      'maitreOuvrage', 'maitreOuvrageD', 'montantET', 'montantMC'
    ];

    const contratSigne = this.f['contratSigne'].value;
    if (contratSigne === 'OUI') {
      requiredFields.push('dateSign', 'dateSignT', 'dateSignAC', 'dateAM');
    }

    for (const field of requiredFields) {
      const control = this.form.get(field);
      if (!control?.value) {
        control?.markAsTouched();
        return false;
      }
    }

    return true;
  }

  onClose(): void {
    this.form.reset();
    this.activeModal.close('ferme');
  }

  // Getters
  get risques(): FormArray {
    return this.form.get('risques') as FormArray;
  }

  get f() {
    return this.form.controls;
  }

  get r() {
    return this.risqueForm.controls;
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

  calculMontant(field): void {
    console.log(field);
    let montant = 0;
    if (field && this.f['montant'].value) {
      montant = (this.f[field].value * this.f['montant'].value) / 100;
      if (field == 'retenueGarantie') {
        this.montantRetenueGarantie = montant
      } else if (field == 'prcAvance') {
        this.montantPourcentageAvance = montant
      } else {
        this.montantPourcentagePenalite = montant
      }
    } else {
      if (this.f['montant'].value && field == null) {
        if (this.f['retenueGarantie'].value) {
          montant = (this.f['retenueGarantie'].value * this.f['montant'].value) / 100;
          this.montantRetenueGarantie = montant
        }
        if (this.f['prcAvance'].value) {
          montant = (this.f['prcAvance'].value * this.f['montant'].value) / 100;
          this.montantPourcentageAvance = montant
        }
        if (this.f['prcPenalite'].value) {
          montant = (this.f['prcPenalite'].value * this.f['montant'].value) / 100;
          this.montantPourcentagePenalite = montant
        }
      }
    }
    this.calculMontantTva()
  }

  calculMontantTva() {
    let montanTva = 0;
    if (this.f['montant'].value) {
      montanTva = (18 * this.f['montant'].value) / 100;
      this.montantTVA = montanTva
    }
    if (this.f['montantET'].value) {
      montanTva = (18 * this.f['montantET'].value) / 100;
      this.montantTvaET = montanTva
    }
    if (this.f['montantMC'].value) {
      montanTva = (18 * this.f['montantMC'].value) / 100;
      this.montantTvaMC = montanTva
    }
  }
}