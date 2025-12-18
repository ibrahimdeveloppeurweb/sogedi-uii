
import { Component, Input, OnDestroy, OnInit, ViewChild, ElementRef, NgZone } from '@angular/core';
import { FormArray, FormGroup, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ValidatorsEnums } from '@core/enums/validators.enum';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { MissionService } from '@core/services/rh/mission.service';
import { environment } from '@env/environment';
import { Subscription } from 'rxjs';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { Location } from '@angular/common';
import { AgentService } from '@core/services/rh/agent.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { Agent } from '@core/models/rh/agent';
import { NgWizardConfig, NgWizardService, StepChangedArgs, STEP_STATE, THEME } from 'ng-wizard';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { CategorieService } from '@core/services/ressource/categorie.service';
import moment from 'moment';


@Component({
  selector: 'app-mission-add',
  templateUrl: './mission-add.component.html',
  styleUrl: './mission-add.component.scss'
})
export class MissionAddComponent implements OnInit {
  breadCrumbItems!: Array<{}>;
  step: any = 1;
  @Input() mission!: any;
  @Input() edit: boolean = false;
  form!: UntypedFormGroup;
  participantForm!: UntypedFormGroup;
  itineraireForm!: UntypedFormGroup;
  calandrierForm!: UntypedFormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  title: string = "Ajouter une mission";

  files: any[] = [];
  filesContent: any;
  inFiles: any[] = [];
  id: any;
  isEditMode: boolean = false;
  isRoot: boolean = false;

  // Data arrays
  typeRow = [
    { label: "EXECUTION", value: "EXECUTION" },
  ];

  demandeurRow = [
    { label: "MOI-MÊME", value: "LUI-MEME" },
    { label: "AUTRE", value: "AUTRE" },
  ];

  vehiculeRow = [
    { label: "Véhicule de service", value: "SERVICE" },
    { label: "Véhicule du parc", value: "PARC" },
    { label: "Véhicule de location", value: "LOCATION" },
    { label: "Avion", value: "AVION" },
    { label: "Transport en commun", value: "TP_COMMUN" },
    { label: "Véhicule personnel", value: "PERSONNEL" },
  ];

  typeParticipantRow = [
    { label: "INTERNE", value: "INTERNE" },
    { label: "EXTERNE", value: "EXTERNE" },
  ];

  majorationRow = [
    { label: "0%", value: 0 },
    { label: "10%", value: 10 },
    { label: "20%", value: 20 },
    { label: "30%", value: 30 },
  ];

  // Selected items
  programmeSelected: any = null;
  agentSelected: any = null;
  participantSelected: any = null;

  // Google Maps variables
  private map: any;
  private directionsService: any;
  private directionsRenderer: any;
  private geoCoder: any;

  // Coordinates
  latitude: number = 5.316667;
  longitude: number = -4.033333;
  latitude2: number = 0;
  longitude2: number = 0;
  zoom: number = 7;

  // Addresses
  adressDepart: string = '';
  adressArrive: string = '';
  distance: number = 0;

  // Options arrays
  listOptionsV: any[] = [];
  mapData: any[] = [];
  travelMode: any = 'DRIVING';


  // Propriétés pour les itinéraires (pour l'intégration avec le composant)
  itinerariesData: any[] = [];
  calendrierItinerariesData: any[] = [];
  existingItineraries: any[] = [];
  existingCalendrierItineraries: any[] = [];

  token: any;
  indexP: number = 0;
  agent: Agent;
  agentConnect: Agent;

  wizardConfig: NgWizardConfig = {
    selected: 0,
    theme: THEME.dots,
    toolbarSettings: {
      toolbarExtraButtons: [],
      showNextButton: true,
      showPreviousButton: true,
      // toolbarPosition: 'bottom', toolbarButtonPosition.,
    },
    lang: {
      next: 'Suivant',
      previous: 'Précédent'
    },
    anchorSettings: {
      anchorClickable: true,
      enableAllAnchors: true,
      markDoneStep: true,
      markAllPreviousStepsAsDone: true
    }
  };


  index: number = 0;
  indexC: number = 0;
  agents: Agent[];

