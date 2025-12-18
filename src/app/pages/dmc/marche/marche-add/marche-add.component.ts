import {Component, Input, OnInit} from '@angular/core';
import {MarcheService} from '@core/services/dmc/marche.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import {FormArray, FormBuilder, FormGroup, UntypedFormGroup, Validators} from '@angular/forms';
import {GlobalComponent} from "../../../../global-component";
import {Subscription} from "rxjs";
import {FolderUploadService} from "@services/other/folder-upload.service";
import {DateHelperService} from "@core/helpers/date-helper.service";
import Swal from "sweetalert2";
import {GroupeProjetService} from "@services/projet/groupe-projet.service";
import {NgbActiveModal} from "@ng-bootstrap/ng-bootstrap";
import {BsLocaleService} from "ngx-bootstrap/datepicker";
import {BailleurService} from "@services/dmc/bailleur.service";
import {AngularEditorConfig} from "@kolkov/angular-editor";
import {AgentService} from "@services/rh/agent.service";

@Component({
  selector: 'app-marche-add',
  templateUrl: './marche-add.component.html',
  styleUrls: ['./marche-add.component.scss']
})
export class MarcheAddComponent implements OnInit {
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;

  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  form!: UntypedFormGroup;
  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  flatpickr= GlobalComponent.flatpickrOptions;
  unsubscribe: Subscription[] = [];
  title: string = "Ajout d'appel d'offre";

  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  typeAO = [
    { label: "ETUDE", value: "BUREAU_ETUDE"},
    { label: "OPÉRATION", value: "ENTREPRISE_TRAVAUX"},
    { label: "CONTRÔLE", value: "MISSION_CONTROLE"}
  ];

  modePassationRow = [
    { label: "AOO (Appel d'Offres National Ouvert)", value: "AOO"},
    { label: "AOI (Appel d'Offres International Ouvert)", value: "AOI"},

    { label: "AMI + AOR (Appel d'Offres Restreint précédé d'un Appel à Manifestation d'Intérêt)", value: "AMI + AOR"},
    { label: "AOR (Appel d'Offres Restreint)", value: "AOR"},
    { label: "PQL + AO (Appel d'Offres Ouvert Précédé d'une Préqualification)", value: "PQL + AO"},


    { label: "PSL (Procédure Simplifiée à compétition Limitée)", value: "PSL"},
    { label: "PSO (Procédure Simplifiée à compétition Ouverte)", value: "PSO"},

    { label: "Contrat passé en Procédure Simplifiée avec demande de Cotation (PSC)", value: "PSC"},


    { label: "G/G (marché de Gré à Gré)", value: "G/G"},
    { label: "DSP (convention de Délégation de Service Public, préciser si Parténariat Public Privé)", value: "DSP"},
  ]

  categorieRow = [
    { label: "FONCTIONNEMENT SOGEDI", value: "FONCTIONNEMENT"},
    { label: "OPÉRATION", value: "MOD"},
  ]

  phases = [
    { label: "EN ATTENTE DE LANCEMENT", value: "ATTENTE"},
    { label: "APPEL D'OFFRE EN COURS", value: "EN COURS"},
    { label: "APPEL D'OFFRE TERMINER", value: "TERMINE"},
  ]

  boolResponse = [
    { label: 'OUI', value: 'OUI' },
    { label: 'NON', value: 'NON' },
  ]

  typePlanification = [
    {label: 'PLANIFIÉ', value: 'PLANIFIE'},
    // {label: 'NON PLANIFIÉ', value: 'NON PLANIFIE'},
  ]

  ligneSelected: any;
  autoriteSelected?: any;
  groupeProjetSelected: any;
  groupeSelected: any;
  convention: any;
  bailleurs: any[] = [];
  dataOfBailleurs: any;
  programmeSelected: any;
  showMontantAO: boolean = true;
  isRequire: Boolean = true;

  marche: any
  agent: any
  selectedAgent: any

