import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Component, OnInit, ViewChild, ChangeDetectorRef, AfterContentChecked } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Globals } from '@core/theme/shared/utils/globals';
import { Location } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { WizardComponent } from 'angular-archwizard';
import { EmitterService } from '@core/services/extra/emitter.service';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';
import { CorpsMetier } from '@core/models/tiers/corps-metier';
import { CorpsMetierService } from '@core/services/tiers/corps-metier.service';
import { CountryService } from '@core/services/other/country.service';
import { Country } from '@core/models/extra/country';
import { CategorieService } from '@core/services/tiers/categorie.service';
import { Categorie } from '@core/models/tiers/categorie';
import { TaxeService } from '@core/services/tiers/taxe.service';
import { Taxe } from '@core/models/tiers/taxe';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Optional } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { DateHelperService } from '@core/helpers/date-helper.service';

@Component({
  selector: 'app-fournisseur-add',
  templateUrl: './fournisseur-add.component.html',
  styleUrl: './fournisseur-add.component.scss'
})
export class FournisseurAddComponent implements OnInit {

  validation = GlobalComponent.validation;
  // @ViewChild(WizardComponent, { static: false }) public wizard: WizardComponent;
  form!: UntypedFormGroup;
  id: any;
  loading: boolean = false;
  generalForm: FormGroup;
  title: string = "Ajouter un tiers";
  step: any;
  fournisseur!: Fournisseur;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  modalRefData: any;
  fileQualiteName: any;
  fileAuditName: any;
  bilanComptaName: any;
  fileAssuranceName: any;
  fileFailiteName: any;
  fileRegistreName: any;
  fileStatutName: any;
  fileCnpsName: any;
  isEditMode: boolean = false;
  fileOrganigrammeName: any;
  EtatFinanceName: any;
  selectedMetier: any[] = [];

  EtatFinance: any[] = [];
  bilanComptable: any[] = [];
  unsubscribe: Subscription[] = [];

  filePieceName: any;
  fileDfeName: any;
  fileBonRealisaName: any
  selectedFiles: FileList[] = [] = [];
  metierList: CorpsMetier[] = []
  metiers: Array<CorpsMetier> = []
  categorieSelected: any
  categorieFournisseur: Categorie;
  paysSelected: any
  public filesList = [];
  stepInformation: boolean = false;
  stepFinance: boolean = false;
  stepQualiteAudit: boolean = false;
  stepRH: boolean = false;
  stepDocument: boolean = false;
  StepProjet: boolean = false;
  datasMetiers: any[] = []
  datasTaxes: any[] = []
  datasGroupes: any[] = []
  dataStatutEntre: any = []
  dataDfe: any = []
  dataQualite: any = []
  dataAudit: any = []
  dataFailite: any = []
  dataAssurance: any = []
  dataCNPS: any = []
  dataOrganigramme: any = []
  editRegistre: boolean = false
  editStatutEntre: boolean = false
  editDfe: boolean = false
  editQualite: boolean = false
  editAudit: boolean = false
  editFailite: boolean = false
  editAssurance: boolean = false
  editCNPS: boolean = false
  editOrganigramme: boolean = false
  editEtat: boolean = false
  editBilan: boolean = false
  editBonRealisation: boolean = false
  datafinance1: any
  datafinance1Name: any
  datafinance2: any
  submitted: boolean = false;
  country: Country;
  isDisabled = true; 
  

  typeRow = [
    { label: 'Particulier', value: 'PARTICULIER' },
    { label: 'Entreprise', value: 'ENTREPRISE' },
  ];

  groupeRow = [
    { label: 'Fournisseur', value: 'FOURNISSEUR' },
    { label: 'Prestataire', value: 'PRESTATAIRE' },
    { label: 'Fournisseur & Prestataire', value: 'FOURNISSEUR_PRESTATAIRE' },
    { label: 'Bureau d\'études', value: 'BUREAU_ETUDE' },
    { label: 'Mission de contrôles', value: 'MISSION_CONTROLE' },
    { label: 'Entreprise de travaux', value: 'ENTREPRISE_TRAVAUX' },
    { label: 'Assurance', value: 'ASSURANCE' },
    { label: 'Garage', value: 'GARAGE' },
    { label: 'Hydrocarbure', value: 'HYDROCARBURE' },
    { label: 'Impôt', value: 'IMPOT' },
    { label: 'Cabinet d\’étude environnemental et social', value: 'ETUDE_PAR' },
    { label: 'Mairie', value: 'MAIRIE' },
    { label: 'ONG', value: 'ONG' },
    { label: "Cabinet d'étude", value: 'CABINET_ETUDE' },
  ];

  corpsRow = [
    { label: 'Fournisseur & Prestataire', value: 'FOURNISSEUR_PRESTATAIRE' },
    { label: 'Bureau d\'études', value: 'BUREAU_ETUDE' },
    { label: 'Mission de contrôles', value: 'MISSION_CONTROLE' },
    { label: 'Entreprise de travaux', value: 'ENTREPRISE_TRAVAUX' },
    { label: 'Assurance', value: 'ASSURANCE' },
    { label: 'Garage', value: 'GARAGE' },
    { label: 'Hydrocarbure', value: 'HYDROCARBURE' },
    { label: 'Impôt', value: 'IMPOT' },
    { label: 'Cabinet d\’étude environnemental et social', value: 'ETUDE_PAR' },
    { label: 'Mairie', value: 'MAIRIE' },
    { label: 'ONG', value: 'ONG' },
    { label: "Cabinet d'étude", value: 'CABINET_ETUDE' },
  ];

  civiliteRow = [
    { label: 'Monsieur', value: 'Mr' },
    { label: 'Madame', value: 'Mme' },
    { label: 'Mademoiselle', value: 'Mlle' }
  ];

  pieceRow = [
    { label: 'Carte d\'identité', value: 'CNI' },
    { label: 'Attestation d\'identité', value: 'ATTESTATION' },
    { label: 'Carte Consulaire', value: 'CATRE_CONSULAIRE' },
    { label: 'Passeport', value: 'PASSEPORT' },
    { label: 'Permis de conduire', value: 'PERMIS_CONDUIRE' },
    { label: 'Autres pieces', value: 'AUTRE' }
  ];