  constructor(
    private tokenService: TokenStorageService,
    private missionService: MissionService,
    private emitter: EmitterService,
    private formBuilder: UntypedFormBuilder,
    private uploadService: FolderUploadService,
    private dateHelperService: DateHelperService,
    private location: Location,
    private router: Router,
    private route: ActivatedRoute,
    private ngZone: NgZone,
    private agentService: AgentService,
    private ngWizardService: NgWizardService,
    private vehiculeService: VehiculeService,
    private categorieService: CategorieService,
  ) {       
    this.token = this.tokenService.getDataToken();

    this.initForms(); 
    const missionId = this.route.snapshot.params['id'];
      this.agentService.index().subscribe(res => { 
        if (res) { 
          this.agents = res;
        }
      });
    if (missionId && missionId !== 'new') {      
      this.missionService.show(this.route.snapshot.params["id"]).subscribe(res => {
        if (res) {
          this.edit = true
          this.mission = res;
          this.editForm()
        }
      });

    }
    console.log('token', this.token);    
    if (this.token && this.token.agent) {
      if (!this.edit) {
        this.agentService.show(this.token.agent).subscribe(res => {
          this.agentConnect = res;
          if (this.agentConnect) {
            this.f['agent'].setValue(this.agentConnect.uuid);
            this.participants.clear();
            this.indexP = 0;
            this.addFirstParticipant(res)
          }
        }, error => { });
      }
    }
  }