  // ===== ÉDITEURS =====
  editorConfig: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: 'auto',
    minHeight: '250px',
    maxHeight: 'auto',
    width: 'auto',
    minWidth: '0',
    translate: 'yes',
    enableToolbar: true,
    showToolbar: true,
    placeholder: 'Entrez le texte ici...',
    defaultParagraphSeparator: '',
    defaultFontName: '',
    defaultFontSize: '',
    fonts: [
      {class: 'arial', name: 'Arial'},
      {class: 'times-new-roman', name: 'Times New Roman'},
      {class: 'calibri', name: 'Calibri'},
      {class: 'comic-sans-ms', name: 'Comic Sans MS'}
    ],
    customClasses: [
      {
        name: 'quote',
        class: 'quote',
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: 'titleText',
        class: 'titleText',
        tag: 'h1',
      },
    ],
    toolbarPosition: 'top',
    toolbarHiddenButtons: [
      ['bold', 'italic'],
      ['link', 'unlink', 'customClasses', 'insertImage', 'insertVideo', 'removeFormat', 'toggleEditorMode'],
      ['fontSize']
    ]
  };

  constructor(
    private formBuilder: FormBuilder,
    private emitter: EmitterService,
    public activeModal: NgbActiveModal,
    private localeService: BsLocaleService,
    private marcheService: MarcheService,
    private uploadService: FolderUploadService,
    private groupeProjetService: GroupeProjetService,
    private bailleurService: BailleurService,
    private agentService: AgentService,
  ) {
    this.localeService.use('fr');
  }

  ngOnInit(): void {
    this.initForm();
    this.edit = this.modalRefData?.edit;
    this.marche = this.modalRefData?.marche;
    this.getBailleurs()
    if (this.edit && this.marche && this.marche.uuid) {
      this.title = `Modifier l'appel d'offre: ${this.marche.code}`;
      this.editForm();
    } else {
      this.title = "Ajouter un appel d'offre";
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      liaisonGroupeProjet: ['OUI', [Validators.required]],
      typePlan: ['NON PLANIFIE', [Validators.required]],
      planning: [null],
      numero: [null, [Validators.required]],
      categorieAppel: ['FONCTIONNEMENT', [Validators.required]],
      groupeProjet: [null],
      titre: [null, [Validators.required]],
      bailleurs: [null],
      ligne: [null],
      autorite: [null],
      objet: [null, [Validators.required]],
      groupe: [null, [Validators.required]],
      phase: ['EN ATTENTE DE LANCEMENT', [Validators.required]],
      type: ['PRESTATION_SERVICE', [Validators.required]],
      mode: ['AOO', [Validators.required]],
      part: ['OUI', [Validators.required]],
      pourcentage: [0, [Validators.min(0)]],
      personnes: this.formBuilder.array(this.itemPersonnes()),
      montant: [0, [Validators.required]],
      typeAO: ['EXECUTION', [Validators.required]]
    })
  }

  getBailleurs() {
    this.bailleurService.index().subscribe(res => { this.bailleurs = res });
  }

  setGroupeProjetUuid(uuid) {
    if(uuid) {
      this.f['groupeProjet'].setValue(uuid);
      this.onLoadProjet(uuid);
      this.groupeProjetService.show(uuid).subscribe((res) => {
        if (res) {
          if (res.ligne) {
            this.ligneSelected = {
              title: res.ligne ? res.ligne.libelle : null,
              detail: res.ligne ? res.ligne.codeLigne : null,
            }
            this.f['ligne'].setValue(res.ligne.uuid)
          } else {
            this.f['ligne'].setValue(null)
          }
          if (res.groupe) {
            this.groupeSelected = {
              title: res.groupe ? res.groupe.libelle : null,
              detail: res.groupe ? res.groupe.type : null,
            }
            this.f['groupe'].setValue(res.groupe.uuid);
          } else {
            this.f['groupe'].setValue(null)
          }
          if (res.convention) {
            if (res.convention.autorite) {
              this.autoriteSelected = {
                title: res.convention.autorite ? res.convention.autorite.libelle : null,
                detail: res.convention.autorite ? res.convention.autorite.libelle : null,
              }
              this.f['autorite'].setValue(res.convention.autorite.uuid)
            } else {
              this.f['autorite'].setValue(null)
            }

            if (res.convention.options) {
              let bailleurs = []
              res.convention.options.forEach(option => {
                bailleurs.push(option.bailleur.uuid)
              });
              this.f['bailleurs'].setValue(bailleurs)
            } else {
              this.f['bailleurs'].setValue(null)
            }
          }
        }
      })
    } else {
      this.f['groupeProjet'].setValue(null);
    }
  }

  onLoadProjet(uuid){
    this.groupeProjetService.show(uuid).subscribe(res => {
      if(res.convention) {
        const tab = [];
        this.convention = res.convention;
        this.autoriteSelected = this.convention.autorite;
        res.convention.options.forEach((item) => {
          tab.push(item.bailleur.uuid)
        })
        this.dataOfBailleurs = tab;
        this.f['bailleurs'].setValue(tab)
      } else {
        this.f['bailleurs'].setValue(null);
      }
    }, error => {})
  }

  setProgrammeUuid(uuid) {
    if(uuid) {
      this.f['planning'].setValue(uuid);
    } else {
      this.f['planning'].setValue(null);
    }
  }

  setGroupeUuid(uuid) {
    if (uuid) {
      this.f['groupe'].setValue(uuid);
    } else {
      this.f['groupe'].setValue(null);
    }
  }

  setLigneUuid(uuid) {
    if (uuid) {
      this.f['ligne'].setValue(uuid);
    } else {
      this.f['ligne'].setValue(null);
    }
  }

  setAutoriteUuid(uuid) {
    if (uuid) {
      this.f['autorite'].setValue(uuid);
    } else {
      this.f['autorite'].setValue(null);
    }
  }

  onChangeMode(value) {
    if (value ===  'DSP' || value === 'PSL' || value === 'PSC' || value === 'G/G' || value === 'PSO') {
      this.showMontantAO = false
    } else {
      this.showMontantAO = true
    }
  }

  onChangeCategorieAO(value) {
    if (value === 'FONCTIONNEMENT') {
      this.isRequire = true
    } else {
      this.isRequire = false
    }
  }

  setAgentUuid(uuid, row) {
    this.agent = null;
    if (uuid) {
      row.controls.agent.setValue(uuid);
      this.onLoadAgent(uuid, row);
    } else {
      this.agent = null;
      row.controls.agent.setValue(null);
      row.controls.fonction.setValue(null);
      row.controls.contact.setValue(null);
      row.controls.email.setValue(null);
    }
  }
  onLoadAgent(uuid, row){
    if(uuid) {
      this.agentService.show(uuid).subscribe(res => {
        if(res.contrat) {
          this.agent = res;
          row.controls.fonction.setValue(this.agent && this.agent.contrat && this.agent.contrat.fonction ? this.agent.contrat.fonction.libelle : null);
          row.controls.contact.setValue(this.agent ? this.agent.contact : null);
          row.controls.email.setValue(this.agent ? this.agent.email : null);
        } else {
          row.controls.agent.setValue(null);
          Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
          );
        }
      }, error => {})
    }
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.marche };
      console.log(data)
      this.groupeProjetSelected = data.groupeP;
      this.groupeSelected = data.groupe;
      this.programmeSelected = data.planning;
      this.groupeSelected = data.groupe;
      this.autoriteSelected = data.autorite;
      this.ligneSelected = data.ligne;
      this.onChangeMode(data.mode)

      this.form.patchValue(data);

      if(data.groupeProjet) {
        this.f['liaisonGroupeProjet'].setValue('OUI');
        this.f['groupeProjet'].setValue(data.groupeProjet.uuid)
        this.groupeProjetSelected = data.groupeProjet;
      } else {
        this.f['liaisonGroupeProjet'].setValue('NON');
        this.f['groupeProjet'].setValue(null)
      }
      this.f['part'].setValue(data.part)
      this.f['planning'].setValue(data.planning ? data.planning.uuid : null)
      this.f['groupe'].setValue(data.groupe ? data.groupe.uuid : null)
      this.f['autorite'].setValue(data.autorite ? data.autorite.uuid : null)
      this.f['ligne'].setValue(data.ligne ? data.ligne.uuid : null)
      this.f['categorieAppel'].setValue(data.categorie)

      const personnes = data.personnes;
      personnes.forEach((item) => {
        this.personnes.push(
            this.formBuilder.group({
              id: [item.id],
              agentSelectedEdit: [true],
              agent: [item.uuid, [Validators.required]],
              agentSelected: [item.title, [Validators.required]],
              fonction: [item.contrat && item.contrat.fonction ? item.contrat.fonction.libelle : null],
              contact: [item.contact],
              email: [item.email]
            })
        )
      })

      const arrayOfBailleurs = [];
      const bailleurs = data.bailleurs
      bailleurs.forEach((item) => {
        arrayOfBailleurs.push(item.uuid)
      })

      this.dataOfBailleurs = arrayOfBailleurs;
      this.f['bailleurs'].setValue(arrayOfBailleurs);

      this.filesContent = this.uploadService.onLoadFiles(this.marche ? this.marche.folder : null)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  onConfirm() {
    console.log(this.form)
    this.submitted = true;
    if(this.form.invalid) {
      console.log('invalid')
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
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  onSubmit() {
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const file = this.uploadService.getDataFileUpload()
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);

      const submittion = this.marcheService.add(data).subscribe(
          res => {
            if (res.status === 'success') {
              this.loading = false;
              if (this.form.value.uuid) {
                this.emitter.emit({action: 'MARCHE_UPDATED', payload: res.data});
              } else {
                this.emitter.emit({action: 'MARCHE_ADD', payload: res.data});
              }
              this.activeModal.close('new')
            }
            this.emitter.stopLoading();
          }, error => {
            this.submitted = false;
            this.loading = false;
          }
      );
    } else {
      return;
    }
  }

  itemPersonnes(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
          this.formBuilder.group({
            id: [null],
            agentSelectedEdit: [false],
            agent: [null, [Validators.required]],
            fonction: [null],
            email: [null],
            contact: [null],
          })
      )
    }
    return arr
  }

  addPersonnes() {
    return this.personnes.push(
        this.formBuilder.group({
          id: [null],
          agentSelectedEdit: [false],
          agent: [null, [Validators.required]],
          fonction: [null],
          email: [null],
          contact: [null],
        })
    );
  }

  onDeletePersonne(i) {
    this.personnes.removeAt(i)
  }

  onClose(){
    this.form.reset()
    this.activeModal.close('ferme');
  }

  get f() {return this.form.controls;}
  get personnes() { return this.form.get('personnes') as FormArray; }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

}