  categorieRow = [
    { label: 'Particuliers', value: 'PARTICULIERS' },
    { label: 'PME', value: 'PME' },
    { label: 'PMI', value: 'PMI' },
  ];

  prestationRow = [
    { label: 'Services', value: 'SERVICES' },
    { label: 'Produits', value: 'PRODUITS' },
    { label: 'Produits et Service', value: 'PRODUITS_SERVICES' },
  ];

  demarcheRow = [
    { label: 'Oui', value: 'OUI' },
    { label: 'Non', value: 'NON' },
  ];

  piecesJustificatives = [
    { label: 'Attestation de mise à jour CNPS *' },
    { label: 'Attestation de regularité fiscale *' },
    { label: 'Attestation d`\'assurance *' },
    { label: 'Le registre de commerce *' },
    { label: 'Satut de l\'entreprise *' },
    { label: 'Organigramme *' },
    { label: 'Attestation de non faillite' },
    { label: 'Dernier bilan comptable *' },
    { label: 'Niveau d\'endettement' },
  ];

  tiersTypeRow = [
    { label: 'FONCTIONNEMENT', value: 'FONCTIONNEMENT' },
    { label: 'MOD', value: 'MOD' }
  ];

  taxeList: Taxe[] = [];

  constructor(
    // public activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private fournisseurService: FournisseurService,
    private uploadService: FolderUploadService,
    private emitter: EmitterService,
    @Optional() public activeModal: NgbActiveModal,
    private corpsMetierService: CorpsMetierService,
    private countryService: CountryService,
    private categorieFournisseurService: CategorieService,
    private taxeService: TaxeService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private cdref: ChangeDetectorRef
  ) {
    // this.edit = this.fournisseurService.edit;
    this.fournisseur = this.fournisseurService.getFournisseur();
    
    // this.title = (!this.edit) ? 'Ajouter un nouveau tiers' : 'Modifier le tiers ' + this.fournisseur.nom;
    this.getCorpsMetiers();
    this.getTaxes();
    this.initForm();
  }

  ngOnInit(): void {
    this.editForm();
    this.step = 1;
    this.edit = this.modalRefData?.edit;
    this.fournisseur = this.modalRefData?.fournisseur;
    this.id = this.route.snapshot.paramMap.get('id');
    this.isEditMode = this.id !== 'new';

    // Si on est en mode édition, on récupère toutes les données existantes pour pré-remplir le formulaire
    if (this.isEditMode) {
      this.fournisseurService.show(this.id).subscribe((res: any) => {
        if (res) {
          this.fournisseur = res;
          this.edit = true;
          this.title = this.fournisseur ? `Modifier le tiers: ${this.fournisseur.nom}` : "Ajouter le tiers";
          // Remplir le formulaire avec toutes les données existantes
          if (this.form && this.fournisseur) {
            // Patch des champs simples
            this.form.patchValue({
              ...this.fournisseur,
              pays: this.fournisseur.pays?.uuid || null,
              categorie: this.fournisseur.categorie?.uuid || null,
              metiers: this.fournisseur.metiers?.map(m => m.uuid) || [],
              groupe: this.fournisseur.groupe || [],
              civilite: this.fournisseur.civilite || null,
              sexe: this.fournisseur.sexe || null,
              tiersType: this.fournisseur.tiersType || null,
              prestation: this.fournisseur.prestation || null,
              demarcheQualite: this.fournisseur.demarcheQualite || null,
              auditInterne: this.fournisseur.auditInterne || null,
              realisation: this.fournisseur.realisation || null,
              chiffAffaire: this.fournisseur.chiffAffaire || null,
            });

            // Patch des FormArray et champs complexes

            // Groupe (multi-select)
            if (this.fournisseur.groupe && Array.isArray(this.fournisseur.groupe)) {
              this.datasGroupes = this.fournisseur.groupe;
              this.f['groupe'].setValue(this.fournisseur.groupe);
            }

            // Métiers (multi-select)
            if (this.fournisseur.metiers && Array.isArray(this.fournisseur.metiers)) {
              const tabMetiers = this.fournisseur.metiers.map(m => m.uuid);
              this.selectedMetier = this.fournisseur.metiers;
              this.metiers = this.fournisseur.metiers;
              this.datasMetiers = tabMetiers;
              this.f['metiers'].setValue(tabMetiers);
            }

            // Catégorie
            this.categorieSelected = this.fournisseur.categorie;
            if (this.fournisseur.categorie) {
              this.f['categorie'].setValue(this.fournisseur.categorie.uuid);
            }

            // Pays
            this.paysSelected = this.fournisseur.pays;
            if (this.fournisseur.pays) {
              this.f['pays'].setValue(this.fournisseur.pays.uuid);
            }

            // Dates (formatage JJ/MM/AAAA)
            function formatFrenchDateTime(dateStr) {
              if (!dateStr) return null;
              const date = new Date(dateStr);
              if (isNaN(date.getTime())) return dateStr;
              const day = ('0' + date.getDate()).slice(-2);
              const month = ('0' + (date.getMonth() + 1)).slice(-2);
              const year = date.getFullYear();
              return `${day}/${month}/${year}`;
            }
            if (this.fournisseur.dateN) this.f['dateN'].setValue(formatFrenchDateTime(this.fournisseur.dateN));
            if (this.fournisseur.dateExpire) this.f['dateExpire'].setValue(formatFrenchDateTime(this.fournisseur.dateExpire));
            if (this.fournisseur.dateDelivre) this.f['dateDelivre'].setValue(formatFrenchDateTime(this.fournisseur.dateDelivre));

            // Banques (FormArray)
            if (this.fournisseur.banques && Array.isArray(this.fournisseur.banques) && this.tiersBanque) {
              this.tiersBanque.clear();
              this.fournisseur.banques.forEach(item => {
                this.tiersBanque.push(
                  this.formBuilder.group({
                    id: [item.id],
                    uuid: [item.uuid],
                    domiciliationBancaire: [item.libelle],
                    compteBancaire: [item.compteBancaire]
                  })
                );
              });
            }

            // Informations financières (FormArray)
            if (this.fournisseur.informationFinancieres && Array.isArray(this.fournisseur.informationFinancieres) && this.informationFinancieres) {
              this.f['chiffAffaire'].setValue('OUI');
              this.informationFinancieres.clear();
              this.fournisseur.informationFinancieres.forEach(item => {
                this.informationFinancieres.push(
                  this.formBuilder.group({
                    id: [item.id],
                    uuid: [item.uuid],
                    annee: [item.annee],
                    activite: [item.activite],
                    montant: [item.montant],
                    etat: [item.etat],
                    etatFinName: [
                      (item.folder && item.folder.files && item.folder.files.find(file => file.name === ('Etat financier année ' + item.annee)))
                        ? item.folder.files.find(file => file.name === ('Etat financier année ' + item.annee)).name
                        : null
                    ],
                    bilanCompta: [item.bilanCompta],
                    bilanComptaName: [
                      (item.folder && item.folder.files && item.folder.files.find(file => file.name === ('Bilan comptable année ' + item.annee)))
                        ? item.folder.files.find(file => file.name === ('Bilan comptable année ' + item.annee)).name
                        : null
                    ],
                  })
                );
              });
            }

            // Taxes (FormArray)
            if (this.fournisseur.taxes && Array.isArray(this.fournisseur.taxes) && this.taxes) {
              this.taxes.clear();
              this.fournisseur.taxes.forEach(taxe => {
                this.taxes.push(this.formBuilder.group({
                  id: [taxe.id],
                  uuid: [taxe.uuid],
                  libelle: [taxe.libelle],
                  valeur: [taxe.valeur],
                }));
              });
            }

            // Projets (FormArray)
            if (this.fournisseur.projets && Array.isArray(this.fournisseur.projets) && this.projets) {
              this.f['realisation'].setValue('OUI');
              this.projets.clear();
              this.fournisseur.projets.forEach(item => {
                this.projets.push(
                  this.formBuilder.group({
                    id: [item.id],
                    uuid: [item.uuid],
                    intitule: [item.intitule],
                    annee: [item.annee],
                    duree: [item.duree],
                    maitreOuvrage: [item.maitreOuvrage],
                    budget: [item.budget],
                    bonRealisa: [item.bonRealisa],
                    bonRealisaFileName: [item.bonRealisaFileName],
                    description: [item.description],
                  })
                );
              });
            }

            // Patch des fichiers et autres champs spécifiques si besoin
            // (à compléter selon la structure de vos données et du formulaire)
          }
        }
      });
    }
  }