  ngOnInit(): void {
    this.step = 1;
    this.id = this.route.snapshot.paramMap.get('id');
    this.isEditMode = this.id !== 'new';

    if (this.isEditMode) {
      this.missionService.show(this.route.snapshot.params['id']).subscribe((res: any) => {
        if (res) {
          this.mission = res;
          this.edit = this.isEditMode;
          if (this.edit) {
            this.title = this.mission ? `Modifier la mission: ${this.mission.code}` : "Ajouter une mission";
            this.editForm();
          }
        }
      });
    }

  }
  /**
   * Initialize all forms
   */
  initForms(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      type: ['EXECUTION', [Validators.required]],
      demandeur: ['MOI_MEME', [Validators.required]],
      agent: [this.token?.agent, [Validators.required]],
      motif: [null, [Validators.required]],
      vehicule: ['SERVICE', [Validators.required]],
      nbV: [0],
      projets: [null],
      chauffeur: ['NON'],
      transport: [null],
      debut: [null, [Validators.required]],
      fin: [null, [Validators.required]],
      nbJ: [0, [Validators.required]],
      contexte: [null, [Validators.required]],
      objet: [null],
      optionsProjet: this.formBuilder.array([]),
      resultats: this.formBuilder.array([]),
      options: this.formBuilder.array([]),
      participants: this.formBuilder.array([]),
      itineraires: this.formBuilder.array([]),
      missions: this.formBuilder.array([]),
      distance: [0],
      distanceT: [0],
      distanceM: [0],
      majorationPrc: [0],

      distanceC: [0],
      distanceCM: [0],
      distanceCT: [0],
      majorationPrcCM: [0],


      distanceMT: [0],
    });

    this.participantForm = this.formBuilder.group({
      type: ['INTERNE', [Validators.required]],
      nom: [null],
      matricule: [null, [Validators.required]],
      fonction: [null, [Validators.required]],
      contact: [null, [Validators.required]],
      responsabilite: ['PARTICIPANT', [Validators.required]],
      agent: [null],
    });

    this.form.get('vehicule').valueChanges.subscribe(res => {
      this.form.get('nbV').setValue(0);
      if(res === 'SERVICE' || res === 'PARC' || res === 'LOCATION') {
        this.form.get('nbV').setValue(0);
        this.form.get('nbV').setValidators(Validators.required);
      } else {
        this.form.get('nbV').setValue(0);
        this.form.get('nbV').clearValidators();
      }
      if(res === 'SERVICE') {
        this.form.get('chauffeur').setValue(null);
        this.form.get('chauffeur').setValidators(Validators.required);
      } else {
        this.form.get('chauffeur').setValue(null);
        this.form.get('chauffeur').clearValidators();
      }
      if(res === 'AVION' || res === 'TP_COMMUN') {
        this.form.get('transport').setValue(0);
        this.form.get('transport').setValidators(Validators.required);
      } else {
        this.form.get('transport').setValue(0);
        this.form.get('transport').clearValidators();
      }
      this.form.get('nbV').updateValueAndValidity();
      this.form.get('chauffeur').updateValueAndValidity();
      this.form.get('transport').updateValueAndValidity();
      this.onChangeVehicule();
    });

  }

  editForm() {
    if (this.edit && this.mission) {
      const data = { ...this.mission };
      data.debut = data.debut ? moment(data.debut).format('YYYY-MM-DD') : null;
      data.fin = data.fin ? moment(data.fin).format('YYYY-MM-DD') : null;

      this.form.patchValue(data);

      this.f['vehicule'].setValue(data.typeV);
      this.f['nbJ'].setValue(parseInt(data.nbJ));
      this.f['nbV'].setValue(parseInt(data.nbV));
      // Load files
      this.filesContent = this.uploadService.onLoadFiles(this.mission.folder);
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;

      this.agentSelected = data.agent

      this.f['distanceMT'].setValue(data.distanceCT + data.distanceT);
      this.resultats.clear();
      const resultatAttendus = data.resultatMissions;
      resultatAttendus.forEach((item) => {
        this.resultats.push(
          this.formBuilder.group({
            uuid: [item.uuid],
            id: [item.id],
            attendu: [item.attendu, [Validators.required]]
          })
        )
      });
      this.optionsProjet.clear();
      const optProjet = data.projets;
      optProjet.forEach((item) => {
        this.optionsProjet.push(
          this.formBuilder.group({
            uuid: [item.uuid],
            id: [item.id],
            title: [item.title],
            detail: [item.detail],
            projet: [item.uuid, [Validators.required]]
          })
        )
      });
      this.options.clear();
      this.f['agent'].setValue(data.agent.uuid)
      if (data.nbV > 0 && (data.typeV === 'PARC')) {
        data.optionsV.forEach((items) => {
          this.options.push(
            this.formBuilder.group({
              id: [items.id],
              uuid: [items.uuid],
              libelle: [items.libelle, [Validators.required]],
              categorie: [items.categorie.uuid],
              immatriculation: [items.vehicule ? items.vehicule.uuid : null],
              carburant: [items.carburant.uuid, [Validators.required]],
              categorieSelectedEdit: true,
              carburantSelectedEdit: true,
              categorieH: [items.categorie.libelle],
              immaTitle: [items.vehicule ? items.vehicule.title : null],
              immaDetail: [items.vehicule ? items.vehicule.detail : null],
              carbTitle: [items.carburant ? items.carburant.title : null],
              carbDetail: [items.carburant ? items.carburant.detail : null],
              catTitle: [items.categorie ? items.categorie.title : null],
              catDetail: [items.categorie ? items.categorie.detail : null]
            })
          )
          this.listOptionsV = this.options.controls;
        })
      }
      if (data.nbV > 0 && (data.typeV === 'SERVICE')) {
        data.optionsV.forEach((items) => {
          this.options.push(
            this.formBuilder.group({
              id: [items.id],
              uuid: [items.uuid],
              libelle: [items.libelle, [Validators.required]],
              categorie: [items.categorie ? items.categorie.uuid : null],
              carburant: [items.carburant ? items.carburant.uuid : null, [Validators.required]],
              immatriculation: [items.vehicule ? items.vehicule.uuid : null],
              categorieH: [items.categorie ? items.categorie.libelle : null],
              carburantH: [items.carburant ? items.carburant.libelle : null],
              immaTitle: [items.vehicule ? items.vehicule.title : null],
              immaDetail: [items.vehicule ? items.vehicule.detail : null],
              carbTitle: [items.carburant ? items.carburant.title : null],
              carbDetail: [items.carburant ? items.carburant.detail : null],
              catTitle: [items.categorie ? items.categorie.title : null],
              catDetail: [items.categorie ? items.categorie.detail : null]
            })
          )
          this.listOptionsV = this.options.controls;
        })
      }
      // Charger les itinéraires existants pour le composant
      this.existingItineraries = data.itineraires?.map((item: any) => ({
        uuid: item.uuid,
        id: item.id,
        index: item.index || 0,
        type: item.type,
        departLat: item.departLat,
        departLng: item.departLng,
        arriveLat: item.arriveLat,
        arriveLng: item.arriveLng,
        depart: item.depart,
        arrive: item.arrive,
        distance: item.distance
      })) || [];

      this.existingCalendrierItineraries = data.calendrierMissions?.map((item: any) => ({
        uuid: item.uuid,
        id: item.id,
        index: item.index || 0,
        type: item.type,
        departLat: item.departLat,
        departLng: item.departLng,
        arriveLat: item.arriveLat,
        arriveLng: item.arriveLng,
        depart: item.depart,
        arrive: item.arrive,
        debut: item.debut,
        fin: item.fin,
        distanceF: item.distanceF,
        distance: item.distance,
        observation: item.observation,
        activite: item.activite,
      })) || [];
      
      this.participants.controls = [];
      this.participantSelected = null;
      this.indexP = 0;
      data.participants.forEach((item) => {
        this.participants.push(
          this.formBuilder.group({
            uuid: [item.uuid],
            id: [item.id],
            index: [this.indexP++],
            type: [item.type ? item.type : 'Aucun'],
            matricule: [item.matricule ? item.matricule : 'Aucun'],
            nom: [item.nom ? item.nom : 'Aucun'],
            fonction: [item.fonction ? item.fonction : 'Aucun'],
            contact: [item.contact ? item.contact : 'Aucun'],
            responsabilite: [item.responsabilite ? item.responsabilite : 'Aucun'],
          })
        );
      });


      console.log(data, this.form.getRawValue())
    }
  }

  addFirstParticipant(agent) {    
    if(agent){
      this.f['agent'].setValue(agent.uuid);
      this.participants.insert(0,
        this.formBuilder.group({
          uuid: [null],
          id: [null],
          index: [this.indexP++],
          agent: [agent.uuid],
          type: ['INTERNE', [Validators.required]],
          matricule: [agent ? agent.matricule : 'PAS DEFINI', [Validators.required]],
          nom: [agent.nom ? agent.nom : 'PAS DEFINI', [Validators.required]],
          fonction: [agent.contrat && agent.contrat.fonction ? agent.contrat.fonction.libelle : 'PAS DEFINI', [Validators.required]],
          contact: [agent.contact ? agent.contact : 'PAS DEFINI', [Validators.required]],
          responsabilite: ['CHEF DE MISSION', [Validators.required]],
        })
      )
    }else{
      Swal.fire(
        'Attention !',
        'Veuillez selectionner un agent!',
        'warning'
      );
    }
  }
  goBack() {
    this.location.back();
  }


  // Méthode pour recevoir les changements d'itinéraires du composant enfant
  onItinerariesChange(event: any) {
    const { itineraries, totalDistance, majoration, totalDistanceWithMajoration } = event;

    console.log(totalDistance, majoration, totalDistanceWithMajoration)
    
    // Mettre à jour les FormControls du formulaire principal
    this.form.patchValue({
      distance: totalDistance,
      majorationPrc: majoration,
      distanceT: totalDistanceWithMajoration,
      distanceM: totalDistanceWithMajoration - totalDistance
    });
    this.itinerariesData = itineraries;
  }


  // Méthode pour recevoir les changements d'itinéraires du composant enfant
  onCalendrierItinerariesChange(event: any) {
    const { itineraries, totalDistance, majoration, totalDistanceWithMajoration } = event;
    
    // Mettre à jour les FormControls du formulaire principal
    this.form.patchValue({
      distanceC: totalDistance,
      majorationPrcCM: majoration,
      distanceCT: totalDistanceWithMajoration,
      distanceCM: totalDistanceWithMajoration - totalDistance
    });
    this.calendrierItinerariesData = itineraries;
  }

  // Form getters
  get optionsProjet(): FormArray {
    return this.form.get('optionsProjet') as FormArray;
  }

  get resultats(): FormArray {
    return this.form.get('resultats') as FormArray;
  }

  get participants(): FormArray {
    return this.form.get('participants') as FormArray;
  }

  get itineraires(): FormArray {
    return this.form.get('itineraires') as FormArray;
  }

  get missions(): FormArray {
    return this.form.get('missions') as FormArray;
  }

  get options() { return this.form.get('options') as FormArray; }

  get f() {
    return this.form.controls;
  }

  get p() {
    return this.participantForm.controls;
  }

  onDemandeur() {
    if (this.f['demandeur'].value === 'AUTRE') {
      this.f['agent'].setValidators([Validators.required]);
    } else {
      this.f['agent'].clearValidators();
      this.f['agent'].setValue(this.token.agent);
    }
    this.f['agent'].updateValueAndValidity();
  }

  onChangeVehicule() {
    const vehiculeValue = this.f['vehicule'].value;
    const nbV = this.f['nbV'].value;

    // Reset vehicle options
    const optionsArray = this.form.get('options') as FormArray;
    while (optionsArray.length !== 0) {
      optionsArray.removeAt(0);
    }
    this.listOptionsV = [];

    if ((vehiculeValue === 'SERVICE' || vehiculeValue === 'PARC' || vehiculeValue === 'LOCATION') && nbV > 0) {
      this.generateVehicleOptions(nbV);
    }

    // Set transport validation
    if (vehiculeValue === 'AVION' || vehiculeValue === 'TP_COMMUN') {
      this.f['transport'].setValidators([Validators.required]);
    } else {
      this.f['transport'].clearValidators();
    }
    this.f['transport'].updateValueAndValidity();

    // Set chauffeur validation
    if (vehiculeValue === 'SERVICE') {
      this.f['chauffeur'].setValidators([Validators.required]);
    } else {
      this.f['chauffeur'].clearValidators();
    }
    this.f['chauffeur'].updateValueAndValidity();



    if (this.f['vehicule'].value === 'AVION' || this.f['vehicule'].value === 'TP_COMMUN') {
      this.f['nbV'].setValue(0);
    }else if (this.f['vehicule'].value === 'PARC' || this.f['vehicule'].value === 'LOCATION') {
      for (let i = 0; i < this.f['nbV'].value; i++) {
        if (this.f['vehicule'].value === 'PARC') {
          this.participants.push(
            this.formBuilder.group({
              uuid: [null],
              id: [null],
              index: [this.indexP++],
              agent: [null],
              type: ['INTERNE', [Validators.required]],
              matricule: ['Pas connu', [Validators.required]],
              nom: ['CHAUFFEUR', [Validators.required]],
              fonction: ['CHAUFFEUR', [Validators.required]],
              contact: ['Pas connu', [Validators.required]],
              responsabilite: ['CHAUFFEUR', [Validators.required]],
            })
          );
        }
      }
    }else if (this.f['vehicule'].value === 'SERVICE'){
      for (let i = 0; i < this.f['nbV'].value; i++) {
      }
      if (this.f['chauffeur'].value === 'OUI') {
        var chauffeur = this.agentConnect && this.agentConnect.vehicule && this.agentConnect.vehicule.chauffeur ? this.agentConnect.vehicule.chauffeur : null
        if (!chauffeur) {
          Swal.fire(
            'Attention !',
            'Aucun chauffeur ne vous a ete assigner, Veuillez sélectionné demander un chauffeur au parc auto !',
            'warning'
          );
        }

        for (let i = 0; i < this.f['nbV'].value; i++) {
          this.participants.push(
            this.formBuilder.group({
              uuid: [null],
              id: [null],
              index: [this.indexP++],
              agent: [((i + 1) == 1 ? (chauffeur && chauffeur.agent ? chauffeur.agent.uuid : null): null)],
              type: ['INTERNE', [Validators.required]],
              matricule: [((i + 1) == 1 ? (chauffeur && chauffeur.agent ? chauffeur.agent.matricule : 'Pas connu') : 'Pas connu'), [Validators.required]],
              nom: [((i + 1) == 1 ? (chauffeur && chauffeur.agent ? chauffeur.agent.nom : 'Pas connu') : 'Pas connu'), [Validators.required]],
              fonction: ['CHAUFFEUR', [Validators.required]],
              contact: [((i + 1) == 1 ? (chauffeur && chauffeur.agent ? chauffeur.agent.contact : 'Pas connu') : 'Pas connu'), [Validators.required]],
              responsabilite: ['CHAUFFEUR', [Validators.required]],
            })
          );
        }
      }
    }
  }

  generateVehicleOptions(count: number) {
    for (let i = 0; i < count; i++) {
      const vehicleGroup = this.formBuilder.group({
        libelle: [`Véhicule ${i + 1}`],
        immatriculation: [null],
        immaTitle: [null],
        immaDetail: [null],
        categorie: [null],
        catTitle: [null],
        catDetail: [null],
        carburant: [null],
        carbTitle: [null],
        carbDetail: [null],
      });

      (this.form.get('options') as FormArray).push(vehicleGroup);
      this.listOptionsV.push(vehicleGroup);
    }
  }

  onChangeDate() {
    const debutDate = this.f['debut'].value;
    const finDate = this.f['fin'].value;

    if (debutDate && finDate) {
      const debut = new Date(debutDate);
      const fin = new Date(finDate);
      const diffTime = Math.abs(fin.getTime() - debut.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

      this.f['nbJ'].setValue(diffDays);
    }
  }

  onChangeTypeParticipant() {
    const type = this.p['type'].value;

    if (type === 'INTERNE') {
      this.p['agent'].setValidators([Validators.required]);
      this.p['nom'].clearValidators();
    } else {
      this.p['nom'].setValidators([Validators.required]);
      this.p['agent'].clearValidators();
    }

    this.p['agent'].updateValueAndValidity();
    this.p['nom'].updateValueAndValidity();
  }

  // Entity finder callbacks
  setProgrammeUuid(event: any) {
    this.programmeSelected = event;
    this.f['planification'].setValue(event?.uuid);
  }

  setAgentUuid(uuid: any) {
    console.log(event, uuid)
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadAgent(uuid, 'CHEF');
    } else {
      this.agent = null;
      this.f['agent'].setValue(null);
      this.participants.removeAt(this.participants.value.findIndex(item => item.responsabilite === 'CHEF DE MISSION'))
    }
  }
  onLoadAgent(uuid: string, type?: string): void {
    if (!this.agent) {
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          if (res.contrat && res.contrat.etat === 'ACTIF') {
            this.agent = res;
            this.agentConnect = res;
            if (type === 'PARTICIPANT') {
              this.p['nom'].setValue(this.agent.nom);
              this.p['matricule'].setValue(this.agent.matricule);
              this.p['fonction'].setValue(this.agent.contrat.fonction.libelle);
              this.p['contact'].setValue(this.agent.contact);
              this.p['agent'].setValue(this.agent.uuid);
              this.p['responsabilite'].setValue("PARTICIPANT");
            }
            if (type === 'CHEF') {
              this.addFirstParticipant(res);
            }
          } else {
            this.agent = null;
            this.participantSelected = null;
            this.p['agent'].setValue(null);
            Swal.fire(
              'Attention !',
              "Cet agent n'a pas de contrat valide !",
              'warning'
            );
          }
        }
      });
    }
  }

  setParticipantUuid(uuid: any) {
    this.p['agent'].setValue(uuid);
    if (uuid) {
      this.agent = null;
      this.p['agent'].setValue(uuid);
      this.onLoadAgent(uuid, 'PARTICIPANT');
    } else {
      this.agent = null;
      this.p['agent'].setValue(null);
      this.p['matricule'].setValue(null);
      this.p['nom'].setValue(null);
      this.p['fonction'].setValue(null);
      this.p['contact'].setValue(null);
    }
    // if (event) {
    //   this.p['matricule'].setValue(event.detail || '');
    //   this.p['nom'].setValue(event.title || '');
    //   this.p['fonction'].setValue(event.fonction || '');
    //   this.p['contact'].setValue(event.contact || '');
    // }
  }

  setProjetUuid(uuid: any, item: any) {
    item.get('projet').setValue(uuid);
    // item.get('title').setValue(event?.title);
    // item.get('detail').setValue(event?.detail);
  }

  setImmatriculationUuid(uuid: any, item: any) {
    if (uuid) {
      item.get('immatriculation').setValue(item);
      this.onLoadVehicule(uuid, item);
    } else {
      item.get('immatriculation').setValue(null);
    }
  }

  setCategorieUuid(uuid: any, item: any) {
    if (uuid) {
      item.get('categorie').setValue(uuid);
      // this.onLoadCategorie(uuid, item)
    } else {
      item.get('categorie').setValue(null);
    }
  }

  setCarburantUuid(uuid: any, item: any) {
    if (uuid) {
      item.get('carburant').setValue(uuid);
    } else {
      item.get('carburant').setValue(null);
    }
  }
  onLoadVehicule(uuid, row) {
    if (!this.agent) {
      this.vehiculeService.show(uuid).subscribe((res: any) => {
        if (res) {
          row.controls.carburant.setValue(res.data.carburant.uuid);
          row.controls.categorie.setValue(res.data.categorie.uuid);
          row.controls.immaTitle.setValue(res.data.title);
          row.controls.immaDetail.setValue(res.data.detail);
          row.controls.carbTitle.setValue(res.data.carburant.title);
          row.controls.carbDetail.setValue(res.data.carburant.detail);
        }
      });
    }
  }
  onLoadCategorie(uuid, row) {
    this.categorieService.show(uuid).subscribe((res: any) => {
      if (res) {;
        row.controls.catTitle.setValue(res.data.categorie.title);
        row.controls.catDetail.setValue(res.data.categorie.detail);
      }
    });
  }

  // Array manipulation methods
  addProjet() {
    const projetGroup = this.formBuilder.group({
      projet: [null, [Validators.required]],
      title: [null],
      detail: [null]
    });
    this.optionsProjet.push(projetGroup);
  }

  onDeleteProjet(index: number) {
    this.optionsProjet.removeAt(index);
  }

  addResultat() {
    const resultatGroup = this.formBuilder.group({
      attendu: [null, [Validators.required]]
    });
    this.resultats.push(resultatGroup);
  }

  onDeleteResultat(index: number) {
    this.resultats.removeAt(index);
  }

  addParticipant() {
    if (this.participantForm.valid) {
      const participantData = this.participantForm.value;
      const participantGroup = this.formBuilder.group({
        type: [participantData.type],
        nom: [participantData.nom],
        matricule: [participantData.matricule],
        fonction: [participantData.fonction],
        contact: [participantData.contact],
        responsabilite: [participantData.responsabilite],
        agent: [participantData.agent]
      });

      this.participants.push(participantGroup);
      this.participantForm.reset();
      this.participantForm.patchValue({
        type: 'INTERNE',
        responsabilite: 'PARTICIPANT'
      });
    }
  }

  onDeleteParticipant(item: any, index: number) {
    this.participants.removeAt(index);
  }

  onDeleteVehicule(item: any) {
    const index = this.listOptionsV.indexOf(item);
    if (index > -1) {
      this.listOptionsV.splice(index, 1);
      (this.form.get('options') as FormArray).removeAt(index);
    }
  }

  // Step navigation
  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  goToNextStep() {
    if (this.step < 3) {
      this.step++;
    }
  }

  // Form submission
  onConfirm() {
    this.submitted = true;
    if (this.form.invalid) {
      return;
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
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();

      const formWithItineraries = {...form, itineraires: this.itinerariesData, missions: this.calendrierItinerariesData};
      console.log(form, formWithItineraries)

      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(formWithItineraries, files);
      var arr = []
      this.optionsProjet.controls.forEach(item => {
            arr.push(item.get('projet').value)
        });

      this.f['projets'].setValue(arr)

      const submission = this.missionService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            // mis pour faire la redirection sur la bonne interface
            if(this.token.agent && this.missionService?.interface === 'gestion') {
              this.router.navigateByUrl(`/admin/gestion/missions`);
            }else {
              this.router.navigateByUrl(`/admin/rh/missions`);
            }
          }
          this.emitter.stopLoading();
        },
        error => {
          this.submitted = false;
          this.loading = false;
        }
      );

      this.unsubscribe.push(submission);
    } else {
      this.loading = false;
      return;
    }
  }


  // Méthodes de validation pour chaque étape - Pas de validation, libre navigation
  canExitStep1(): boolean {
    // Autoriser la sortie de l'étape 1 sans validation
    return true;
  }

  canEnterStep2(): boolean {
    // Autoriser l'accès à l'étape 2 sans validation
    return true;
  }

  canExitStep2(): boolean {
    // Autoriser la sortie de l'étape 2 sans validation
    return true;
  }

  canEnterStep3(): boolean {
    // Autoriser l'accès à l'étape 3 sans validation
    return true;
  }

  // Gestionnaire d'événement pour les changements d'étape
  stepChanged(args: StepChangedArgs) {
    console.log('Étape changée:', args);
    
    // Vous pouvez ajouter une logique spécifique ici
    // Par exemple, sauvegarder les données de l'étape précédente
    if (args.step?.index === 0) {
      // Logique pour l'étape 1
      this.onChangeDate(); // Recalculer les dates si nécessaire
    } else if (args.step?.index === 1) {
      // Logique pour l'étape 2
      // Initialiser les composants d'itinéraires si nécessaire
    } else if (args.step?.index === 2) {
      // Logique pour l'étape 3
      // Initialiser les participants si nécessaire
    }
  }

  // Méthodes utilitaires pour contrôler le wizard programmatiquement
  goToStep(stepIndex: number) {
    this.ngWizardService.show(stepIndex);
  }

  nextStep() {
    this.ngWizardService.next();
  }

  previousStep() {
    this.ngWizardService.previous();
  }
}
