import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { Categorie } from '@core/models/tiers/categorie';
import { DemandePrix } from '@core/models/tiers/demande-prix';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { SousFamille } from '@core/models/ressource/sousFamille';
import { Direction } from '@core/models/setting/direction';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CategorieService } from '@core/services/tiers/categorie.service';
import { DemandeOptionRessourceService } from '@core/services/tiers/demande-option-ressource.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { SousFamilleService } from '@core/services/ressource/sous-famille.service';
import { DirectionService } from '@core/services/setting/direction.service';
// import { Globals } from '@theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
// import { DIRECTION } from '@theme/shared/utils/functions';
import { SousClasseService } from '@core/services/ressource/sous-classe.service';
import { ClasseService } from '@core/services/ressource/classe.service';
import { ConditionPaiement } from '@core/models/setting/condition-paiement';
import { ConditionPaiementService } from '@core/services/setting/condition-paiement.service';
// import { WizardComponent } from 'angular-archwizard';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { ServiceService } from '@core/services/setting/service.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { Departement } from '@core/models/setting/departement';
import { Service } from '@core/models/setting/service';
import { Ressource } from '@core/models/ressource/ressoure';
import { GlobalComponent } from 'src/app/global-component';
import { DateHelperService } from '@core/helpers/date-helper.service';

@Component({
  selector: 'app-demande-add',
  templateUrl: './demande-add.component.html',
  styleUrls: ['./demande-add.component.scss']
})
export class DemandeAddComponent implements OnInit {

  // @ViewChild(WizardComponent, { static: false }) public wizard: WizardComponent;
  // form: FormGroup;
  form!: UntypedFormGroup;
  ressourcesForm: FormGroup;
  title: string = '';
  step: any;
  loading: boolean = false;
  validation = GlobalComponent.validation;
  demandePrix: DemandePrix;
  directionsList : Direction[]
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  tiers: Array<Fournisseur> = []
  tiersList: Array<Fournisseur> = []
  sousFamilles: Array<SousFamille> = [];
  categories: Array<Categorie> = [];
  ressource: Ressource|any
  ressourcesList: Ressource[] = []
  value: String
  datasDirections: any[] = []
  datasTiers: any[] = []
  datasCategorie: any[] = []
  // config: AngularEditorConfig = {
  //   editable: true,
  //   spellcheck: true,
  //   height: '15rem',
  //   minHeight: '5rem',
  //   placeholder: 'Entrer le text ici...',
  //   translate: 'no',
  //   defaultFontName: 'Arial',
  //   customClasses: [
  //     {
  //       name: "quote",
  //       class: "quote",
  //     },
  //     {
  //       name: 'redText',
  //       class: 'redText'
  //     },
  //     {
  //       name: "titleText",
  //       class: "titleText",
  //       tag: "h1",
  //     },
  //   ]
  // };

  choiceRow = [
    {label: 'OUI', value: 'OUI'},
    {label: 'NON', value: 'NON'},
  ]

  typeRow = [
    {label: 'ciment', value: 'ciment'},
    {label: 'sable', value: 'sable'},
  ]

  selectedRow = [
    {label: 'Tout les tiers', value: 'TOUT'},
    {label: 'Un ou plusieurs tiers', value: 'PLUSIEURS_TIERS'},
    {label: 'Par catégories de tiers', value: 'CATEGORIES'},
  ]
  categorieRow = [
    {label: 'Grossiste', value: 'GROSSISTE'},
    {label: 'Détaillant', value: 'DETAILLANT'},
    {label: 'sous-traitant', value: 'SOUS_TRAITANT'},
    {label: 'Centrale d\'achat', value: 'CENTRALE_ACHAT'},
  ]
  tiersRow = [
    {label: 'Finder', value: 'FINDER'},
    {label: 'Ing-Bat', value: 'ING_BAT'},
    {label: 'Bernabe', value: 'BERNABE'},
  ]

  Conditions = [
    {value: 'PAIEMENT_COMMANDE', label: 'Paiement à la commande'},
    {value: 'PAIEMENT_LIVRAISON', label: 'Paiement à la livraison'},
    {value: 'PAIEMENT_FACTURE', label: 'Paiement à la réception de la facture'},
    {value: 'PAIEMENT_TERME', label: 'Paiement à terme'},
  ]

  structure = 'GROUPE';
  structures = [
    {label: 'GROUPE', value: 'GROUPE'},
    {label: 'DIRECTION', value: 'DIRECTION'},
    {label: 'DEPARTEMENT', value: 'DEPARTEMENT'},
    {label: 'SERVICE', value: 'SERVICE'},
  ]

