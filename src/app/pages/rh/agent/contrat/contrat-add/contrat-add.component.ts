import Swal from 'sweetalert2';
import { Component } from '@angular/core';
import { Input, OnInit } from '@angular/core';
import { Agent } from '@core/models/rh/agent';
import { Contrat } from '@core/models/rh/contrat';
import { DIRECTION } from '@core/helpers/functions';
import { Service } from '@core/models/setting/service';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { Direction } from '@core/models/setting/direction';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AgentService } from '@core/services/rh/agent.service';
import { Departement } from '@core/models/setting/departement';
import { ContratService } from '@core/services/rh/contrat.service';
import { FormBuilder, FormGroup,Validators } from '@angular/forms';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { ServiceService } from '@core/services/setting/service.service';
import { DirectionService } from '@core/services/setting/direction.service';
import { DepartementService } from '@core/services/setting/departement.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { Fonction } from '@core/models/rh/fonction';
import { FonctionService } from '@core/services/rh/fonction.service';
import { Prime } from '@core/models/rh/prime';
import { PrimeService } from '@core/services/rh/prime.service';
import { Grade } from '@core/models/rh/grade';
import { GradeService } from '@core/services/rh/grade.service';
@Component({
  selector: 'app-contrat-add',
  templateUrl: './contrat-add.component.html',
  styleUrl: './contrat-add.component.scss'
})
export class ContratAddComponent   implements OnInit {
  step: any;
  @Input() modalRefData: any;
  @Input()edit:  boolean = false;
  
  loading:  boolean = false;
  submitted: boolean = false;
  stepInformation: boolean = false ;

  prefix:string='+225';
  mask:string=' 00 00 00 00 00';
  title:  string = 'Ajouter un contrat';

  toast = GlobalComponent.Toast;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  
  form: FormGroup;
  direction = DIRECTION

  files: any[] = [];
  inFiles: any[] = [];
  superieurs: Agent[] = [];
  agents: Agent[] = [];
  services: Service[] = [];
  directions: Direction[] = [];
  fonctions: Fonction[] = [];
  primes: Prime[] = [];
  grades: Grade[] = [];
  departements: Departement[] = [];

  agent: Agent;
  contrat: Contrat;
  filesContent: any;
  agentSelected: any;
  gradeSelected: any;
  primeSelected: any;
  groupeSelected: any;
  serviceSelected: any;
  fonctionSelected: any;
  directionSelected: any;
  categorieSelected: any;
  public maskPhone: Array<string | RegExp>;
  
  typeContract = [
    {label: "CDD", value: "CDD"},
    {label: "CDI", value: "CDI"},
    {label: "STAGE ECOLE", value: "STAGE ECOLE"},
    {label: "STAGE PROFESSIONNEL", value: "STAGE PROFESSIONNEL"},
    {label: "PRE-EMPLOI", value: "PRE-EMPLOI"},
    {label: "CONSULTANT", value: "CONSULTANT"},
    {label: "PERSONNEL D'APPUI", value: "PERSONNEL D'APPUI"},
  ];
  structure = 'GROUPE';
  structures = [
    {label: 'Groupe', value: 'GROUPE'},
    {label: 'Direction', value: 'DIRECTION'},
    {label: 'Département', value: 'DEPARTEMENT'},
    {label: 'Service', value: 'SERVICE'},
  ]
  modePaiement = [
    {label: 'Heure', value: 'HEURE'},
    {label: 'Semaine', value: 'SEMAINE'},
    {label: 'Mois', value: 'MOIS'},
    {label: 'Année', value: 'ANNEE'},
  ]
  typePaiement = [
    {label: 'Salaire', value: 'SALAIRE'},
    {label: 'Contrat', value: 'CONTRAT'},
    {label: 'Commission', value: 'COMMISSION'},
  ]
  statusTemps = [
    {label: 'Non', value: 'NON'},
    {label: 'Oui', value: 'OUI'},
  ]
  
