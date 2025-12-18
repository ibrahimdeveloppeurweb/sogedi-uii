import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ProjectNature } from '@core/enums/project.enum';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { ExtraConfigService } from '@core/helpers/extra.service';
import { Projet } from '@core/models/projet/projet';
import { RapportProjet } from '@core/models/projet/rapport';
import { Agent } from '@core/models/rh/agent';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { OptionDevisQuantitatifService } from '@core/services/dmc/option-devis-quantitatif.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { RapportProjetService } from '@core/services/projet/rapport.service';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgWizardConfig, NgWizardService, STEP_STATE, StepChangedArgs, StepValidationArgs, THEME } from 'ng-wizard';
import { of } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-rapport-projet-add',
  templateUrl: './rapport-projet-add.component.html',
  styleUrl: './rapport-projet-add.component.scss'
})
export class RapportProjetAddComponent implements OnInit {
  @Input() projet: Projet;
  @Input() edit: boolean = false;
  @Input() rapport: RapportProjet | null = null;
  @Output() actionEvent = new EventEmitter<string>();

  pieceName: any;
  filesList = [];
  formJusti: FormGroup;
  selectedFiles: FileList;
  justificationFiles: string[] = [];

  form: FormGroup;
  currentUser: any;
  dtOptions: any = {};
  theming = GlobalComponent.theming;
  required = GlobalComponent.validation;
  @ViewChild("viewLegend", { static: false }) previewFiles: ElementRef;
  @ViewChild("justificationModal", { static: false }) justificationForm: ElementRef;