  // direction = DIRECTION

  sousClasses: any[] = []
  classes: any[] = []
  conditionsP: ConditionPaiement[] = []

  stepInformation: boolean = false;
  stepRessource: boolean = false;
  origin: any = '';

  groupeSelected: any;
  serviceSelected: any;
  directionSelected: any;

  directions: Direction[] = [];
  departements: Departement[] = [];
  services: Service[] = [];

  fournisseur: any;
  public filesList = [];
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  selectedProjet: any
  datasConditions: any[] = []

  Modes = [
    {value: 'ESPECE', label: 'Espèce'},
    {value: 'CAISSE', label: 'Caisse'},
    {value: 'CHEQUE', label: 'Chèque'},
    {value: 'VIREMENT', label: 'Virement'},
  ]

  Devises = [
    { label: "XOF (XOF)", value: "XOF" },
    { label: "DOLLARS ($)", value: "DOLLARS" },
    { label: "EURO (€)", value: "EURO" },
  ];

  constructor(
    public activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private demandePrixService: DemandeCotationService,
    private fournisseurService: FournisseurService,
    private sousFamilleService: SousFamilleService,
    private categorieService: CategorieService,
    private ressourceService: RessourceService,
    private uploadService: FolderUploadService,
    private emitter: EmitterService,
    private demandeOptionRessourceService: DemandeOptionRessourceService,
    private sousClasseService: SousClasseService,
    private classeService: ClasseService,
    private conditionPaiementService: ConditionPaiementService,
    private serviceService: ServiceService,
    private directionService: DirectionService,
    private departementService: DepartementService
  ) {
    this.getFournisseurs();
    this.getCategories();
    this.getDirections();
    this.getSousFamille();
    this.edit = this.demandePrixService.edit;
    this.origin = this.demandePrixService.getOrigin();
    this.title = (!this.edit) ? 'Ajouter une nouvelle demande de cotation' : 'Modifier la demande de cotation ';
    this.getClasses();
    this.getSousClasses();
    // this.getSousClasses(null);
    this.getRessources(null);
    this.getConditionsP();
    this.newForm()
    this.setAssignOrigin();
    
  }

  ngOnInit() {
    this.editForm()
    this.getRessources(null);
    console.log("data ressource",this.getRessources(null))
    this.step = 1;
  }

  getFournisseurs() {
    // this.fournisseurService.index(null,null,null,null).subscribe((res) => {
    //   this.tiersList = res
    //   this.tiers = res
    //   return this.tiersList
    // });
    this.fournisseurService.index().subscribe((res) => {
      this.tiersList = res;
      this.tiers = res;
    });
  }