  piecesJustificatives = [
    {label: 'Carte d\'identité (CNI)'},
    {label: 'Extrait de naissance'},
    {label: 'Diplôme légalisé'},
    {label: 'Contrat signé'},
  ];
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    public activeModal: NgbActiveModal,
    private agentService: AgentService,
    private dateHelper: DateHelperService,
    private localeService: BsLocaleService,
    private contratService: ContratService,
    private serviceService: ServiceService,
    private uploadService: FolderUploadService,
    private directionService: DirectionService,
    private fonctionService: FonctionService,
    private primeService: PrimeService,
    private gradeService: GradeService,
    private departementService: DepartementService
  ) {
    this.localeService.use('fr');
     this.agentService.index().subscribe(res => { 
        if (res) { 
          this.agents = res;
        }
      });
  }
  ngOnInit() {
    this.newForm();
      this.step = 1;
      this.edit = this.modalRefData?.edit;
      this.contrat = this.modalRefData?.contrat;
      if (this.edit && this.contrat && this.contrat.uuid) {
        this.title = `Modifier le contrat : ${this.contrat.code}`;
        this.editForm(); 
      } else {
        this.title = "Ajouter un contrat";
      }
  }
  loadData() {
    this.onLoadGrade()
    this.onLoadFonction()
    this.onLoadPrime()
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      agent: [null, [Validators.required]],
      type: ['CDD', [Validators.required]],
      dateD: [null, [Validators.required]],
      groupe: [null, [Validators.required]],
      dateSign: [null, [Validators.required]],
      dateF: [null],
      fonction: [null, [Validators.required]],
      grade: [null, [Validators.required]],
      // categorie: [null, [Validators.required]],
      structure: ['GROUPE', [Validators.required]],
      service: [null],
      direction: [null],
      departement: [null],
      superieur: [null],
      prime: [null, [Validators.required]],

      modePaiement: ['MOIS', [Validators.required]],
      typePaiement: ['SALAIRE', [Validators.required]],
      montant:  [0, [Validators.required, Validators.min(0)]],
      statusTemps:  ['NON'],
      montantS:  [0],
      
      heureD:  ['08:00', [Validators.required]],
      heureF:  ['17:00', [Validators.required]],
      debutP:  ['12:00', [Validators.required]],
      finP:  ['13:00', [Validators.required]],

    });

    this.form.get('structure').valueChanges.subscribe(res => {
      if(res === 'GROUPE') {
        this.form.get('groupe').setValidators(Validators.required);
        this.form.get('direction').clearValidators();
        this.form.get('departement').clearValidators();
        this.form.get('service').clearValidators();
      }else if(res === 'DIRECTION') {
        this.form.get('groupe').setValidators(Validators.required);
        this.form.get('direction').setValidators(Validators.required);
        this.form.get('departement').clearValidators();
        this.form.get('service').clearValidators();
      }else if(res === 'DEPARTEMENT') {
        this.form.get('groupe').setValidators(Validators.required);
        this.form.get('direction').setValidators(Validators.required);
        this.form.get('departement').setValidators(Validators.required);;
        this.form.get('service').clearValidators();
      }else if(res === 'SERVICE') {
        this.form.get('groupe').setValidators(Validators.required);
        this.form.get('direction').setValidators(Validators.required);
        this.form.get('departement').setValidators(Validators.required);;
        this.form.get('service').setValidators(Validators.required);;
      }
      this.form.get('groupe').updateValueAndValidity();
      this.form.get('direction').updateValueAndValidity();
      this.form.get('departement').updateValueAndValidity();
      this.form.get('service').updateValueAndValidity();
    });


  }

  editForm() {
    if (this.edit) {
      const data = { ...this.contrat };

      data.dateD = DateHelperService.fromJsonDate(data.dateD);
      data.dateF = DateHelperService.fromJsonDate(data.dateF);
      data.dateSign = DateHelperService.fromJsonDate(data.dateSign);
      data.heureD = DateHelperService.getFormatFrenchTime(data.heureD);
      data.heureF = DateHelperService.getFormatFrenchTime(data.heureF);
      data.debutP = DateHelperService.getFormatFrenchTime(data.debutP);
      data.finP = DateHelperService.fromJsonDate(data.finP);

      console.log('getFormatFrenchDate',data)
      this.agentSelected = data.agent;
      this.fonctionSelected = data.fonction;
      this.gradeSelected = data.grade;
      this.primeSelected = data.prime;
      this.serviceSelected = data.service;
      this.directionSelected = data.direction;
      // this.categorieSelected = data.categorieRh
      this.groupeSelected = data.groupe;
      this.form.patchValue(data);
      this.agent = data.agent;
      if(data.structure === "SERVICE") {
        this.onLoadService(data.service && data.service.departement ? data.service.departement.uuid : null);
        this.onLoadDepartement(data.service && data.service.departement && data.service.departement.direction ?  data.service.departement.direction.uuid : null);
        this.onLoadDirection(data.service && data.service.departement && data.service.departement.direction && data.service.departement.direction.groupe ? data.service.departement.direction.groupe.uuid : null);
        this.f['service'].setValue(data.service ? data.service.uuid : null)
        this.f['departement'].setValue(data.service && data.service.departement ? data.service.departement.uuid : null)
        this.f['direction'].setValue(data.service && data.service.departement && data.service.departement.direction ?  data.service.departement.direction.uuid : null)
        this.f['groupe'].setValue(data.service && data.service.departement && data.service.departement.direction && data.service.departement.direction.groupe ? data.service.departement.direction.groupe.uuid : null)
        this.groupeSelected = data.service && data.service.departement && data.service.departement.direction && data.service.departement.direction.groupe ?  data.service.departement.direction.groupe : null
      } else if (data.structure === "DEPARTEMENT") {
        this.onLoadDepartement(data.departement && data.departement.direction ? data.departement.direction.uuid : null);
        this.onLoadDirection(data.departement && data.departement.direction && data.departement.direction.groupe ? data.departement.direction.groupe.uuid : null);
        this.f['departement'].setValue(data.departement ? data.departement.uuid : null)
        this.f['direction'].setValue(data.departement && data.departement.direction ? data.departement.direction.uuid : null)
        this.f['groupe'].setValue(data.departement && data.departement.direction && data.departement.direction.groupe ? data.departement.direction.groupe.uuid : null)
        this.groupeSelected = data.departement && data.departement.direction && data.departement.direction.groupe  ? data.departement.direction.groupe : null
      } else if(data.structure === "DIRECTION") {
        this.onLoadDirection(data.direction && data.direction.groupe ? data.direction.groupe.uuid : null);
        this.f['direction'].setValue(data.direction ? data.direction.uuid : null)
        this.f['groupe'].setValue(data.direction && data.direction.groupe ? data.direction.groupe.uuid : null)
        this.groupeSelected = data.direction && data.direction.groupe ? data.direction.groupe : null
      } else if (data.structure === "GROUPE") {
        this.f['groupe'].setValue(data.groupe ? data.groupe.uuid : null)
        this.groupeSelected = data.groupe ? data.groupe : null
      }
      this.f['agent'].setValue(data.agent ? data.agent.uuid : null)
      this.f['grade'].setValue(data.grade ? data.grade.uuid : null)
      this.f['prime'].setValue(data.prime ? data.prime.uuid : null)
      // this.f['categorie'].setValue(data.categorieRh ? data.categorieRh.uuid : null)
      this.f['fonction'].setValue(data.fonction ? data.fonction.uuid : null)
      this.f['modePaiement'].setValue(data.salaire? data.salaire.mode : null)
      this.f['typePaiement'].setValue(data.salaire ? data.salaire.type : null)
      this.f['montant'].setValue(data.salaire ? data.salaire.remuneration : null)
      this.f['montantS'].setValue(data.salaire ? data.salaire.montantS : null)
      this.f['statusTemps'].setValue(data.salaire ? data.salaire.suplementaire : null)

      this.filesContent = this.uploadService.onLoadFiles(this.contrat.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }

  setAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadAgent(uuid);
    } else {
      this.agent = null;
      this.f['agent'].setValue(null);
    }
  }
  onLoadAgent (uuid) {
    if(!this.agent){
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) { this.agent = res;  }
      });
    }
  } 
  setFontionUuid(uuid) {
    if (uuid) {
      this.f['fonction'].setValue(uuid);
    } else {
      this.f['fonction'].setValue(null);
    }
  }
  setCategorieUuid(uuid) {
    if (uuid) {
      this.f['categorie'].setValue(uuid);
    } else {
      this.f['categorie'].setValue(null);
    }
  }

  setGradeUuid(uuid) {
    if (uuid) {
      this.f['grade'].setValue(uuid);
    } else {
      this.f['grade'].setValue(null);
    }
  }
  onChangeStatusTempsSup() {
    this.f['montantS'].setValue(0);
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
  onChangeMontant(){
    console.log(this.f['montant'].value)
    if(this.f['montant'].value < 0){
      this.f['montant'].setValue(0)
      Swal.fire(
        'OUPSS !',
        'La rémunération brute ne peut être inférieure à 0 !',
        'warning'
      );
    }
  }
  selectDirection(value: any) {
    this.f['direction'].setValue(null);
    this.f['departement'].setValue(null);
    this.f['service'].setValue(null);
    if (!this.edit) {
      let selected = null;
      for (let i = 0; i < this.directions.length; i++) {
        if (this.directions[i].uuid === value) {
          selected = this.directions[i];
          break;
        }
      }
      if (selected) {
        this.f['direction'].setValue(selected.uuid);
      } else {
        this.f['direction'].setValue(null);
      }
    } else {
      this.f['direction'].setValue(value);
    }

    let structure = this.f['structure'].value;
    if (structure !== 'GROUPE' && structure !== 'DIRECTION') {
      this.onLoadDepartement(value);
    }
  }

  onLoadDepartement(uuid) {
    this.departements = []
    this.departementService.index(null, uuid).subscribe((res: any) => {
      if (res) { this.departements = res;  }
    });
  }
  selectDepartement(value) {
  this.f['departement'].setValue(null);
  this.f['service'].setValue(null);

  if (!this.edit) {
    let selected = null;
    for (let i = 0; i < this.departements.length; i++) {
      if (this.departements[i].uuid === value) {
        selected = this.departements[i];
        break;
      }
    }
    if (selected) {
      this.f['departement'].setValue(selected.uuid);
    } else {
      this.f['departement'].setValue(null);
    }
  } else {
    this.f['departement'].setValue(value);
  }

  let structure = this.f['structure'].value;
  if (structure !== 'GROUPE' && structure !== 'DIRECTION' && structure !== 'DEPARTEMENT') {
    this.onLoadService(value);
  }
}

  onLoadService(uuid) {
    this.serviceService.index(null, null, uuid).subscribe((res: any) => {
      if (res) { this.services = res;  }
    });
  }
  selectService(value) {
    if (!this.edit) {
      const selected = this.services.find(item => item.uuid === value);
      this.f['service'].setValue(selected ? selected.uuid : null);
    } else {
      this.f['service'].setValue(value);
    }
  }
  onLoadAgents(uuidD, uuidS) {
    if(this.agents){
      this.agentService.index(uuidD, uuidS).subscribe((res: any) => {
        if (res) { this.superieurs = res;  }
      });
    }
  }
  onLoadDirection(uuid) {
    this.directionService.index(uuid).subscribe((res: any) => {
      if (res) { this.directions = res;  }
    });
  }

  onLoadFonction() {
    this.fonctionService.index().subscribe((res: any) => {
      if (res) { this.fonctions = res;  }
    });
  }
  onLoadGrade() {
     this.gradeService.index().subscribe((res: any) => {
      if (res) { this.grades = res;  }
    });
  }

  onLoadPrime() {
    this.primeService.index().subscribe((res: any) => {
      if (res) { this.primes = res;  }
    });
  }

  
  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  goToNextStep() {
    if (this.step === 2) {
      // this.stepSalaire();
      this.step++;
    } else {
      this.step++;
    }
  }

  stepSalaire() {
    const { modePaiement, typePaiement, montant, 
      heureD, heureF, debutP, finP, statusTemps 
    } = this.form.value;

    if (
      modePaiement &&
      typePaiement &&
      montant &&
      heureD &&
      heureF &&
      debutP &&
      finP &&
      statusTemps
    ) {
      this.step++;
    } else {
      console.warn("Veuillez remplir tous les champs de l'étape Salaire.");
    }
  }
  onConfirm() {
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
    this.submitted = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.contratService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFileUpload(null);
            this.uploadService.setDataForFolderUpload(null);
            this.modal.close('new');
            console.log('ici dabbord')
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'CONTRAT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'CONTRAT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
    console.log(this.form.value);
  }
    
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }

  onChangeDate() {
    if (this.f['dateD'].value && this.f['dateF'].value) {
      const compare = DateHelperService.compareNgbDateStruct(this.f['dateD'].value, this.f['dateF'].value);
      if (!compare && this.f['dateD'].value && this.f['dateF'].value) {
        Swal.fire(
          'Attention !',
          'La date de début ne peut être supérieur à la date de fin !',
          'warning'
        );
        this.form.get('dateF').reset();
      }
    }
  }
  onChangeTime() {
    if (this.f['heureD'].value && this.f['heureF'].value) {
      const compare = DateHelperService.compareTime(this.f['heureD'].value, this.f['heureF'].value);
      
      if (!compare && this.f['heureD'].value && this.f['heureF'].value) {
        Swal.fire(
          'Attention !',
          'L\'heure  de début ne peut être supérieur à l\'heure de fin !',
          'warning'
        );
        this.form.get('heureF').reset();
      }
    }
  }
  onChangeTimePause() {
    if (this.f['debutP'].value && this.f['finP'].value) {
      const compare = DateHelperService.compareTime(this.f['debutP'].value, this.f['finP'].value);
      if (!compare && this.f['debutP'].value && this.f['finP'].value) {
        Swal.fire(
          'Attention !',
          'L\'heure  de début de la pause ne peut être supérieur à l\'heure de fin de la pause!',
          'warning'
        );
        this.form.get('finP').reset();
      }
    }
  }
  reset(){
    this.form.reset();
    this.step = 1;
    this.edit = false;
    this.agent = null;
    this.agentSelected = null;
    this.gradeSelected = null;
    this.primeSelected = null;
    this.groupeSelected = null;
    this.fonctionSelected = null;
    this.serviceSelected = null;
    this.directionSelected = null;
    this.categorieSelected = null;
  }
  get f() {
    return this.form.controls;
  }
}