  dq: any;
  type: any;
  dqList: any;
  options: any;
  sections: any;
  dqSelected: any;
  fileContent: any;
  pourcentage: any;
  lastRapport: any;
  filesContent: any;
  lastObjectifs: any;
  lastSolutions: any;
  optionSelected: any;
  lastDifficultes: any;
  rapports: RapportProjet[];


  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  sectionsData: any[] = [];
  isArt: boolean;
  isPAT: boolean;
  isNeuf: boolean;
  isEntretien: boolean;
  open: boolean = true;
  submitted: boolean = false;
  loading: boolean = false;
  showAlert: boolean = false;
  isCompacted: boolean = false;
  stepInformation: boolean = false;
  editJustificationValue: boolean = true;
  title: string = '';
  projetUuid: string = '';
  legendeUrl: string = '';
  tpges: number = 0;
  length: number = 0;
  prcGlobal: number = 0;
  totalEmis: number = 0;
  totalPaye: number = 0;
  poidTpges: number = 0;
  totalPoids: number = 0;
  optionsPrc: number = 0;
  poidGeneral: number = 0;
  poidgravite: number = 0;
  poidFrequence: number = 0;
  dqMontantTotal: number = 0;
  optionDqLength: number = 0;
  poidNbrAccident: number = 0;
  lineaireRealise: number = 0;
  totalPrcPaiement: number = 0;
  optionTotalDetail: number = 0;
  tauxExecutionGlobal: number = 0;
  totalTauxAvancement: number = 0;
  formulePoids = '(Montant total de la section x 100) / la somme des montants des sections'
  config: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    showToolbar: false,
    enableToolbar: false,
    width: 'auto',
    minWidth: '0',
    height: 'auto',
    translate: 'yes',
    maxHeight: 'auto',
    minHeight: '10rem',
    defaultFontName: '',
    defaultFontSize: '',
    defaultParagraphSeparator: '',
    placeholder: 'Entrer le contenue ici...',
    fonts: [
      {class: 'arial', name: 'Arial'},
      {class: 'calibri', name: 'Calibri'},
      {class: 'comic-sans-ms', name: 'Comic Sans MS'},
      {class: 'times-new-roman', name: 'Times New Roman'}
    ],
    customClasses: [
      {
        name: "quote",
        class: "quote",
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: "titleText",
        class: "titleText",
        tag: "h1",
      },
    ],
  };
  boolResponse = [
    { label: 'OUI', value: 'OUI'},
    { label: 'NON', value: 'NON'}
  ]
  etatObjectif = [
    { label: 'Sélectionner', value: ''},
    { label: 'ATTEINT', value: 'ATTEINT'},
    { label: 'NON ATTEINT', value: 'NON_ATTEINT'}
  ]
  etatSolution = [
    { label: 'Sélectionner', value: ''},
    { label: 'EFFICACE', value: 'EFFICACE'},
    { label: 'INEFFICACE', value: 'INEFFICACE'},
  ]
  etatDifficulte = [
    { label: 'Sélectionner', value: ''},
    { label: 'RESOLU', value: 'RESOLU'},
    { label: 'NON RESOLU', value: 'NON_RESOLU'},
  ]
  typeRow = [
    // { label: 'MENSUEL', value: 'MENSUEL'},
    { label: 'HEBDOMADAIRE', value: 'HEBDOMADAIRE'},
  ]
  situationRow = []
  optionParRow = [
    { libelle: 'Nombre PAP initial', nombre: 0, montant: 0},
    { libelle: 'Nombre de PAP ayant négociées', nombre: 0, montant: 0},
    { libelle: 'Nombre de PAP indemnisées', nombre: 0, montant: 0},
    { libelle: 'Nombre de PAP impayés', nombre: 0, montant: 0},
  ]
  typeEmplois = [
    { label: "EMPLOIS DIRECT"  , value: "EMPLOIS DIRECT" },
    { label: "EMPLOIS INDIRECT", value: "EMPLOIS INDIRECT" }
  ];
  typeOuvrierRow = [
    { label: "NATIONAUX"    , value: "NATIONAUX" },
    { label: "NON NATIONAUX", value: "NON NATIONAUX" }
  ];
  genreRow = [
    { label: "MASCULIN", value: "M" },
    { label: "FEMININ" , value: "F" }
  ];
  fonctionRow = [
    { label: "CADRE"            , value: "CADRE" },
    { label: "AGENT"            , value: "AGENT" },
    { label: "AGENT DE MAITRISE", value: "AGENT MAITRISE" },
    { label: "OUVRIER MANOEUVRE", value: "OUVRIER" },
    { label: "AUTRE"            , value: "AUTRE" }
  ];
  entretien = [
    ProjectNature.ENTRETIEN as string,
    ProjectNature.REPROFILAGE as string,
    ProjectNature.REPROFILAGE_LEGER as string,
    ProjectNature.REPROFILAGE_LOURD as string,
    ProjectNature.REHABILITATION_TERRE as string,
    ProjectNature.REHABILITATION_REVERTU as string,
    ProjectNature.TRAVAUX_REHABILITATION as string
  ];
  routeNeuve = [
    ProjectNature.TERRE as string,
    ProjectNature.VOIRIE as string,
    ProjectNature.NEUF_VOIRIE as string,
  ];
  weekDay: any;
  key: any = 0;

  wizardConfig: NgWizardConfig = {
    selected: 0,
    theme: THEME.default,
    lang: {
      next: 'Suivant',
      previous: 'Précédent'
    }
  }
  wizardStepStates = {
    normal: STEP_STATE.normal,
    disabled: STEP_STATE.disabled,
    error: STEP_STATE.error,
    hidden: STEP_STATE.hidden,
  };

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private ngWizardService: NgWizardService,
    private tokenService: TokenStorageService,
    private uploadService: FolderUploadService,
    private dqService: DevisQuantitatifService,
    private rapportService: RapportProjetService,
    private extraConfigService: ExtraConfigService,
    private optionDqService: OptionDevisQuantitatifService
  ) {
    this.lastRapport = this.projet?.lastRapport;
    this.title = (!this.edit) ? "Ajouter un rapport" : "Modifier le " + this.rapport.libelle;
    this.weekDay = new Date();
    const lotUuid = this.projet?.lot ? this.projet?.lot?.uuid : null;
    this.dqService.index(lotUuid).subscribe((res: any) => {
      if (res) {
        this.dqList = res;
      }
    });

    this.newForm();
    // this.onCalculOptionD();

    this.onCalculDecompte();
    this.onCalculLineaire();
    this.clearFromGroup(this.type);
    this.getSituationData(this.projet);
    this.getLastRapport(this.lastRapport);
    this.onInitAvancementForm(this.lastRapport);
    if(!this.edit) {
      this.onCalcul();
      this.onInitSituationForm();
    }
  }

  toggleCollapse() {
    this.extraConfigService.toggleCompactMenu();
    this.isCompacted = !this.isCompacted;
  }

  ngOnInit() {
    this.f['projet'].setValue(this.projet?.uuid)

    console.log(this.projet);
    console.log(this.edit);
    console.log(this.rapport);

    this.currentUser = this.tokenService.getDataToken()
    if(this.type && this.type === "BOTHE") {
      this.form.get('type').setValue('HEBDOMADAIRE');
      this.form.get('type').disable();
    }

    this.editForm();
    this.isNeuf = this.routeNeuve.includes(this.projet.nature);
    this.isEntretien = this.entretien.includes(this.projet.nature);
    this.isArt = this.projet.nature == ProjectNature.ART as string;
    this.isPAT = this.projet.nature == ProjectNature.POINT_TEMPS as string;

    this.formJusti = this.formBuild.group({
      justification: [null],
      pieceJustificatif: [null],
      pieceJustificatifSource: [null],
    })
    this.optionDqService.index().subscribe((res) => {
      if (res) {
        this.options = res;
      }
    })
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      date: [null],
      projet: [null],
      redaction: [null], // Description projet pour rapport mensuel
      disposition: [null],
      avancementRM: [null], // Description projet pour rapport mensuel
      descriptionPRM: [null], // Etat d'avancement pour rapport mensuel
      dateRealisationA: [null],
      devisQuantitatif: [null],
      typeEnregistrement: [null],
      type: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      accidentTravail: ['NON'],
      tpges: [0], // Taux de Plan de Gestion Environnementale et Sociale
      acTaux: [0],
      amTaux: [0],
      ancTaux: [0],
      gravite: [0],
      arretNbre: [0], // Nombres d'accident avec arrêt de travail
      frequence: [0],
      opgesTaux: [0],
      heurePerdu: [0],
      nbrSalarie: [0],
      arretNotNbre: [0],
      heureTravail: [0],
      nbSalarieCnps: [0],
      nbSigneConduite: [0],
      lineaireRealise: [0],
      nbSalarieContrat: [0],
      tauxTravauxGlobal: [0],
      tauxExecutionGlobal: [0],
      emplois: this.formBuild.array([]),
      matrices: this.formBuild.array([]),
      avenants: this.formBuild.array([]),
      ouvrages: this.formBuild.array([]),
      objectifs: this.formBuild.array([]),
      lineaires: this.formBuild.array([]),
      solutions: this.formBuild.array([]),
      situations: this.formBuild.array([]), // Situation financière
      difficultes: this.formBuild.array([]),
      realisations: this.formBuild.array([]),
      deplacements: this.formBuild.array([]),
      descriptions: this.formBuild.array([]),
      indemnisations: this.formBuild.array([]),
      avancementTravaux: this.formBuild.array([]),
      recapitulatifAvancements: this.formBuild.array([]),
    });
  }

  editForm() {
    if (this.edit) {
      const data = {...this.rapportService.getRapport()};
      this.tauxExecutionGlobal = data.tauxExecutionGlobal
      data.date = DateHelperService.getFormatFrenchDateTime(data.date);
      data.dateRealisationA = DateHelperService.getFormatFrenchDateTime(data.dateRealisationA);
      this.dqSelected = {
        title: data.dq ? data.dq.libelle : null,
        detail: data.dq ? data.dq.libelle : null,
      }
      data.devisQuantitatif = data.devisQuantitatif && data.devisQuantitatif.uuid ? data.devisQuantitatif.uuid : null;
      this.form.patchValue(data);
      this.emplois.controls = [];
      this.matrices.controls = [];
      this.ouvrages.controls = [];
      this.objectifs.controls = [];
      this.solutions.controls = [];
      this.lineaires.controls = [];
      this.situations.controls = [];
      this.difficultes.controls = [];
      this.descriptions.controls = [];
      this.deplacements.controls = [];
      this.realisations.controls = [];
      this.indemnisations.controls = [];
      this.avancementTravaux.controls = [];
      this.recapitulatifAvancements.controls = [];
      data.indemnisations.forEach((item) => {
        var optionsIndemnisation = this.formBuild.array([]);
        // item.optionsIndemnisation.forEach((x) => {
        //   optionsIndemnisation.push(
        //     // this.formBuild.group({
        //     //   id: [x.id],
        //     //   uuid: [x.uuid],
        //     //   libelle: [x.libelle],
        //     //   nombre: [x.nombre],
        //     //   montant: [x.montant],
        //     // })
        //   )
        // })
        this.indemnisations.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [item.id],
            libelle: [item.libelle],
            optionPar: [item.optionPar],
            descriptionOption: [item.descriptionOption],
            optionsIndemnisation: optionsIndemnisation
          })
        );
      });
      data.deplacements.forEach((item) => {
        this.deplacements.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [item.id],
            libelle: [item.libelle],
          })
        );
      });
      data.realisationRapports.forEach((item) => {
        var optionDevisQuantitatif = item.optionDevisQuantitatif ? item.optionDevisQuantitatif.uuid : null;

        this.realisations.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            code: [item.code],
            poids: [item.poids],
            taux: [item.taux],
            qteExecute: [item.qteExecute],
            tauxPondere: [item.tauxPondere],
            designation: [item.designation],
            justification: [item.justification],
            pieceJustificatif: [item.pieceJustificatif],
            pieceJustificatifSource: [item.pieceJustificatifSource],
            optionDevisQuantitatif: [optionDevisQuantitatif],
          })
        );
      });
      data.avancementTravaux.forEach((item) => {
        var optionDevisQuantitatif = item.optionDevisQuantitatif ? item.optionDevisQuantitatif.uuid : null;

        this.avancementTravaux.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            code: [item.code],
            parentCode: [item.parentCode],
            designation: [item.designation],
            realisationA: [item.realisationA],
            qteExecute: [item.qteExecute],
            optionDevisQuantitatif: [optionDevisQuantitatif],
          })
        );
      });
      data.recapitulatifAvancements.forEach((item) => {
        var optionDevisQuantitatif = item.optionDevisQuantitatif ? item.optionDevisQuantitatif.uuid : null;

        this.recapitulatifAvancements.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            code: [item.code],
            designation: [item.designation],
            tauxAvancement: [item.tauxAvancement],
            optionDevisQuantitatif: [optionDevisQuantitatif],
          })
        );
      });
      data.lineaireRealises.forEach((item) => {
        this.lineaires.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            designation: [item.designation],
            itineraire: [item.itineraire],
            lineaireR: [item.lineaireR],
          })
        );
      });
      data.ouvrageRealises.forEach((item) => {
        this.ouvrages.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            ouvrage: [item.ouvrage],
          })
        );
      });
      data.objectifRapport.forEach((item) => {
        item.date = DateHelperService.getFormatFrenchDate(item.date);
        this.objectifs.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            date: [item.date],
            contenue: [item.contenue],
          })
        );
      });
      data.situations.forEach((item) => {
        this.situations.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            entreprise: [item.entreprise],
            decompteEmis: [item.decompteEmis],
            decomptePaye: [item.decomptePaye],
            pourcentage: [item.pourcentage],
            taux: [item.taux],
          })
        );
      });
      data.difficulteRapport.forEach((item) => {
        this.difficultes.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            contenue: [item.contenue],
          })
        );
      });
      data.solutionRapport.forEach((item) => {
        this.solutions.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            contenue: [item.contenue],
          })
        );
      });
      data.avenantRapport.forEach((item) => {
        this.avenants.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            contenue: [item.contenue],
          })
        );
      });
      data.descriptionRapports.forEach((item) => {
        this.descriptions.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            travaux: [item.travaux],
            sens: [item.sens],
            caracteristique: [item.caracteristique],
          })
        );
      });
      if(data.matrices) {
        data.matrices.forEach((item) => {
          this.matrices.push(
            this.formBuild.group({
              id: [item.id],
              uuid: [item.uuid],
              designation: [item.designation],
              tauxR: [item.tauxR],
              tauxA: [item.tauxA],
              observation: [item.observation],
            })
          );
        });
      }
      if(data.emplois) {
        data.emplois.forEach((item) => {
          this.emplois.push(
            this.formBuild.group({
              uuid: [item.uuid],
              id: [item.id],
              typeE: [item.typeE],
              designation: [item.designation],
              typeO: [item.typeO],
              genre: [item.genre],
              fonction: [item.fonction],
              nombreJeune: [item.nombreJeune],
              nombreVieux: [item.nombreVieux],
            })
          );
        });
      }
      data.devisQuantitatif = data.devisQuantitatif ? data.devisQuantitatif.uuid : null
      this.f['projet'].setValue(data.projet ? data.projet.uuid : null);
      this.fileContent = this.uploadService.onLoadFile(this.rapport.file)
      this.file = this.fileContent.file;
      this.inFile = this.fileContent.inFile;
      this.filesContent = this.uploadService.onLoadFiles(this.rapport.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.f['accidentTravail'].patchValue(data.accidentTravail)
      this.onCalculOptionD();
      this.onCalculLineaire();
      this.onCalculDecompte();
      this.onCalculEmplois();
      // this.onCalculOption(null, null);
    }
  }

  /**
   *
   * @param $event
   */
  onSelectDq($event) {
    this.realisations.controls = []
    this.f['devisQuantitatif'].setValue($event)
    this.dq = this.dqList.find((item) => {
      if (item.uuid === $event) {
        return item;
      }
    });
    this.optionDqService.index($event).subscribe((res) => {
      if (res) {

        this.options = res
        this.sections = this.options.filter( item => item.parentId === null);
        // if(!this.edit) {
        //   this.onInitRealisationForm(this.sections);
        //   this.onInitRecapAvancementForm(this.sections);
        // }
        // this.onInitRealisationForm(this.sections);
        this.onInitRealisationForm(this.options);
        this.onInitRecapAvancementForm(this.sections);
        this.optionDqLength = this.options.length
      }
    })
  }

  /**
   * Fonction de recuperation du dernier rapport.
   * @param lastRapport : Le derner rapport.
   */
  getLastRapport(lastRapport) {
    if(!this.edit) {
      if(lastRapport) {
        if(lastRapport.solutionRapport) {
          this.lastSolutions = lastRapport.solutionRapport.filter(item => {return item.etat === "INEFFICACE"})
        } else {
          this.lastSolutions = null
        }
        if(lastRapport.objectifRapport) {
          this.lastObjectifs = lastRapport.objectifRapport.filter(item => {return item.etat === "NON_ATTEINT"})
        } else {
          this.lastObjectifs = null
        }
        if(lastRapport.difficulteRapport) {
          this.lastDifficultes = lastRapport.difficulteRapport.filter(item => {return item.etat === "NON_RESOLU"})
        } else {
          this.lastDifficultes = null
        }
      }
    }
  }

  /**
   * Fonction de création des lignes d'options dans chaque cas.
   * @param type : Type de formulaire passer en paramètre.
   * @param index
   */
  createFormField(type, index?) {
    if(type === "INDEMNISATION") {
      this.indemnisations.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          libelle: [null],
          optionPar: ['NON'],
          descriptionOption: [null],
          optionsIndemnisation: this.formBuild.array([]),
        })
      )
    } else if(type === "OPTION_INDEMNISATION") {
      // @ts-ignore
      this.indemnisations.at(index).get('optionsIndemnisation').push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          libelle: [null],
          nombre: [0],
          montant: [0],
        })
      );
    } else if(type === "REALISATION_D") {
      this.avancementTravaux.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          code: [null],
          parentCode: [null],
          designation: [null],
          realisationA: [null],
          qteExecute: [null],
          optionDevisQuantitatif: [null],
        })
      )
    } else if(type === "LINEAIRE") {
      this.lineaires.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          designation: [null],
          itineraire: [null],
          lineaireR: [null],
        })
      )
    } else if(type === "OUVRAGE") {
      this.ouvrages.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          ouvrage: [null],
        })
      )
    } else if(type === "DEPLACEMENT") {
      this.deplacements.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          libelle: [null],
        })
      )
    } else if(type === "SITUATION") {
      this.situations.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          entreprise: [null],
          decompteEmis: [null],
          decomptePaye: [null],
          pourcentage: [null],
          taux: [null],
        })
      );
    } else if(type === "OBJECTIF") {
      this.objectifs.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          date: [null],
          etat: ['NON_ATTEINT'],
          observation: [null],
          contenue: [null],
        })
      );
    } else if(type === "DIFFICULTE") {
      this.onAddDifficulte();
      this.onAddSolution();
    } else if(type === "SOLUTION") {
      this.onAddDifficulte();
      this.onAddSolution();
    } else if(type === "AVENANT") {
      this.avenants.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          etat: [null],
          observation: [null],
          contenue: [null],
        })
      );
    } else if(type === "DESCRIPTION") {
      this.descriptions.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          travaux: [null],
          sens: [null],
          caracteristique: [null],
        })
      );
    } else if(type === "MATRICE") {
      this.matrices.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          designation: [null],
          tauxR: [null],
          tauxA: [null],
          observation: [null],
        })
      );
    }
  }

  onAddDifficulte() {
    this.difficultes.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        etat: ['NON_RESOLU'],
        observation: [null],
        contenue: [null],
      })
    );
  }

  onAddSolution() {
    this.solutions.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        etat: ['INEFFICACE'],
        observation: [null],
        contenue: [null],
      })
    );
  }

  /**
   * Fonction de suppression des lignes d'options dans chaque cas.
   * @param type : Type de formulaire passer en paramètre.
   * @param i : La ligne d'option a supprimer.
   */
  deleteFormField(type, i, option?) {
    if(type === "INDEMNISATION") {
      this.indemnisations.removeAt(i)
    } else if(type === "OPTION_INDEMNISATION") {
      // @ts-ignore
      this.indemnisations.at(i).get('optionsIndemnisation').removeAt(option);
    } else if(type === "LINEAIRE") {
      this.lineaires.removeAt(i)
      this.onCalculLineaire();
    } else if(type === "OUVRAGE") {
      this.ouvrages.removeAt(i)
    } else if(type === "DEPLACEMENT") {
      this.deplacements.removeAt(i)
    } else if(type === "SITUATION") {
      this.situations.removeAt(i)
    } else if(type === "REALISATION_D") {
      this.avancementTravaux.removeAt(i)
    } else if(type === "OBJECTIF") {
      this.objectifs.removeAt(i)
    } else if(type === "DIFFICULTE") {
      this.difficultes.removeAt(i)
      this.solutions.removeAt(i)
    } else if(type === "SOLUTION") {
      this.difficultes.removeAt(i)
      this.solutions.removeAt(i)
    } else if(type === "AVENANT") {
      this.avenants.removeAt(i)
    } else if(type === "DESCRIPTION") {
      this.descriptions.removeAt(i)
    } else if(type === "MATRICE") {
      this.matrices.removeAt(i)
    }
  }
  addEmplois() {
    this.emplois.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        typeE: ["EMPLOIS DIRECT"],
        designation: [null],
        typeO: ["NATIONAUX"],
        genre: ["M"],
        fonction: ["AGENT"],
        nombreJeune: [null],
        nombreVieux: [null],
      })
    )
  }
  deleteEmplois(i) {
    this.emplois.removeAt(i)
  }
  onCalculEmplois() {
    // ***************** EMPLOYES *****************
    let totalEmploye = 0;
    let totalEmployeH = 0;
    let totalEmployeF = 0;

    // Jeunes employés (17-40 ans)
    let nbrJeuneEmploye = 0;
    let nbrJeuneEmployeH = 0;
    let nbrJeuneEmployeF = 0;
    let nbrJeuneIvoirienEmploye = 0;
    let nbrJeuneIvoirienEmployeH = 0;
    let nbrJeuneIvoirienEmployeF = 0;
    let nbrJeuneNonIvoirienEmploye = 0;
    let nbrJeuneNonIvoirienEmployeH = 0;
    let nbrJeuneNonIvoirienEmployeF = 0;

    // Employés de plus de 40 ans
    let nbrVieuxEmploye = 0;
    let nbrVieuxEmployeH = 0;
    let nbrVieuxEmployeF = 0;
    let nbrVieuxIvoirienEmploye = 0;
    let nbrVieuxIvoirienEmployeH = 0;
    let nbrVieuxIvoirienEmployeF = 0;
    let nbrVieuxNonIvoirienEmploye = 0;
    let nbrVieuxNonIvoirienEmployeH = 0;
    let nbrVieuxNonIvoirienEmployeF = 0;

    // ***************** EMPLOYES *****************
    let nbrEmplois = 0;
    let nbrEmploisH = 0;
    let nbrEmploisF = 0;
    let nbrEmplois_Direct = 0;
    let nbrEmplois_Indirect = 0;

    // Jeunes Emplois (17-40 ans)
    let nbrJeuneEmplois = 0;
    let nbrJeuneEmploisH = 0;
    let nbrJeuneEmploisF = 0;
    let nbrJeuneIvoirienEmplois = 0;
    let nbrJeuneIvoirienEmploisH = 0;
    let nbrJeuneIvoirienEmploisF = 0;
    let nbrJeuneNonIvoirienEmplois = 0;
    let nbrJeuneNonIvoirienEmploisH = 0;
    let nbrJeuneNonIvoirienEmploisF = 0;

    // Emplois de plus de 40 ans
    let nbrVieuxEmplois = 0;
    let nbrVieuxEmploisH = 0;
    let nbrVieuxEmploisF = 0;
    let nbrVieuxIvoirienEmplois = 0;
    let nbrVieuxIvoirienEmploisH = 0;
    let nbrVieuxIvoirienEmploisF = 0;
    let nbrVieuxNonIvoirienEmplois = 0;
    let nbrVieuxNonIvoirienEmploisH = 0;
    let nbrVieuxNonIvoirienEmploisF = 0;

    let arrayNationaux = [];
    let arrayNonNationaux = [];
    let arrayNationauxFeminin = [];
    let arrayNationauxMasculin = [];
    let arrayNonNationauxMasculin = [];
    let arrayNonNationauxFeminin = [];
    let arrayFeminin = [];
    let arrayMasculin = [];
    let arrayEmploisD = [];
    let arrayEmploisI = [];

    let _jeuneEmployes = 0;
    let _vieuxEmployes = 0;
    let _nbrJeuneEmployeH = 0;
    let _nbrVieuxEmployeH = 0;
    let _nbrJeuneEmployeF = 0;
    let _nbrVieuxEmployeF = 0;
    let _nbrJeuneIvoirienEmploye = 0;
    let _nbrVieuxIvoirienEmploye = 0;
    let _nbrJeuneIvoirienEmployeH = 0;
    let _nbrVieuxIvoirienEmployeH = 0;
    let _nbrJeuneIvoirienEmployeF = 0;
    let _nbrVieuxIvoirienEmployeF = 0;
    let _nbrJeuneNonIvoirienEmploye = 0;
    let _nbrVieuxNonIvoirienEmploye = 0;
    let _nbrJeuneNonIvoirienEmployeH = 0;
    let _nbrVieuxNonIvoirienEmployeH = 0;
    let _nbrJeuneNonIvoirienEmployeF = 0;
    let _nbrVieuxNonIvoirienEmployeF = 0;

    this.emplois.controls.forEach( item => {
      _jeuneEmployes += item.value.nombreJeune;
      _vieuxEmployes += item.value.nombreVieux;
    })
    arrayMasculin = this.emplois.controls.filter( item => { return item.value.genre === "MASCULIN" })
    arrayMasculin.forEach( item => {
      _nbrJeuneEmployeH += item.value.nombreJeune;
      _nbrVieuxEmployeH += item.value.nombreVieux;
    })
    arrayFeminin = this.emplois.controls.filter( item => { return item.value.genre === "FEMININ" })
    arrayFeminin.forEach( item => {
      _nbrJeuneEmployeF += item.value.nombreJeune;
      _nbrVieuxEmployeF += item.value.nombreVieux;
    })
    arrayNationaux = this.emplois.controls.filter( item => { return item.value.typeO === "NATIONAUX" })
    arrayNationaux.forEach( item => {
      _nbrJeuneIvoirienEmploye += item.value.nombreJeune;
      _nbrVieuxIvoirienEmploye += item.value.nombreVieux;
    })
    arrayNationauxMasculin = this.emplois.controls.filter( item => { return item.value.typeO === "NATIONAUX" && item.value.genre === "MASCULIN" })
    arrayNationauxMasculin.forEach( item => {
      _nbrJeuneIvoirienEmployeH += item.value.nombreJeune;
      _nbrVieuxIvoirienEmployeH += item.value.nombreVieux;
    })
    arrayNationauxFeminin = this.emplois.controls.filter( item => { return item.value.typeO === "NATIONAUX" && item.value.genre === "FEMININ" })
    arrayNationauxFeminin.forEach( item => {
      _nbrJeuneIvoirienEmployeF += item.value.nombreJeune;
      _nbrVieuxIvoirienEmployeF += item.value.nombreVieux;
    })
    arrayNonNationaux = this.emplois.controls.filter( item => { return item.value.typeO === "NON NATIONAUX" })
    arrayNationauxFeminin.forEach( item => {
      _nbrJeuneNonIvoirienEmploye += item.value.nombreJeune;
      _nbrVieuxNonIvoirienEmploye += item.value.nombreVieux;
    })
    arrayNonNationauxMasculin = this.emplois.controls.filter( item => { return item.value.typeO === "NON NATIONAUX" && item.value.genre === "MASCULIN" })
    arrayNonNationauxMasculin.forEach( item => {
      _nbrJeuneNonIvoirienEmployeH += item.value.nombreJeune;
      _nbrVieuxNonIvoirienEmployeH += item.value.nombreVieux;
    })
    arrayNonNationauxFeminin = this.emplois.controls.filter( item => { return item.value.typeO === "NON NATIONAUX" && item.value.genre === "FEMININ" })
    arrayNonNationauxFeminin.forEach( item => {
      _nbrJeuneNonIvoirienEmployeF += item.value.nombreJeune;
      _nbrVieuxNonIvoirienEmployeF += item.value.nombreVieux;
    })

    nbrJeuneEmploye = _jeuneEmployes
    nbrVieuxEmploye = _vieuxEmployes
    nbrJeuneEmployeH = _nbrJeuneEmployeH
    nbrVieuxEmployeH = _nbrVieuxEmployeH
    nbrJeuneEmployeF = _nbrJeuneEmployeF
    nbrVieuxEmployeF = _nbrVieuxEmployeF
    nbrJeuneIvoirienEmploye = _nbrJeuneIvoirienEmploye
    nbrVieuxIvoirienEmploye = _nbrVieuxIvoirienEmploye
    nbrJeuneIvoirienEmployeH = _nbrJeuneIvoirienEmployeH
    nbrVieuxIvoirienEmployeH = _nbrVieuxIvoirienEmployeH
    nbrJeuneIvoirienEmployeF = _nbrJeuneIvoirienEmployeF
    nbrVieuxIvoirienEmployeF = _nbrVieuxIvoirienEmployeF
    nbrJeuneNonIvoirienEmploye = _nbrJeuneNonIvoirienEmploye
    nbrVieuxNonIvoirienEmploye = _nbrVieuxNonIvoirienEmploye
    nbrJeuneNonIvoirienEmployeH = _nbrJeuneNonIvoirienEmployeH
    nbrVieuxNonIvoirienEmployeH = _nbrVieuxNonIvoirienEmployeH
    nbrJeuneNonIvoirienEmployeF = _nbrJeuneNonIvoirienEmployeF
    nbrVieuxNonIvoirienEmployeF = _nbrVieuxNonIvoirienEmployeF
    totalEmployeH = nbrJeuneEmployeH + nbrVieuxEmployeH + nbrJeuneIvoirienEmployeH + nbrVieuxIvoirienEmployeH + nbrJeuneNonIvoirienEmployeH + nbrVieuxNonIvoirienEmployeH
    totalEmployeF = nbrJeuneEmployeF + nbrVieuxEmployeF + nbrJeuneIvoirienEmployeF + nbrVieuxIvoirienEmployeF + nbrJeuneNonIvoirienEmployeF + nbrVieuxNonIvoirienEmployeF
    totalEmploye = totalEmployeH + totalEmployeF

    arrayEmploisD = this.emplois.controls.filter( item => { return item.value.typeE === "EMPLOIS DIRECT" })
    arrayEmploisI = this.emplois.controls.filter( item => { return item.value.typeE === "EMPLOIS INDIRECT" })
  }

  /**
   * Fonction permettant de vider certaines lignes d'option en fonction du type de rapport.
   * @param type : Type de rapport (MENSUEL | HEBDOMADAIRE)
   */
  clearFromGroup(type) {
    if (type) {
      this.form.get('type').setValue(type)
      if(type === 'MENSUEL') {
        this.avenants.controls = [];
        this.ouvrages.controls = [];
        this.objectifs.controls = [];
        this.solutions.controls = [];
        this.lineaires.controls = [];
        this.situations.controls = [];
        this.difficultes.controls = [];
        this.realisations.controls = [];
        this.deplacements.controls = [];
        this.indemnisations.controls = [];
        this.avancementTravaux.controls = [];
        this.recapitulatifAvancements.controls = [];
      } else {
        this.matrices.controls = [];
        this.descriptions.controls = [];
      }
    }
  }

  /**
   * Fonction permetant des remplir les formmulaire specifier par le parametre 'data' au changement de l'etat.
   * @param data : Ce paramètre represente la ligne d'option dont l'etat a été changer.
   */
  pushDataOnFormField(data) {
    data.date = DateHelperService.getFormatFrenchDate(data.date);
    if(data.type === 'OBJECTIF') {
      return this.objectifs.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          date: [data.date ? data.date : null],
          contenue: [data.contenue ? data.contenue : null],
        })
      );
    } else if(data.type === 'DIFFICULTE') {
      return this.difficultes.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          date: [data.date ? data.date : null],
          contenue: [data.contenue ? data.contenue : null],
        })
      );
    } else if(data.type === 'SOLUTION') {
      return this.solutions.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          date: [data.date ? data.date : null],
          contenue: [data.contenue ? data.contenue : null],
        })
      );
    }
  }

  /**
   * Fonction: Ecouteur d'evenement aux selection sur le champs (Ajouter des options PAR/PAP)
   * @param item : Le block
   * @param value : La valeur selectionnée (OUI / NON)
   */
  onSelectOptionPar(item, $event) {
    const value = $event.target.value
    if(value === 'OUI') {
      for(let i = 0; i < this.optionParRow.length; i++){
        var libelle = this.optionParRow[i].libelle;
        var nombre = this.optionParRow[i].nombre;
        var montant = this.optionParRow[i].montant;
        item.get('optionsIndemnisation').push(
          this.formBuild.group({
            uuid: [null],
            id: [null],
            libelle: [libelle],
            nombre: [nombre],
            montant: [montant],
          })
        );
      }
    } else {
      if(item.get('optionsIndemnisation').controls.length > 0) {
        Swal.fire({
          title: '',
          text: 'Le changement de la réponse en NON supprimera également les options déjà créées',
          icon: 'warning',
          showCancelButton: false,
          showCloseButton: false,
          cancelButtonText: 'Annuler',
          confirmButtonText: 'D\'accord',
          confirmButtonColor: '#1bc943',
        }).then((willDelete) => {
          if (!willDelete.dismiss) {
            item.get('optionPar').setValue('NON')
            item.get('optionsIndemnisation').controls = []
          }
        });
      }
    }
  }

  /**
   * Fonction permettant de remplir le tableau de situation financiere au lancement.
   * @param projet : Projet.
   */
  getSituationData(projet) {
    this.situationRow = [      
      {
        entreprise: 'Contrat Maitre d’Œuvre - ' + projet?.mission,
        decompteEmis: projet?.montantDE,
        decomptePaye: projet?.montantDEP,
      },
      {
        entreprise: 'Marché de Travaux  - ' + projet?.entreprise,
        decompteEmis: projet?.montantDE,
        decomptePaye: projet?.montantDEP,
      },
    ]
  }

  /**
   * Fonction permettant d'initialiser le formulaire de situation financiere au lancement.
   */
  onInitSituationForm() {
    for(let i = 0; i < this.situationRow.length; i++){
      var entreprise = this.situationRow[i].entreprise;
      var decompteEmis = this.situationRow[i].decompteEmis;
      var decomptePaye = this.situationRow[i].decomptePaye;
      this.situations.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          entreprise: [entreprise],
          decompteEmis: [decompteEmis],
          decomptePaye: [decomptePaye],
          pourcentage: [0],
          taux: [0],
        })
      );
    }
  }
  getTaskChildren(taskId) {
    return this.options.filter(child => child.parentId === taskId)
  }

  /**
   * Fonction permettant de préremplir les options réalisation au lancement.
   * @param data : Ligne des sections permettant de préremplir de formulaire.
   */
  onInitRealisationForm(data) {
    let poids = 0;
    let totalDqe = 0;
    let lastTaux = 0;
    let totalPoids = 0;
    let pourcentage = 0;
    let tauxPondere = 0;
    let qteExecute: any;
    let justification: any;
    let lastJustification = '';
    let tauxExecutionGlobal = 0;
    let parentsArray: any[] = [];

    let onlyParentsArray = data.filter(task => task.parentId === null)
    onlyParentsArray.forEach(parent => {
      let object = {
        code: parent.code,
        designation: parent.libelle,
        total: 0,
        percent: 0
      }
      data.forEach(task => {
        if (task.parentId === parent.uuid) {
          object.total += task.total ? task.total : (task.prix * task.quantite)
        }
      })
      let children = this.getTaskChildren(parent.uuid)

      if (children && children.length === 0) {
        object.total = parent.total ? parent.total : 0
      }
      parentsArray.push(object)
    })
    parentsArray.forEach(parent => {
      totalDqe += parent.total ? parent.total : 0;
    })

    parentsArray.forEach((item, i) => {
      lastTaux = this.lastRapport && this.lastRapport.realisationRapports[i] ? this.lastRapport.realisationRapports[i].qteExecute : 0;
      lastJustification = this.lastRapport && this.lastRapport.realisationRapports[i] ? this.lastRapport.realisationRapports[i].justification : '';

      // pourcentage = ((item.total * 100) / totalDqe);
      // pourcentage = ((item.total * 100) / this.dq.montantT);
      pourcentage = ((item.total * 100) / totalDqe);
      poids = Math.round(pourcentage * 100) / 100;

      tauxPondere = (lastTaux && lastTaux === 100) ? (lastTaux *  poids) : null;

      qteExecute = {
        value: lastTaux && lastTaux === 100 ? lastTaux : null,
        disabled: lastTaux && lastTaux === 100 ? true : false
      }
      if(lastTaux && lastTaux === 100) {
        justification = lastJustification;
        tauxExecutionGlobal += tauxPondere;
        this.editJustificationValue = false;
      } else {
        justification = null;
        tauxExecutionGlobal = 0;
        this.editJustificationValue = true;
      }
      this.tauxExecutionGlobal = Math.round(tauxExecutionGlobal * 100) / 100;

      this.realisations.controls.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          code: [item.code],
          designation: [item.designation],
          poids: [pourcentage],
          taux: [lastTaux],
          qteExecute: [qteExecute],
          tauxPondere: [tauxPondere],
          justification: [justification],
          pieceJustificatif: [null],
          pieceJustificatifSource: [null],
          optionDevisQuantitatif: [item.uuid],
        })
      )
    })

    this.realisations.controls.forEach(item => {
      totalPoids += item.value.poids
    })
    this.totalPoids = Math.round(totalPoids)
    this.f['tauxExecutionGlobal'].setValue(this.tauxExecutionGlobal)
  }

  /**
   * Fonction permettant de préremplir les options d'avancement travaux au lancement.
   * @param lastRapport : Le rapport passé.
   */
  onInitAvancementForm(lastRapport) {
    let avancementTravaux = lastRapport ? lastRapport.avancementTravaux : null;
    if(avancementTravaux && avancementTravaux.length > 0) {
      this.showAlert = true
      avancementTravaux.forEach(item => {
        this.avancementTravaux.push(
          this.formBuild.group({
            id: [null],
            uuid: [null],
            code: [item.code],
            parentCode: [item.parentCode],
            designation: [item.designation],
            realisationA: [item.realisationA],
            qteExecute: [item.qteExecute],
            optionDevisQuantitatif: [item.optionDevisQuantitatif ? item.optionDevisQuantitatif.uuid : null],
          })
        );
      })
    } else {
      this.avancementTravaux.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          code: [null],
          parentCode: [null],
          designation: [null],
          realisationA: [null],
          qteExecute: [null],
          optionDevisQuantitatif: [null],
        })
      );
    }
  }

  /**
   * Fonction permettant de préremplir les options de recapitulatif avancement travaux au lancement.
   * @param data : Ligne des sections permettant de préremplir de formulaire.
   */
  onInitRecapAvancementForm(data) {
    this.recapitulatifAvancements.clear()
    data.forEach(item => {
      this.recapitulatifAvancements.controls.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          code: [item.code],
          designation: [item.libelle],
          tauxAvancement: [0],
          optionDevisQuantitatif: [item.uuid],
        })
      )
    })
  }

  /**
   * Fonction d'ecoute a la selection du champs Accident de travail
   * @param $event : Valeur selectionnée (OUI | NON)
   */
  onAccidentExist($event) {
    if($event.target.value === 'NON') {
      this.f['arretNbre'].setValue(null)
      this.f['heureTravail'].setValue(null)
      this.f['heurePerdu'].setValue(null)
      this.f['gravite'].setValue(null)
      this.f['arretNotNbre'].setValue(null)
    }
  }

  /**
   * Fonction de calcul sur le HSE
   */
  onCalcul() {
    var tpges = 0;
    var acTaux = 0;
    var amTaux = 0;
    var ancTaux = 0;
    var opgesTaux = 0;
    var gravite = 0;
    var frequence = 0;
    var arretNbre = 0;
    var nbrSalarie = 0;
    var heurePerdu = 0;
    var heureTravail = 0;

    if(
      !this.isNegative(this.f['acTaux']) &&
      !this.isNegative(this.f['amTaux']) &&
      !this.isNegative(this.f['ancTaux']) &&
      !this.isNegative(this.f['arretNbre']) &&
      !this.isNegative(this.f['heurePerdu']) &&
      !this.isNegative(this.f['nbrSalarie']) &&
      !this.isNegative(this.f['heureTravail'])
    ) {
      acTaux = this.f['acTaux'].value;
      amTaux = this.f['amTaux'].value;
      ancTaux = this.f['ancTaux'].value;
      arretNbre = this.f['arretNbre'].value;
      heurePerdu = this.f['heurePerdu'].value;
      nbrSalarie = this.f['nbrSalarie'].value;
      heureTravail = this.f['heureTravail'].value;

      gravite = heurePerdu && heureTravail ? ((heurePerdu / heureTravail) * 1000) : 0;
      frequence = arretNbre && nbrSalarie ? ((arretNbre / nbrSalarie) * 1000) : 0 ;
      this.f['gravite'].setValue(Math.trunc(gravite))
      this.f['frequence'].setValue(Math.trunc(frequence))
      opgesTaux = this.f['opgesTaux'].value;
      tpges = ((acTaux + amTaux + ancTaux + opgesTaux) / 4);
      this.tpges = tpges;
      this.f['tpges'].setValue(Math.trunc(tpges));
  
      this.poidTpges = this.f['tpges'].value  > 95 ? 5 : 0;
      this.poidgravite = this.f['gravite'].value < 20 ? 5 : 0;
      this.poidFrequence = this.f['frequence'].value < 20 ? 5 : 0;
      this.poidNbrAccident = this.f['arretNbre'].value === 0 ? 5 : 0;
      this.poidGeneral = (this.poidNbrAccident + this.poidgravite + this.poidFrequence + this.poidTpges);
    }
  }

  /**
   * Fonction de calcul des decompte sur la situation financiere.
   */
  onCalculDecompte() {
    let linePrc = 0;
    let lineTaux = 0;
    let totalPrc = 0;
    let totalEmis = 0;
    let totalPaye = 0;
    let totalTaux = 0;
    let moyLinePrc = 0;
    let moyLineTaux = 0;
    let decomptePaye = 0;
    let decompteEmis = 0;
    let situationsLength = 0;
    let totalPrcPaiement = 0;
    let totalTauxAvancement = 0;
    this.situations.controls.forEach(elem => {
      if(!this.isNegative(elem.get("decompteEmis")) && !this.isNegative(elem.get("decomptePaye"))) {
        decompteEmis = elem.value.decompteEmis
        decomptePaye = elem.value.decomptePaye
        if(decomptePaye > decompteEmis) {
          Swal.fire(
            'Attention !',
            'Le décompte payé ne peut être supérieur au décompte à emis !',
            'warning'
          );
          elem.get('paye').setValue(null)
        }
        moyLinePrc = ((decomptePaye * 100) / decompteEmis);
        //moyLineTaux = ((decomptePaye * 100) / this.projet.budget);
        moyLineTaux = ((decompteEmis * 100) / this.projet.budget);
        linePrc = Math.round(moyLinePrc * 100) / 100;
        lineTaux = Math.round(moyLineTaux * 100) / 100;
        elem.get('taux').setValue(lineTaux);
        elem.get('pourcentage').setValue(linePrc);
  
        totalEmis += decompteEmis;
        totalPaye += decomptePaye;
        totalTaux += elem.get('taux').value;
        totalPrc += elem.get('pourcentage').value;
      }
    });
    this.totalEmis = totalEmis;
    this.totalPaye = totalPaye;
    situationsLength = this.situations.length;
    totalPrcPaiement = totalPrc / situationsLength;
    totalTauxAvancement = totalTaux / situationsLength;

    // this.totalPrc = totalPrc / this.situations.length;
    this.totalPrcPaiement = Math.round(totalPrcPaiement * 100) / 100
    this.totalTauxAvancement = Math.round(totalTauxAvancement * 100) / 100
  }

  /**
   * Verifier si la valeur renseigner est positie
   * @param control Champ renseigner
   * @returns 
   */
  isNegative(control): boolean {
    if (control.value && control.value < 0) {
      Swal.fire('Valeur Négative', 'Impossible de renseigner une valeur négative.', 'error');
      control.reset();
      return true;
    }
    return false;
  }

  /**
   * Fonction de calcul de l'etat d'avancement physique.
   * @param item : La ligne d'option indexée
   * @param index
   */
  onCalculOption(item, index) {
    this.key = index;
    let tauxPondere = 0;
    let tauxPondereArr = 0;
    let totaltauxPhysique = 0;

    if(!this.isNegative(item.get("qteExecute"))) {
      // Vérifier si la quantité exécutée est inférieure au taux S-1
      if((item.get("qteExecute").value < item.get("taux").value)) {
        Swal.fire({
          title: 'Justification',
          text: 'La quantité renseignée est inférieure à celle qui correspond au taux de s-1. Veuillez justifier cette régression.',
          icon: 'warning',
          allowEscapeKey: false,
          showCancelButton: true,
          showCloseButton: false,
          allowOutsideClick: false,
          cancelButtonText: 'Annuler',
          confirmButtonText: 'Justifier',
          confirmButtonColor: '#1bc943',
        }).then((result: any) => {
          if (!result.dismiss) {
            this.modale(this.justificationForm, "modal-basic-title", "lg", true, "static");
          }
        });
      }
  
      // Vérifier si la quantité exécutée est supérieure à 100.
      if(item.get("qteExecute").value > 100) {
        Swal.fire(
          'Attention !',
          'La quantité exécutée ne doit pas être superieur à 100% !',
          'warning'
        );
        item.get('qteExecute').setValue(100)
        tauxPondere = ((item.get("poids").value * item.get("qteExecute").value) / 100);
      } else {
        tauxPondere = ((item.get("poids").value * item.get("qteExecute").value) / 100);
      }
      tauxPondereArr = parseFloat(tauxPondere.toFixed(2));
      item.get("tauxPondere").setValue(tauxPondereArr);
      this.realisations.controls.forEach(elem => {
        totaltauxPhysique += elem.get("tauxPondere").value;
      })
  
      this.tauxExecutionGlobal = parseFloat(totaltauxPhysique.toFixed(2))
      this.f['tauxExecutionGlobal'].setValue(this.tauxExecutionGlobal)
    }
  }

  onCalculOptionD() {
    let totalTaux = 0;
    let recapTauxAv = 0;
    let optionLength = 0;
    let totalQuantite = 0;
    this.avancementTravaux.controls.forEach(elem => {
      if(!this.isNegative(elem.get("qteExecute"))) {
        totalQuantite += elem.get('qteExecute').value
      }
    })

    optionLength = this.avancementTravaux.controls.length;
    totalTaux = ((totalQuantite * optionLength) / 100);
    this.optionTotalDetail = (Math.round(totalTaux * 100) / 100);

    this.recapitulatifAvancements.controls.forEach(parent => {
      recapTauxAv = 0;
      this.avancementTravaux.controls.forEach(val => {
        if(!this.isNegative(val.get("qteExecute"))) {
          if(parent.get('code').value === val.get('parentCode').value) {
            recapTauxAv += val.get('qteExecute').value
          }
        }
      })
      parent.get('tauxAvancement').setValue(recapTauxAv)
    })
    this.f['tauxTravauxGlobal'].setValue(this.optionTotalDetail)
  }

  /**
   * Fonction au click du bouton enregistrer dans le modal de justification.
   * @param modal : Modal
   * @param item : Ligne d'option
   */
  onSave(modal) {
    let key = this.key;
    let index = this.realisations.controls.indexOf(key);
    let row = this.realisations.controls[key];
    let justification = this.formJusti.get('justification').value
    let pieceJustificatif = this.formJusti.get('pieceJustificatif').value
    let pieceJustificatifSource = this.formJusti.get('pieceJustificatifSource').value

    row.get('justification').setValue(justification);
    row.get('pieceJustificatif').setValue(pieceJustificatif);
    row.get('pieceJustificatifSource').setValue(pieceJustificatifSource);
    modal.dismiss('justification');

    this.formJusti.reset();
    //@ts-ignore
    this.selectedFiles = [];
    this.justificationFiles = [];
  }

  /**
   * Fermer le modale de justification
   * @param modal : Modal
   */
  onCloseModal(modal) {
    modal.dismiss('justification');
    this.formJusti.reset();
  }

  /**
   * Fonction de chargement de fichier de justification.
   * @param files : Fichier chargé
   */
  uploadJustificationFiles(event) {
    this.selectedFiles = event.target.files;
    if(this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Piece justificatif")
      }
      this.pieceName = this.selectedFiles[0];
      for (let i = 0; i < this.selectedFiles.length; i++) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.justificationFiles.push(e.target.result);
          this.formJusti.patchValue({
            pieceJustificatifSource: this.justificationFiles
          });
        };
        reader.readAsDataURL(this.selectedFiles[i]);
      }
    }
  }

  onDelete(index: number) {
    this.justificationFiles.splice(index, 1);
    //@ts-ignore
    this.selectedFiles = Array.from(this.selectedFiles).filter((_, i) => i !== index);
  }

  /**
   * Fonction de modification de la justification,
   * @param item : Ligne d'option
   */
  editJustification(item) {
    // let decodePiece = atob(this.formJusti.get('pieceJustificatif').value);
    this.modale(this.justificationForm, "modal-basic-title", "lg", true, "static");
    this.formJusti.patchValue({
      justification: item.get('justification').value,
      pieceJustificatif: item.get('pieceJustificatif').value,
      pieceJustificatifSource: item.get('pieceJustificatifSource').value,
    });
  }

  onCalculLineaire() {
    let totalLineaire = 0;
    this.lineaires.controls.forEach(item => {
      // totalLineaire += item.get('lineaireR').value
      // totalLineaire = item.get('lineaireR').value
      // totalLineaire = this.lineaires.controls[0].get('lineaireR').value;
      if(!this.isNegative(item.get("lineaireR"))) {
        totalLineaire = this.lineaires.controls[0].get('lineaireR').value;
      }

    })
    this.lineaireRealise = totalLineaire;
    this.f['lineaireRealise'].setValue(this.lineaireRealise)
  }

  /**
   * Fonction de creation des champs dans la realisation detaillée
   * @param item : Ligne d'option
   */
  onSelectOption(item) {
    let parentId = item.parentId ? item.parentId : null
    if (parentId) {
      this.optionDqService.show(parentId).subscribe((res) => {
        if (res) {
          this.avancementTravaux.push(
            this.formBuild.group({
              uuid: [null],
              id: [null],
              code: [item.code],
              designation: [item.libelle],
              parentCode: [res.code],
              realisationA: [{value: null, disabled: item.parentId === null ? true : false}],
              qteExecute: [{value: null, disabled: item.parentId === null ? true : false}],
              optionDevisQuantitatif: [item.uuid],
            })
          )
        }
      })
    } else {
      this.avancementTravaux.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          code: [item.code],
          designation: [item.libelle],
          parentCode: [null],
          realisationA: [{value: null, disabled: item.parentId === null ? true : false}],
          qteExecute: [{value: null, disabled: item.parentId === null ? true : false}],
          optionDevisQuantitatif: [item.uuid],
        })
      )
    }
  }

  /**
   * Fonction de verification de l'etat sur des objectif ...
   * @param val : L'etat (ATTEINT | RESOLU | EFFICACE)
   * @param item : Element indexé (Objectif, difficulté, solution)
   */
  onChangeEtat($event, item) {
    const val = $event.target.value;
    let etatO = "";
    let observationO  = "";
    let condiction = (val === 'ATTEINT' || val === 'RESOLU' || val === 'EFFICACE');
    Swal.fire({
      title: 'Observation',
      text: 'Observation obligatoire',
      input: 'textarea',
      inputAttributes: {
        autocapitalize: 'off',
        placeholder: "Faites une observation"
      },
      showCloseButton: true,
      showCancelButton: true,
      cancelButtonText: 'Quitter',
      confirmButtonText: condiction ? '<i class="pe-7s-check"></i> Valider' : '<i class="pe-7s-refresh"></i> Reconduire',
      confirmButtonColor: condiction ? '#1bc943' : '#f4772e',
      preConfirm: (observation) => {},
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result: any) => {
      if (result.value) {
        const data = {
          rapport: this.lastRapport.uuid,
          uuid: item.uuid,
          etat: condiction ? val : 'RECONDUIRE',
          observation: result.value,
        }
        etatO = data.etat ? data.etat : "NOUVEAU";
        observationO = data.observation ? data.observation : "NOUVEAU";
        this.rapportService.changeStatus(data).subscribe((res: any) => {
          if (res.status === 'success') {
            item.etat = etatO
            item.observation = observationO
            Swal.fire('', 'Status changé avec succès !', 'success');
            if(!condiction) {
              this.pushDataOnFormField(item)
            }
          }
        });
      }
    })
  }

  onShowLengende(type){
    if(type ==='HSE') {
      this.legendeUrl = 'assets/images/rapprt-projet/recapitulatif.PNG';
      this.modale(this.previewFiles, "modal-basic-title", "xl", true, "static");
    } else if(type ==='INDEMNISATION') {
      this.legendeUrl = 'assets/images/rapprt-projet/ex-indemnisation.png';
      this.modale(this.previewFiles, "modal-basic-title", "xl", true, "static");
    }
  }

  onConfirm() {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment valider l\'enregistrement ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (!willDelete.dismiss) {
        this.onSubmit('TERMINE');
      }
    });
  }

  /**
   * Fonction d'enregistrement
   * @param type: TERMINE | BROUILLON. Type d'enregistrement. Il est a deux valeurs
  */
  onSubmit(type?) {
    this.f['typeEnregistrement'].setValue(type)
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const file = this.uploadService.getDataFileUpload()
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.rapportService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);

            this.actionEvent.emit('CLOSE');
            this.toggleCollapse();
            
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'RAPPORT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'RAPPORT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else {
      return;
    }
  }
  reset() {
    this.form.reset();
  }
  modale(component, type, size, center, backdrop, style?) {
    this.modalService.open(
      component, {
        windowClass: style,
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      }
    ).result.then((result: any) => {}, (reason) => {});
  }
  
  goBack() {
    if (this.form.dirty) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
          confirmButton: "btn btn-primary ms-2",
          cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
      });

      swalWithBootstrapButtons.fire({
        title: "Abandonner les modifications ?",
        icon: "question",
        html: `
          <h6>Voulez-vous vraiment quitter cette page ?</h6>
          <small>Des modifications non sauvegardées seront perdues si vous quittez le formulaire.</small>
        `,
        showCancelButton: true,
        confirmButtonText: "Oui, quitter",
        cancelButtonText: "Non, rester",
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          this.actionEvent.emit('CLOSE');
        }
      });
    } else {
      this.actionEvent.emit('CLOSE');
    }
    this.toggleCollapse();
  }

   showPreviousStep(event?: Event) {
    this.ngWizardService.previous();
  }

  showNextStep(event?: Event) {
    this.ngWizardService.next();
  }

  resetWizard(event?: Event) {
    this.ngWizardService.reset();
  }

  setTheme(theme: THEME) {
    this.ngWizardService.theme(theme);
  }

  stepChanged(args: StepChangedArgs) {
    console.log(args.step);
  }

  isValidTypeBoolean: boolean = true;

  isValidFunctionReturnsBoolean(args: StepValidationArgs) {
    return true;
  }

  isValidFunctionReturnsObservable(args: StepValidationArgs) {
    return of(true);
  }

  get f() {return this.form.controls;}
  get emplois() { return this.form.get('emplois') as FormArray; }
  get matrices() { return this.form.get('matrices') as FormArray; }
  get avenants() { return this.form.get('avenants') as FormArray; }
  get ouvrages() { return this.form.get('ouvrages') as FormArray; }
  get lineaires() { return this.form.get('lineaires') as FormArray; }
  get objectifs() { return this.form.get('objectifs') as FormArray; }
  get solutions() { return this.form.get('solutions') as FormArray; }
  get situations() { return this.form.get('situations') as FormArray; }
  get difficultes() { return this.form.get('difficultes') as FormArray; }
  get realisations() { return this.form.get('realisations') as FormArray; }
  get deplacements() { return this.form.get('deplacements') as FormArray; }
  get descriptions() { return this.form.get('descriptions') as FormArray; }
  get indemnisations() { return this.form.get('indemnisations') as FormArray; }
  get avancementTravaux() { return this.form.get('avancementTravaux') as FormArray; }
  get recapitulatifAvancements() { return this.form.get('recapitulatifAvancements') as FormArray; }
}