  goToNextStep() {
    if (this.step === 3) {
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


  getCategories() {
    this.categorieService.index().subscribe((res) => {
      res.forEach(elt => {
        if(elt.tiers.length > 0) this.categories.push(elt)
      });
      return this.categories
    });
  }

  getDirections() {
    this.directionService.index(null).subscribe((res) => {
      this.directionsList = res
      return this.directionsList
    });
  }

  getSousFamille() {
    this.sousFamilleService.index().subscribe((res) => {
      this.sousFamilles = res
      return this.sousFamilles
    });
  }

  setAssignOrigin() {
    if(this.origin === 'SHOW'){
      this.f['assigne'].setValue('PLUSIEURS_TIERS');
      this.fournisseur = this.fournisseurService.getFournisseur()
      if(this.fournisseur) this.f['tiers'].setValue(this.fournisseur.uuid);
    }
  }

  onStepInformation(data) {
    this.stepInformation = false
    if (this.form.value.libelle) {
      this.stepInformation = true
      // this.wizard.goToNextStep()
    }
    return this.stepInformation
  }

  onStepRessources(data) {
    this.stepRessource = false
    if (this.form.value.libelle) {
      this.stepRessource = true
      // this.wizard.goToNextStep()
    }
    return this.stepRessource
  }

  getConditionsP() {
    this.conditionPaiementService.index().subscribe(res => {
      this.conditionsP = res;
    }, error => { });
  }
  getClasses() {
    this.classeService.getElement(null).subscribe((res) => {
      this.classes = res;
      return this.classes
    });
  }

  getSousClasses(classUuid = '') {
    this.sousClasseService.index(classUuid).subscribe((res) => {
      this.sousClasses = res;
      return this.sousClasses
    });
  }
  getRessources(uuid) {
    this.ressourceService.index(uuid, null).subscribe((res: any) => {
      this.ressourcesList = res;
     })
  }

  addConditionPaiement(term: any) {
    let c = { uuid: term, libelle: term, tag: true };
    return c;
  }

  // addRessource(term: any) {
  //   // let r = { uuid: term, libelle: term, title: term, tag: true };
  //   // // this.onRessourceChange(r);
  //   // return r;

  //   // Correction : l'objet attendu par ng-select pour addTag doit avoir la propriété 'detail' (utilisée comme bindLabel)
  //   let r = { uuid: term, libelle: term, title: term, detail: term, tag: true };
  //   return r;
  // }

  addRessource(term: any) {
    const r = { uuid: term, libelle: term, title: term, detail: term, tag: true };
  
    // 🔧 Ajout à la liste des ressources
    this.ressourcesList = [...this.ressource, r];
  
    return r;
  }

  onSelectCondition($event) {
    //console.log('Condition', $event)
  }

  onSelectCategory($event) {
    let tiersCategory = [];
    $event.forEach(elt => {
      let category = this.categories.find(c => c.uuid === elt);
      tiersCategory.push(...category.tiers)
    });
    this.tiers = tiersCategory;
  }

  onSubmit(type = 'ATTENTE') {
    this.submit = true;
    if (this.form.valid) {
      // this.f.etat.setValue(type);
      // const form = this.form.getRawValue();
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      // const data = this.uploadService.onSaveFormData(form, files, null);
      const data = this.uploadService.onSaveFormData(form, files);
      this.demandePrixService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            let message = (type == 'BROUILLON')?'La demande de quotation a bien été enregistrée comme brouillon':'La demande de quotation a bien été enregistrée';
            this.loading = false;
            this.activeModal.close('new');
            this.activeModal.dismiss();
            // Swal.fire({
            //   icon: 'success',
            //   title: 'Succès',
            //   text: message
            // });
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'QUOTATION_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => {});
    } else {
      return;
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      structure: ['GROUPE', [Validators.required]],
      groupe: [null, [Validators.required]],
      service: [null],
      direction: [null],
      departement: [null],
      libelle: [null, [Validators.required]],
      dateEmission: [null],
      dateLivraison: [null],
      dateEcheance: [null, [Validators.required]],
      assigne: ['TOUT', [Validators.required]],
      condition: [null, [Validators.required]],
      ressources: this.formBuild.array([]),
      tiers: [null],
      categories: [null],
      liaisonProjet: [null],
      projet: [null],
      description: [null],
      devise: ['XOF'],
      //modePaiement: [null],
      notePublique: [null],
      noteInterne: [null],
      etat: ['ATTENTE'],
      //
      // quantite: [null, [Validators.required]],
      // ressourceName: [null],
      //
      delaiLivraison: [null, [Validators.required]]
    })
    this.ressourcesForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      classe: [null],
      element: [null],
      sousClasse: [null],
      //famille: [null, [Validators.required]],
      ressource: [null, [Validators.required]],
      quantite: [null, [Validators.required]],
      ressourceName: [null],
    })
  }

  editForm() {
    if (this.edit) {
      const data = {...this.demandePrixService.getDemandePrix()};
      // if(data.dateEmission !== null && data.dateEmission !== 'Invalid date') data.dateEmission = DateHelperService.getFormatFrenchDateTimeInverse(data.dateEmission);
      // if(data.dateEcheance !== null && data.dateEcheance !== 'Invalid date') data.dateEcheance = DateHelperService.getFormatFrenchDateTimeInverse(data.dateEcheance);
      data.dateEmission = DateHelperService.fromJsonDate(data.dateEmission);
      data.dateEcheance = DateHelperService.fromJsonDate(data.dateEcheance);
      this.form.patchValue(data);
      if(data.condition && data.condition !== null){
        this.f['condition'].setValue(data.condition.uuid)
        this.datasConditions = data.condition.uuid;
      }
      this.f['devise'].setValue(data.devise)
      //this.f.modePaiement.setValue(data.modePaiement)
      const tab1 = [];
      this.serviceSelected = data.service;
      this.directionSelected = data.direction;
      //this.groupeSelected = data.groupe;

      if(data.groupe){
        this.groupeSelected = {
          title: data.groupe ? data.groupe.libelle : null,
          detail: data.groupe ? data.groupe.libelle : null,
        }
        this.f['groupe'].setValue(data.groupe.uuid)
      }

      switch (data.structure) {
        case 'DIRECTION':
          this.onLoadDirection(data.directions[0] && data.directions[0].groupe ? data.directions[0].groupe.uuid : null);
          this.f['direction'].setValue(data.directions[0] ? data.directions[0].uuid : null)
          //this.directionSelected = data.direction;
          break;
        case 'DEPARTEMENT':
          this.onLoadDepartement(data.directions[0] ? data.directions[0].uuid : null);
          this.onLoadDirection(data.directions[0] && data.directions[0].groupe ? data.directions[0].groupe.uuid : null);
          this.f['departement'].setValue(data.departements[0] ? data.departements[0].uuid : null)
          this.f['direction'].setValue(data.directions[0] ? data.directions[0].uuid : null)
          break;
        case 'SERVICE':
          this.onLoadService(data.departements[0] && data.departements[0].uuid ? data.departements[0].uuid : null);
          this.onLoadDepartement(data.directions[0] ? data.directions[0].uuid : null);
          this.onLoadDirection(data.directions[0] && data.directions[0].groupe ? data.directions[0].groupe.uuid : null);
          this.f['service'].setValue(data.services[0] ? data.services[0].uuid : null)
          this.f['departement'].setValue(data.departements[0] ? data.departements[0].uuid : null)
          this.f['direction'].setValue(data.directions[0] ? data.directions[0].uuid : null)
          break;

        default:
          break;
      }

      if(data.projets.length > 0){
        this.f['liaisonProjet'].setValue('OUI');
        this.selectedProjet = {
          title: data.projets[0] ? data.projets[0].libelle : null,
          detail: data.projets[0] ? data.projets[0].libelle : null,
        }
        this.f['projet'].setValue(data.projets[0].uuid)
      } else {
        this.f['liaisonProjet'].setValue('NON');
      }

      if(this.f['assigne'].value === 'PLUSIEURS_TIERS' || this.f['assigne'].value === 'CATEGORIES'){
        const tab2 = [];
        const tiers = data.tiers
        tiers.forEach((item) => {
          tab2.push(
            item.uuid
          )
        })
        this.datasTiers = tab2;
        this.f['tiers'].setValue(tab2);
      }

      // if(this.f.assigne.value === 'CATEGORIES'){
      //   const tab3 = [];
      //   const categories = data.categorieTiers
      //   categories.forEach((item) => {
      //     tab3.push(
      //       item.uuid
      //     )
      //   })
      //   this.datasCategorie = tab3;
      //   this.f.categories.setValue(tab3);
      // }

      const options = data.options;

      options.forEach((item) => {
        this.ressources.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            element: [item.ressource.element],
            sousClasse: [item.ressource.sousClasse],
            ressourceName: [item.ressource.libelle, [Validators.required]],
            ressource: [item.ressource.uuid, [Validators.required]],
            quantite: [item.quantite, [Validators.required]],
          })
        )
      })


      if(data.folder){
        this.filesContent = this.uploadService.onLoadFiles(data.folder);
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;
      }
    }
  }

  onClose() {
    Swal.fire({
      title: '',
      text: "Etes vous sûr de vouloir fermer le formulaire?",
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="feather icon-x-circle"></i> Fermer',
      confirmButtonColor: '#d9534f ',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      }
      else {
        this.form.reset()
      this.ressourcesForm.reset()
      this.activeModal.close('ferme');
      }
    });
  }

  onSousClasseChange(uuid) {
    if(uuid) {
      // this.r.famille.setValue(uuid)
      this.getRessources(uuid);
    }else {
      // this.r.famille.setValue(null)
    }
  }

  onClasseChange(value) {
    this.getSousClasses(value);
  }

  onRessourceChange(value){
    if(value && value.uuid !== value.libelle) {
      this.r['ressource'].setValue(value.uuid)
      this.ressourceService.show(value.uuid).subscribe((res: any) => {
        this.ressource = res.data;
        this.r['ressourceName'].setValue(this.ressource.libelle);
        this.r['quantite'].setValue(1)
      }, error => {});
    }
    else if(value && value.uuid === value.libelle) {
      this.ressource = value;
      this.r['ressource'].setValue(value.uuid);
      this.r['ressourceName'].setValue(value.libelle);
      this.r['quantite'].setValue(1);
    } else {
      this.r['ressource'].setValue(null);
      this.r['ressourceName'].setValue(null);
    }

  }

  onChange(){
    // if(this.f.assigne.value === 'TOUT'){
    //   this.f.tiers.reset()
    //   this.f.categories.reset()
    // }else if(this.f.assigne.value === 'PLUSIEURS_TIERS') {
    //   this.f.categories.reset()
    //   this.tiers = this.tiersList
    // }else{
    //   this.f.tiers.reset()
    // }
  }

  add() {
    const verif = this.ressources.value.filter(item => item.ressource === this.ressourcesForm.value.ressource)
    if(verif.length == 0) {
    this.ressources.push(
      this.formBuild.group({
        id: [null],
        uuid: [null],
        element: [this.ressourcesForm.value.element],
        sousClasse: [this.ressourcesForm.value.sousClasse],
        ressource: [this.ressourcesForm.value.ressource, [Validators.required]],
        quantite: [this.ressourcesForm.value.quantite, [Validators.required]],
        ressourceName: [this.ressourcesForm.value.ressourceName, [Validators.required]],
      })
      )
      this.ressourcesForm.reset();
      this.r['quantite'].setValue(1)
    } else {
      Swal.fire(
        'Attention !',
        'Cette ressource a été déjà ajoutée à la liste des ressources !',
        'warning'
      );
    }
  }

  onDeleteRessource(item, index){
    if(item.uuid) {
      this.demandeOptionRessourceService.delete(item.uuid).subscribe((res: any) => {
        this.value = item.uuid
        if (res.status === 'success') {
          this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === this.value  ))
        }
      })
    } else {
      this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === this.value ))
    }
  }

  onChangeStructure() {
    this.groupeSelected = null
    this.f['groupe'].setValue(null)
    this.f['service'].setValue(null)
    this.f['direction'].setValue(null)
    this.f['departement'].setValue(null)
    this.services = []
    this.directions = []
    this.departements = []
  }

  setGroupeUuid(uuid) {
    if (uuid) {
      this.f['groupe'].setValue(uuid);
      if (this.f['structure'].value !== 'GROUPE') {
        this.onLoadDirection(this.f['groupe'].value);
      }
    } else {
      this.f['groupe'].setValue(null);
      this.f['direction'].setValue(null);
      this.f['departement'].setValue(null);
      this.f['service'].setValue(null);
      this.services = []
      this.directions = []
      this.departements = []
    }
  }

  onLoadDirection(uuid) {
    this.directionService.index(uuid).subscribe((res: any) => {
      if (res) { this.directions = res;  }
    });
  }

  selectDirection(value) {
    this.f['direction'].setValue(null);
    this.f['departement'].setValue(null);
    this.f['service'].setValue(null);
    if(!this.edit) {
      const selectedDirection = this.directions.find(item => item.uuid === value);
      if (selectedDirection) {
        this.f['direction'].setValue(selectedDirection.uuid);
      }
      // this.directions.find(item => {
      //   if (item.uuid === value) {
      //     this.f['direction'].setValue(item.uuid);
      //     return item;
      //   }
      // });
    }
    if (this.f['structure'].value !== 'GROUPE' && this.f['structure'].value !== 'DIRECTION') {
      this.onLoadDepartement(value);
    }
    this.f['direction'].setValue(value);
  }

  onLoadDepartement(uuid) {
    this.departements = []
    this.departementService.index(null, uuid).subscribe((res: any) => {
      if (res) { this.departements = res;  }
    });
  }

  onSelectDepartement(value) {
    this.f['departement'].setValue(null);
    this.f['service'].setValue(null);
    if (!this.edit) {
      const selectedDepartement = this.departements.find(item => item.uuid === value);
      if (selectedDepartement) {
        this.f['departement'].setValue(selectedDepartement.uuid);
      }
      // this.departements.find(item => {
      //   if (item.uuid === value) {
      //     this.f['departement'].setValue(item.uuid);
      //     return item;
      //   }
      // });
    }
    if (
      this.f['structure'].value !== 'GROUPE' &&
      this.f['structure'].value !== 'DIRECTION' &&
      this.f['structure'].value !== 'DEPARTEMENT'
    ) {
      if (this.serviceService && typeof this.serviceService.index === 'function') {
        this.serviceService.index(null, null, value).subscribe((res: any) => {
          if (res) { this.services = res; }
        });
      }
    }
    this.f['departement'].setValue(value);
  }

  onLoadService(uuid) {
    this.serviceService.index(null, null, uuid).subscribe((res: any) => {
      if (res) { this.services = res;  }
    });
  }

  onSelectDirection(value) {
    this.f['service'].setValue(null);
    if (!this.edit) {
      const selectedService = this.services.find(item => item.uuid === value);
      if (selectedService) {
        this.f['service'].setValue(selectedService.uuid);
      }
      // this.services.find(item => {
      //   if (item.uuid === value) {
      //     this.f['service'].setValue(item.uuid);
      //     return item;
      //   }
      // });
    }
    this.f['service'].setValue(value);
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

  get ressources() { return this.form.get('ressources') as FormArray;}

  get r() {
    return this.ressourcesForm.controls;
  }

}
function uuid(uuid: any, arg1: undefined[]) {
  throw new Error('Function not implemented.');
}