  // ngAfterContentChecked() {
  //   this.cdref.detectChanges();
  // }

  getCorpsMetiers() {
    this.corpsMetierService.index().subscribe(
      (res) => {
        this.metiers = res || [];
      },
      (error) => {
        this.metiers = [];
      }
    );
  }

 
  getTaxes() {
    this.taxeList = [];
    this.taxeService.index().subscribe(
      (res) => {
        if (Array.isArray(res)) {
          res.forEach(elt => {
            this.taxeList.push({
              id: elt.id,
              uuid: elt.uuid,
              codeTaux: elt.codeTaux,
              libelle: elt.libelle,
              valeur: elt.valeur,
            });
          });
        }
      },
      (error) => {
        this.taxeList = [];
      }
    );
  }

  findTypeTaxe(uuid) {
    if(uuid){
      let taxe = this.taxeList.find(elt => elt.uuid = uuid);
      return taxe.libelle;
    }
  }

  onNature() {
    if (this.f['type'].value === 'PARTICULIER') {
      this.form.get('civilite').setValidators(Validators.required);
    } else if (this.f['type'].value === 'ENTREPRISE') {
      this.form.get('civilite').clearValidators();
    }
    this.form.get('civilite').updateValueAndValidity();
  }

  onSexe() {
    if (this.f['civilite'].value === 'Mr') {
      this.f['sexe'].setValue('Masculin');
    } else if (this.f['civilite'].value === 'Mme') {
      this.f['sexe'].setValue('Féminin');
    } else if (this.f['civilite'].value === 'Mlle') {
      this.f['sexe'].setValue('Féminin');
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      //INFORMATIONS SUR LE TIERS
      groupe: ['FOURNISSEUR', [Validators.required]],//Type de tiers (Fournisseur ou prestataire)
      type: ['PARTICULIER', [Validators.required]],//Nature du tiers (Entreprise ou particulier)
      categorie: [null], //  -- Vérifier -- (Type MOD)
      tiersType: ['FONCTIONNEMENT'], //Catégorie (Fonctionnement ou MOD),
      metiers: [null, [Validators.required]], //Corps de métier
      civilite: [null],
      nom: [null, [Validators.required]],
      sexe: [null],
      dateN: [null],
      lieuN: [null],
      metier: [null],// -- Vérifier --
      //LOCALISATION DU TIERS
      nationalite: [null],
      siege: [null],
      pays: [null, [Validators.required]],
      ville: [null],
      commune: [null],
      quartier: [null],
      //AUTRES
      email: [null, [Validators.required]],
      adressePostal: [null],
      contact: [null, [Validators.required]],
      numRegistre: [null],
      piece: [null], //Nature de la pièce
      pieceRepresentant: [null],
      dateOldPieceRepresentant: [null],
      numPiece: [null],
      dateDelivre: [null],
      dateExpire: [null],
      juridique: [null],
      compte: [null],//Compte contribuable
      prestation: [null],
      registreCom: [null],
      statutEntreprise: [null],
      dfe: [null],
      //Informations financières du tiers
      capital: [null],
      tiersBanque: this.formBuilder.array(this.itemTiersBanque()),//domiciliationBancaire & compteBancaire
      chiffAffaire: ['NON'],//Chiffre d'affaire des 3 dernieres années
      informationFinancieres: this.formBuilder.array(this.itemAnnee()),
      taxes: this.formBuilder.array(this.itemTiersTaxe()),//this.itemTiersTaxe()
      //Qualité et Audit du tiers
      demarcheQualite: ['NON'],
      demarcheQualiteFile: [null],
      dateOlddemarcheQualiteFile: [null],
      auditInterne: ['NON'],
      auditInterneFile: [null],
      dateOldauditInterneFile: [null],
      attesNonFailite: ['NON'],
      failiteFile: [null],
      dateOldfailiteFile: [null],
      assuranceFile: [null],
      dateOldassuranceFile: [null],
      fiscale: [null],//??
      assurance: [null],//??
      //Ressources Humaines
      permanent: [null], //Personnel permanent
      temporaire: [null], //Personnel temporaire
      effectifTotal: [null],
      declaresCnps: [null], //Employés déclarés à la CNPS
      cnps: [null],//Attestation de mise à jour CNPS
      dateOldcnps: [null],//D'ate d'expiration Attestation de mise à jour CNPS
      organigramme: [null],
      //Projets réalisé
      realisation: ['NON'], //Avez-vous déjà realisé des projets ?
      projets: this.formBuilder.array(this.itemProjetRealise()),
      budget: [null],//?
      etat: [null],//?
      bonRealisa: [null]
    })
  };

  editForm(){
    if (this.edit) {
      const data = { ...this.fournisseurService.getFournisseur() };
      this.fournisseur = data;
      this.form.patchValue(data);
      console.log('edit data', data);

      // Groupes
      const tabGroupes = [];
      const groupes = data.groupe || [];
      if (groupes.length > 0) {
        groupes.forEach((item) => {
          tabGroupes.push(item);
        });
        this.datasGroupes = tabGroupes;
        this.f['groupe'].setValue(tabGroupes);
      }

      // Sexe
      if (data.civilite === 'Mr') {
        this.f['sexe'].setValue('Masculin');
      } else {
        this.f['sexe'].setValue('Féminin');
      }

      // Métiers
      const tabMetiers = [];
      const metiers = data.metiers || [];
      if (metiers.length > 0) {
        this.selectedMetier = metiers;
        this.metiers = metiers;
        metiers.forEach((item) => {
          tabMetiers.push(item.uuid);
        });
        this.datasMetiers = tabMetiers;
        this.f['metiers'].setValue(tabMetiers);
      }

      // Catégorie
      this.categorieSelected = data.categorie;
      if (data.categorie !== null && data.categorie !== undefined) {
        this.f['categorie'].setValue(data.categorie.uuid);
      }

      // Dates (corriger DateHelperService manquant)
      // Si DateHelperService n'est pas importé, commenter ou remplacer par une fonction locale
      // Correction : remplacer DateHelperService par une fonction locale pour formater les dates au format français JJ/MM/AAAA
      function formatFrenchDateTime(dateStr) {
        if (!dateStr) return null;
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return dateStr;
        const day = ('0' + date.getDate()).slice(-2);
        const month = ('0' + (date.getMonth() + 1)).slice(-2);
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
      }
      data.dateN = formatFrenchDateTime(data.dateN);
      data.dateExpire = formatFrenchDateTime(data.dateExpire);
      data.dateDelivre = formatFrenchDateTime(data.dateDelivre);

      // Pays
      this.paysSelected = data.pays;
      if (data.pays && data.pays.uuid) {
        this.f['pays'].setValue(data.pays.uuid);
      }

      // Banques
      if (data.banques && data.banques.length > 0) {
        data.banques.forEach((item) => {
          this.tiersBanque.push(
            this.formBuilder.group({
              id: [item.id],
              uuid: [item.uuid],
              domiciliationBancaire: [item.libelle],
              compteBancaire: [item.compteBancaire]
            })
          );
        });
      }

      // Informations financières
      if (data.informationFinancieres && data.informationFinancieres.length > 0) {
        this.f['chiffAffaire'].setValue('OUI');
        this.informationFinancieres.controls = [];
        data.informationFinancieres.forEach((item) => {
          this.informationFinancieres.push(
            this.formBuilder.group({
              id: [item.id],
              uuid: [item.uuid],
              annee: [item.annee],
              activite: [item.activite],
              montant: [item.montant],
              etat: [item.etat],
              etatFinName: [
                (item.folder && item.folder.files && item.folder.files.find(file => file.name === ('Etat financier année ' + item.annee)))
                  ? item.folder.files.find(file => file.name === ('Etat financier année ' + item.annee)).name
                  : null
              ],
              bilanCompta: [item.bilanCompta],
              bilanComptaName: [
                (item.folder && item.folder.files && item.folder.files.find(file => file.name === ('Bilan comptable année ' + item.annee)))
                  ? item.folder.files.find(file => file.name === ('Bilan comptable année ' + item.annee)).name
                  : null
              ],
            })
          );
        });
      }

      // Taxes
      if (data.taxes && data.taxes.length > 0) {
        data.taxes.forEach((item) => {
          this.taxes.push(
            this.formBuilder.group({
              id: [item.id],
              uuid: [item.uuid],
              libelle: [item.libelle],
              valeur: [item.valeur],
            })
          );
        });
      } else {
        this.addTiersTaxe();
      }

      // Projets réalisés
      if (data.projets && data.projets.length > 0) {
        this.f['realisation'].setValue('OUI');
        this.projets.controls = [];
        data.projets.forEach((item) => {
          this.projets.push(
            this.formBuilder.group({
              id: [item.id],
              uuid: [item.uuid],
              type: [item.type],
              libelle: [item.libelle],
              annee: [item.annee],
              duree: [item.duree],
              maitreOuvrage: [item.maitreOuvrage],
              budget: [item.budget],
              bonRealisa: [item.bonRealisa],
              bonRealisaFileName: [item.bonRealisaFileName],
              description: [item.description],
            })
          );
        });
      }
    }
  }

  // editForm(){
  //   if (this.edit) {
  //     const data = {...this.fournisseurService.getFournisseur()};
  //     this.form.patchValue(data);
  //     console.log('edit data', data);
  //     const tabGroupes = [];
  //     const groupes = data.groupe
  //     if (groupes.length > 0) {
  //       groupes.forEach((item) => {
  //         tabGroupes.push(item)
  //       })
  //       this.datasGroupes = tabGroupes;
  //       this.f['groupe'].setValue(tabGroupes);
  //     }

  //     if (data.civilite == 'Mr') {
  //       this.f['sexe'].setValue('Masculin');
  //     }else {
  //       this.f['sexe'].setValue('Féminin');
  //     }

  //     const tabMetiers = [];
  //     const metiers = data.metiers
  //     if (metiers.length > 0) {
  //       this.selectedMetier = metiers;
  //       this.metiers = metiers;
  //       metiers.forEach((item) => {
  //         tabMetiers.push(item.uuid)
  //       })
  //       this.datasMetiers = tabMetiers;
  //       this.f['metiers'].setValue(tabMetiers);
  //     }
  //     this.categorieSelected = data.categorie;
  //     if(data.categorie !== null) this.f['categorie'].setValue(data.categorie.uuid);
  //     data.dateN = DateHelperService.getFormatFrenchDateTime(data.dateN);
  //     data.dateExpire = DateHelperService.getFormatFrenchDateTime(data.dateExpire);
  //     data.dateDelivre = DateHelperService.getFormatFrenchDateTime(data.dateDelivre);
  //     this.paysSelected = data.pays;
  //     this.f['pays'].setValue(data.pays.uuid);
  //     if (data.banques.length > 0) {
  //       data.banques.forEach((item) => {
  //         this.tiersBanque.push(
  //           this.formBuilder.group({
  //             id: [item.id],
  //             uuid: [item.uuid],
  //             domiciliationBancaire: [item.libelle],
  //             compteBancaire: [item.compteBancaire]
  //           })
  //         )
  //       })
  //     }
  //     if (data.informationFinancieres.length > 0) {
  //       this.f['chiffAffaire'].setValue('OUI')
  //       this.informationFinancieres.controls = [];
  //       data.informationFinancieres.forEach((item) => {
  //         this.informationFinancieres.push(
  //           this.formBuilder.group({
  //             id: [item.id],
  //             uuid: [item.uuid],
  //             annee: [item.annee],
  //             activite: [item.activite],
  //             montant: [item.montant],
  //             etat: [item.etat],
  //             etatFinName: [(item.folder.files.find(file => file.name == ('Etat financier année ' +item.annee))) ? (item.folder.files.find(file => file.name == ('Etat financier année ' +item.annee))).name : null],
  //             bilanCompta: [item.bilanCompta],
  //             bilanComptaName: [(item.folder.files.find(file => file.name == ('Bilan comptable année ' +item.annee))) ? (item.folder.files.find(file => file.name == ('Bilan comptable année ' +item.annee))).name : null],
  //           })
  //         )
  //       })
  //     }

  //     if (data.taxes.length > 0) {
  //       data.taxes.forEach((item) => {
  //         this.taxes.push(
  //           this.formBuilder.group({
  //             id: [item.id],
  //             uuid: [item.uuid],
  //             libelle: [item.libelle],
  //             valeur: [item.valeur],
  //           })
  //         )
  //       })
  //     }else {
  //       this.addTiersTaxe();
  //     }
  //     if (data.projets.length > 0) {
  //       this.f['realisation'].setValue('OUI')
  //       this.projets.controls = [];
  //       data.projets.forEach((item) => {
  //         this.projets.push(
  //           this.formBuilder.group({
  //             id: [item.id],
  //             uuid: [item.uuid],
  //             type: [item.type],
  //             libelle: [item.libelle],
  //             annee: [item.annee],
  //             duree: [item.duree],
  //             maitreOuvrage: [item.maitreOuvrage],
  //             budget: [item.budget],
  //             bonRealisa: [item.bonRealisa],
  //             bonRealisaFileName: [item.bonRealisaFileName],
  //             description: [item.description],
  //           })
  //         )
  //       })
  //     }
  //     // this.f[""].setValue("")
  //   }
  // }

  onChangeTaxe(value) {
    console.log('value', value);
  }

  addCorpsMetier(term: any) {
    let m = { uuid: term, libelle: term, tag: true };
    return m;
  }

  itemAnnee() {
    const arr: any[] = [];
    for (let i = 0; i < 3; i++) {
      if (!this.edit) {
        arr.push(
          this.formBuilder.group({
            uuid: [null],
            annee: [null],
            montant: [null],
            activite: [null],
            etat: [null],//, [Validators.required]
            etatFinName: [null],//, [Validators.required]
            bilanCompta: [null],//, [Validators.required]
            bilanComptaName: [null] //, [Validators.required]
          })
        )
      }
    }
    return arr
  }

  itemTiersTaxe(){
    if(!this.edit){
      const arr: any[] = [];
      arr.push(
        this.formBuilder.group({
          id: [null],
          uuid: [null],
          taxe: [null],
          valeur: [null]
        })
      )
      return arr
    }
    return [];
  }

  addTiersTaxe() {
    this.taxes.push(
      this.formBuilder.group({
        id: [null],
        uuid: [null],
        taxe: [null],
        valeur: [null]
      })
    )
  }

  deleteTiersTaxe(i) {
    this.taxes.removeAt(i)
  }

  itemTiersBanque(){
    if(!this.edit){
      const arr: any[] = [];
      arr.push(
        this.formBuilder.group({
          id: [null],
          uuid: [null],
          domiciliationBancaire: [null],
          compteBancaire: [null]
        })
      )
      return arr
    }
    return [];
  }

  addTiersBanque() {
    this.tiersBanque.push(
      this.formBuilder.group({
        id: [null],
        uuid: [null],
        domiciliationBancaire: [null],
        compteBancaire: [null]
      })
    )
  }

  deleteTiersBanque(i) {
    this.tiersBanque.removeAt(i)
  }

  itemProjetRealise() {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuilder.group({
          uuid: [null],
          type: [null],//, [Validators.required]
          libelle: [null],//, [Validators.required]
          description: [null],
          annee: [null], //, [Validators.required]
          duree: [null], //, [Validators.required]
          maitreOuvrage: [null],
          budget: [null],
          bonRealisa: [null],
          bonRealisaFileName: [null],
        })
      )
    }
    return arr
  }

  AdditemProjetRealise() {
    return this.projets.push(
      this.formBuilder.group({
        uuid: [null],
        type: [null],//, [Validators.required]
        libelle: [null],//, [Validators.required]
        description: [null],
        annee: [null], //, [Validators.required]
        duree: [null], //, [Validators.required]
        maitreOuvrage: [null],
        budget: [null],
        bonRealisa: [null],
        bonRealisaFileName: [null],
      })
    )
  }
  deleteProjetRealise(index) {
    this.projets.removeAt(index)
  }

  /** FILES **/

  uploadQualiteFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Démarche qualité")
      }
      this.filesList.push({
        'name': 'Demarche qualite',
        'file': this.selectedFiles[0]
      })
      // this.selectedFiles.forEach(element => {
      //   if (this.filesList.length != 0) {
      //     this.filesList = this.filesList.filter((file) => file.name !== "Démarche qualité")
      //   }
      //   this.filesList.push({
      //     'name': 'Démarche qualité',
      //     'file': element
      //   })
      // })
      this.editQualite = true
      this.fileQualiteName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadAuditFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Audit interne")
      }
      this.filesList.push({
        'name': 'Audit interne',
        'file': this.selectedFiles[0]
      })
      // this.selectedFiles.forEach(element => {
      //   if (this.filesList.length != 0) {
      //     this.filesList = this.filesList.filter((file) => file.name !== "Audit interne")
      //   }
      //   this.filesList.push({
      //     'name': 'Audit interne',
      //     'file': element
      //   })
      // })
      this.editAudit = false
      this.fileAuditName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadBilanFinancierFiles(files?, row?, i?) {
    console.clear();
    this.selectedFiles = files.target.files;
    if(this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Bilan comptable n° " + i)
      }
      this.filesList.push({
        'annee': row.controls.annee.value,
        'type': "BILAN",
        'name': "Bilan comptable n°" + i,
        'file': this.selectedFiles[0]
      })
      this.bilanComptaName = this.selectedFiles[0]
    }
    const arr = Array.from(this.selectedFiles);
    //@ts-ignore
    let etatFinName = arr[0].name;
    if(arr && etatFinName) {row.controls.etatFinName.setValue(etatFinName);}
    this.selectedFiles = null;
    if (this.selectedFiles) {
      this.selectedFiles.forEach(element => {
        if (this.filesList.length != 0) {
          this.filesList = this.filesList.filter((file) => file.name !== "Bilan comptable n°" + i)
        }
        this.filesList.push({
          'annee': i,
          'type': "BILAN",
          'name': "Bilan comptable n°" + i,
          'file': element
        })
      })
      this.editBilan = true
      this.bilanComptaName = this.selectedFiles[0]
    }
    if (this.selectedFiles) {
      this.selectedFiles.forEach(element => {
      })
      this.editBilan = true
      this.bilanComptaName = this.selectedFiles[0]
    }
  }

  uploadBilanFiles(files?, i?) {
    this.selectedFiles = files.target.files;
    /* // if (this.selectedFiles) {
    //   if (this.filesList.length != 0) {
    //     this.filesList = this.filesList.filter((file) => file.name !== "Bilan comptable année " + row.controls.annee.value)
    //   }
    //   this.filesList.push({
    //     'annee': row.controls.annee.value,
    //     'type': "BILAN",
    //     'name': "Bilan comptable année " + row.controls.annee.value,
    //     'file': this.selectedFiles[0]
    //   }) */
      this.selectedFiles.forEach(element => {
        if (this.filesList.length != 0) {
          this.filesList = this.filesList.filter((file) => file.name !== "Bilan comptable n°" + i)
        }
        this.filesList.push({
          'annee': i,
          'type': "BILAN",
          'name': "Bilan comptable n°" + i,
          'file': element
        })
      })
      this.editBilan = true
      this.bilanComptaName = this.selectedFiles[0];
      this.selectedFiles = null;
      // const arr = Array.from(this.selectedFiles);
      // //@ts-ignore
      // let bilanComptaName = arr[0].name;
      // if(arr && bilanComptaName) {row.controls.bilanComptaName.setValue(bilanComptaName);}
      // this.selectedFiles = null;
  }


  uploadEF(files?, row?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Etat financier année " + row.controls.annee.value)
      }
      this.filesList.push({
        'annee': row.controls.annee.value,
        'type': "ETAT",
        'name': 'Etat financier ' + row.controls.annee.value,
        'file': this.selectedFiles[0]
      })
      this.editEtat = true
      this.EtatFinanceName = this.selectedFiles[0];
      this.EtatFinance.push(this.selectedFiles[0]);
      this.selectedFiles = null;
    }
  }

  uploadBC(files?, row?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Bilan comptable n° " + row.controls.annee.value)
      }
      this.filesList.push({
        'annee': row.controls.annee.value,
        'type': "BILAN",
        'name': 'Bilan comptable n° ' + row.controls.annee.value,
        'file': this.selectedFiles[0]
      })
      this.editBilan = true
      this.bilanComptaName = this.selectedFiles[0];
      this.bilanComptable.push(this.selectedFiles[0]);
      this.selectedFiles = null;
    }
  }

  uploadEtatFinanceFiles(files?, row?, i?) {
    this.selectedFiles = files.target.files;

    if(this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Etat financier année " + row.controls.annee.value)
      }
      this.filesList.push({
        'annee': row.controls.annee.value,
        'type': "ETAT",
        'name': "Etat financier année " + row.controls.annee.value,
        'file': this.selectedFiles[0]
      })
      //this.EtatFinanceName = this.selectedFiles[0];
    }
    const arr = Array.from(this.selectedFiles);
    //@ts-ignore
    let etatFinName = arr[0].name;
    if(arr && etatFinName) {row.controls.etatFinName.setValue(etatFinName);}
    this.selectedFiles = null;
    if (this.selectedFiles) {
      this.selectedFiles.forEach(element => {
        if (this.filesList.length != 0) {
          this.filesList = this.filesList.filter((file) => file.name !== "Etat financier n°" + i)
        }
        this.filesList.push({
          'annee': i,
          'type': "ETAT",
          'name': "Etat financier n°" + i,
          'file': element
        })
      })
      this.editEtat = true
      this.EtatFinanceName = this.selectedFiles[0]
    }
    if (this.selectedFiles) {
      this.selectedFiles.forEach(element => {
      })
      this.editEtat = true
      //this.EtatFinanceName = this.selectedFiles[0]
    }
  }

  uploadBonRealisaFiles(files?, row?, i?) {
    console.log('files', files);
    this.selectedFiles = files.target.files;

    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Attestation n° " + i)
      }
      this.filesList.push({
        'annee': row.controls.annee.value,
        'type': "Attestation",
        'name': 'Attestation n° ' + i,
        'file': this.selectedFiles[0]
      })
      this.editBonRealisation = true
      this.fileBonRealisaName = this.selectedFiles[0];
      //this.bilanComptable.push(this.selectedFiles[0]);
      this.selectedFiles = null;
    }
  }

  uploadAssuranceFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Attestation d\'assurance")
      }
      this.filesList.push({
        'name': 'Attestation d\'assurance',
        'file': this.selectedFiles[0]
      })
      this.editAssurance = true
      this.fileAssuranceName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadFailiteFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Attestation de non faillite")
      }
      this.filesList.push({
        'name': 'Attestation de non faillite',
        'file': this.selectedFiles[0]
      })
      this.editFailite = true
      this.fileFailiteName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadRegistreFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Registre de commerce")
      }
      this.filesList.push({
        'name': 'Registre de commerce',
        'file': this.selectedFiles[0]
      })
      this.editRegistre = true
      this.fileRegistreName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadStatutFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Statut de l\'entreprise")
      }
      this.filesList.push({
        'name': 'Statut de l\'entreprise',
        'file': this.selectedFiles[0]
      })
      this.editStatutEntre = true
      this.fileStatutName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadCnpsFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Attestation de mise à jour CNPS")
      }
      this.filesList.push({
        'name': 'Attestation de mise à jour CNPS',
        'file': this.selectedFiles[0]
      })
      this.editCNPS = true
      this.fileCnpsName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadOrganigrammeFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Organigramme")
      }
      this.filesList.push({
        'name': 'Organigramme',
        'file': this.selectedFiles[0]
      })
      this.editOrganigramme = true
      this.fileOrganigrammeName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadPieceFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Piece d\'identite")
      }
      this.filesList.push({
        'name': 'Piece d\'identite',
        'file': this.selectedFiles[0]
      })
      this.filePieceName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  uploadDfeFiles(files?) {
    this.selectedFiles = files.target.files;
    if (this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "DFE")
      }
      this.filesList.push({
        'name': 'DFE',
        'file': this.selectedFiles[0]
      })
      this.editDfe = true
      this.fileDfeName = this.selectedFiles[0];
      this.selectedFiles = null;
      this.selectedFiles = null;
    }
  }

  /** FILES **/

  onSelectMetier($event) {
    let lastUuid = this.datasMetiers[this.datasMetiers.length-1];
    let metier = this.metiers.find(m => m.uuid == lastUuid);
    let m = (metier !== undefined)?metier:$event;
    this.metierList.push(m);
  }

  onSelectTaxe($event) {
    // let uuid = this.datasMetiers[this.datasMetiers.length-1];
    // let metier = this.taxes.find(m => m.uuid == uuid);
    // let m = (metier !== undefined)?metier:$event;
    // this.metierList.push(m); 
  }

  onCalculTaux() {

  }

  OnChangeFinance(){
    this.informationFinancieres.controls.forEach(item => {
      let annee = item.get('annee');
      let activite = item.get('activite');
      let montant = item.get('montant');
      let etat = item.get('etat');
      let bilanCompta = item.get('bilanCompta');

      if(this.f['chiffAffaire'].value === 'OUI'){
        annee.setValidators(Validators.required);
        activite.setValidators(Validators.required);
        montant.setValidators(Validators.required);
        etat.setValidators(Validators.required);
        bilanCompta.setValidators(Validators.required);
      }
      else if(this.f['chiffAffaire'].value === 'NON'){
        annee.clearValidators();
        activite.clearValidators();
        montant.clearValidators();
        etat.clearValidators();
        bilanCompta.clearValidators();
      }
      annee.updateValueAndValidity();
      activite.updateValueAndValidity();
      montant.updateValueAndValidity();
      etat.updateValueAndValidity();
      bilanCompta.updateValueAndValidity();
    });
  }

  onChangeResProjet() {
    if(this.f['realisation'].value === 'OUI'){
      this.projets.controls = [];
      this.AdditemProjetRealise();
    } else if(this.f['realisation'].value === 'NON') {
      this.projets.controls = [];
    }
  }
  onStepInformation(data) {
    this.stepInformation = false
    if (this.form.value.groupe &&
      this.form.value.type &&
      this.form.value.metiers &&
      this.form.value.civilite &&
      this.form.value.nom &&
      this.form.value.email &&
      this.form.value.contact
    ) {
      this.stepInformation = true
      // this.wizard.goToNextStep()
    } else if (this.form.value.groupe &&
      this.form.value.type &&
      this.form.value.metiers &&
      this.form.value.email &&
      this.form.value.contact
    ) {
      this.stepInformation = true
      // this.wizard.goToNextStep()
    }
    return this.stepInformation
  }

  onStepFinance(data) {
    this.stepFinance = true
    // this.wizard.goToNextStep()
    return this.stepFinance
  }

  onStepQualiteAudit(data) {
    this.stepQualiteAudit = false
    if (this.form.value.demarcheQualite == 'OUI' &&
      this.form.value.auditInterne == 'OUI' &&
      this.form.value.demarcheQualiteFile &&
      this.form.value.auditInterneFile
    ) {
      this.stepQualiteAudit = true
      // this.wizard.goToNextStep()
    }
    else if (this.form.value.demarcheQualite == 'NON' &&
      this.form.value.auditInterne == 'NON'
    ) {
      this.stepQualiteAudit = true
      // this.wizard.goToNextStep()

    } else if (this.form.value.demarcheQualite == 'OUI' &&
      this.form.value.auditInterne == 'NON' &&
      this.form.value.demarcheQualiteFile
    ) {
      this.stepQualiteAudit = true
      // this.wizard.goToNextStep()

    } else if (this.form.value.demarcheQualite == 'NON' &&
      this.form.value.auditInterne == 'OUI' &&
      this.form.value.auditInterneFile
    ) {
      this.stepQualiteAudit = true
      // this.wizard.goToNextStep()

    }
    return this.stepQualiteAudit
  }

  onStepRH(data) {
    this.stepRH = true
    // this.wizard.goToNextStep()
    return this.stepRH
  }

  onStepDocument(data) {
    this.stepDocument = true
    // this.wizard.goToNextStep()
    return this.stepDocument
  }

  onStepProjet(data) {
    this.StepProjet = true
    // this.wizard.goToNextStep()
    return this.StepProjet
  }
  onConfirme() {
    // Swal.fire({
    //   title: '',
    //   text: 'Voulez-vous vraiment valider l\'enregistrement ?',
    //   icon: 'warning',
    //   showCancelButton: true,
    //   showCloseButton: true,
    //   cancelButtonText: 'Annuler',
    //   confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
    //   confirmButtonColor: '#1bc943',
    // }).then((result) => {
    //   if (result.isConfirmed) {
    //     this.onSubmit();
    //   }
    // });
    this.submitted = true;
    if (this.form.invalid) {
      return
    }

    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-primary ms-2", cancelButton: "btn btn-danger" },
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
      } else if (result.dismiss === Swal.DismissReason.cancel) { }
    });
  }

  onSubmit() {
    // const form = this.form.getRawValue()
    // const files = this.filesList
    // const data = this.uploadService.onSaveFormData(form, files)

    // const submittion = this.fournisseurService.add(data).subscribe(
    //   res => {
    //     if (res.status === 'success') {
    //       this.loading = false;
    //      this.router.navigateByUrl(`/admin/fournisseur`) 
    //     }
    //     this.emitter.stopLoading();
    //   }, error => {
    //     this.submitted = false;
    //     this.loading = false;
    //   }
    // );

    // this.unsubscribe.push(submittion);

    // this.fournisseurService.add(data).subscribe(
    //   res => {
    //     if (res.status === 'success') {
    //       this.uploadService.setDataForFolderUpload(null);
    //       this.uploadService.setDataForFileUpload(null);
    //       this.activeModal.close('new');
    //       if (this.form.value.uuid) {
    //         this.emitter.emit({ action: 'FOURNISSEUR_UPDATED', payload: res.data });
    //       } else {
    //         this.emitter.emit({ action: 'FOURNISSEUR_ADD', payload: res.data });
    //       }
    //     }
    //     this.emitter.stopLoading();
    //   }, error => {
    //   }
    // )
    // this.submit = true;
    // if (this.form.valid) {
    //       const form = this.form.value;
    //       const files = this.uploadService.getDataFolderUpload()
    //       const data = this.uploadService.onSaveFormData(form, files);
    //       this.fournisseurService.add(data).subscribe(
    //         res => {
    //           if (res.status === 'success') {
    //             // this.modal.dismiss();
    //             this.activeModal.close('new');
    //             if (this.form.value.uuid) {
    //               this.emitter.emit({ action: 'FOURNISSEUR_UPDATED', payload: res.data });
    //             } else {
    //               this.emitter.emit({ action: 'FOURNISSEUR_ADD', payload: res.data });
    //             }
    //           }
    //         },
    //         error => { });
    //     } else {
    //       return;
    //     }
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);

      const submittion = this.fournisseurService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
           this.router.navigateByUrl(`/admin/fournisseur/liste`) 
          }
          this.emitter.stopLoading();
        }, error => {
          this.submitted = false;
          this.loading = false;
        }
      );

      this.unsubscribe.push(submittion);
    } else {
      return;
    }
  }

  // onSubmit() {
  //   this.submit = true;
  //   if (this.form.valid) {
  //     const form = this.form.value;
  //     const files = this.uploadService.getDataFolderUpload()
  //     const data = this.uploadService.onSaveFormData(form, files);
  //     this.stationnementService.add(data).subscribe(
  //       res => {
  //         if (res.status === 'success') {
  //           // this.modal.dismiss();
  //           this.activeModal.close('new');
  //           if (this.form.value.uuid) {
  //             this.emitter.emit({ action: 'STATIONNEMENT_UPDATED', payload: res.data });
  //           } else {
  //             this.emitter.emit({ action: 'STATIONNEMENT_ADD', payload: res.data });
  //           }
  //         }
  //       },
  //       error => { });
  //   } else {
  //     return;
  //   }
  // }

  setCategorieUuid(uuid) {
    if (uuid) {
      this.f['categorie'].setValue(uuid);
      this.categorieFournisseurService.show(uuid).subscribe(
        res => { this.categorieFournisseur = res; },
        error => { }
      );
    } else {
      this.f['categorie'].setValue(null);
    }
  }

  setPaysUuid(uuid) {
    if (uuid) {
      this.f['pays'].setValue(uuid);
      this.countryService.show(uuid).subscribe(
        res => { this.country = res; },
        error => { }
      );
    } else {
      this.f['pays'].setValue(null);
    }
  }

  onCheckContact() {
    if (this.f['contact'].value) {
      if (this.f['contact'].value && !/^\d+$/.test(this.f['contact'].value)) {
        Swal.fire(
          'Attention !',
          'Le numéro de contact doit contenir uniquement des chiffres.',
          'warning'
        );
        this.form.get('contact').reset();
        return;
      }
    }
  }

  reset() {
    this.form.reset();
  }

  // close() {
  //   this.form.reset();
  //   if (this.activeModal) {
  //     this.activeModal.dismiss('Cancel');
  //   } else {
  //     this.router.navigateByUrl('/admin/fournisseur');
  //   }
  // }

  goBack() {
    this.location.back();
  }

  goToNextStep() {
    if (this.step === 7) {
      // this.stepInfo();
    } else {
      this.step++;
    }
  }

  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  get f() { return this.form ? this.form.controls : {}; }
  get metier() { return this.form.get('metier') as FormArray; }
  get projets() { return this.form.get('projets') as FormArray; }
  get informationFinancieres() { return this.form.get('informationFinancieres') as FormArray; }
  get tiersBanque() { return this.form.get('tiersBanque') as FormArray; }
  get taxes() { return this.form.get('taxes') as FormArray; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
