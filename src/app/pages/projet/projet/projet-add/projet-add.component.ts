
import { Location } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormArray, FormGroup, UntypedFormBuilder, Validators } from '@angular/forms';
import { Component, ElementRef, NgZone, OnDestroy, OnInit, ViewChild } from '@angular/core';

import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';

import { Agent } from '@core/models/rh/agent';
import { Region } from '@core/models/extra/region';
import { District } from '@core/models/extra/district';
import { GlobalComponent } from 'src/app/global-component';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { Departement } from '@core/models/setting/departement';
import { AgentService } from '@core/services/rh/agent.service';
import { GroupeProjet } from '@core/models/projet/groupe-projet';
import { RegionService } from '@core/services/other/region.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { DistrictService } from '@core/services/other/district.service';
import { DepartementRegion } from '@core/models/extra/departement-region';
import { DepartementService } from '@core/services/setting/departement.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { GroupeProjetService } from '@core/services/projet/groupe-projet.service';
import { TypeFondationService } from '@core/services/projet/type-fondation.service';
import { DepartementRegionService } from '@core/services/other/departement-region.service';

declare var $: any;

export interface MarkerProperties {
  position: {
    lat: number;
    lng: number;
  };
}

@Component({
  selector: 'app-projet-add',
  templateUrl: './projet-add.component.html',
  styleUrl: './projet-add.component.scss'
})
export class ProjetAddComponent implements OnInit, OnDestroy {
  
  // ===== PROPRIÉTÉS DE BASE =====
  routeIdParam: string;
  edit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  isLoading: boolean = false;
  title: string = "Ajouter de projet";
  index: number = 0;

  // ===== FORMULAIRES =====
  form: FormGroup;
  localitesForm: FormGroup;
  itineraireForm: FormGroup;

  // ===== CONFIGURATION GLOBALE =====
  toast = GlobalComponent.Toast;
  theming = GlobalComponent.theming;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;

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

  // ===== DONNÉES ET SELECTIONS =====
  chef: Agent;
  agent: Agent;
  district: District;
  assistantchef: Agent;
  fondations: any[] = [];
  regions: Region[] = [];
  unsubscribe: Subscription[] = [];
  groupeProjets: GroupeProjet[] = [];
  departementsList: Departement[] = [];
  departements: DepartementRegion[] = [];

  // ===== SELECTIONS =====
  agentSelected: any;
  membreSelected: any;
  districtSelected: any;
  selectedFondation: any;
  directionSelected: any;
  responsableSelected: any;
  responsableAssistantSelected: any;

  // ===== CARTES ET GÉOLOCALISATION =====
  mapType = "Hybrid";
  center = { lat: 5.359952, lng: -4.008256 };
  markers: MarkerProperties[] = [];
  zoom: number = 7;
  latitude: number = 0;
  longitude: number = 0;
  lat: number = 7.539989;
  lng: number = -5.547080;
  fenway = { lat: 7.539989, lng: -5.547080 };
  address: string;
  private geoCoder: google.maps.Geocoder;
  distance: any;
  adressDepart: any;
  adressArrive: any;

  // ===== FICHIERS =====
  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  fileContent: any;
  filesContent: any;

  // ===== RÉFÉRENCES TEMPLATE =====
  @ViewChild("searchA", { static: false }) searchElementRefA!: ElementRef;
  @ViewChild("searchB", { static: false }) searchElementRefB!: ElementRef;
  @ViewChild("searchDepart", { static: false }) searchElementRefDepart!: ElementRef;
  @ViewChild("searchArrive", { static: false }) searchElementRefArrive!: ElementRef;
  @ViewChild("searchV", { static: false }) searchElementRefV!: ElementRef;

  // ===== DONNÉES STATIQUES =====
  typeRow = [
    { label: "REALISATION TRAVAUX ROUTE", value: "ROUTE" },
    { label: "REALISATION TRAVAUX BATIMENT", value: "BATIMENT" },
    { label: "PRESTATION DE SERVICE", value: "SERVICE" },
    { label: "SERVICE CONSULTANT", value: "CONSULTANT" },
    { label: "AUDIT", value: "AUDIT" },
    { label: "FOURNITURE", value: "FOURNITURE" }
  ];

  boolResponse = [
    { label: 'OUI', value: 'OUI' },
    { label: 'NON', value: 'NON' },
  ];

  statusRow = [
    { label: "ATTENTE DE DEMARRAGE", value: "ATTENTE" },
    { label: "EN COURS", value: "EN COURS" },
    { label: "TERMINE", value: "TERMINE" },
    { label: "SUSPENDU", value: "SUSPENDU" },
    { label: "ACHEVE", value: "ACHEVE" },
    { label: "RESILIE", value: "RESILIE" }
  ];

  natureRow = [
    // { label: "Réhabilitation route en terre", value: "REHABILITATION_TERRE" },
    { label: "Réhabilitation de la Zone Industrielle", value: "REHABILITATION_ZONE" },
    // { label: "Réhabilitation route revêtue", value: "REHABILITATION_REVERTU" },
    { label: "Infrastructures socio-culturelles", value: "SOCIO_CULTURELLE" },
    // { label: "Programme d'Entretien Routier", value: "ENTRETIEN" },
    { label: "Travaux de point à temps", value: "POINT_TEMPS" },
    { label: "Travaux de reprofilage léger", value: "REPROFILAGE_LEGER" },
    { label: "Travaux de reprofilage lourd", value: "REPROFILAGE_LOURD" },
    { label: "Travaux d'ouvrage d'Art", value: "ART" },
    { label: "Travaux neufs", value: "NEUF" },
    // { label: "Travaux de bitumage", value: "BITUMAGE" },
    // { label: "Travaux neufs + voiries", value: "NEUF_VOIRIE" },
    { label: "Travaux de renforcement", value: "RENFORCEMENT" },
    // { label: "Renforcement + Voiries", value: "RENFORCEMENT_VOIRIE" },
    // { label: "Voirie urbaine", value: "VOIRIE" },
    { label: "Aménagement paysagé", value: "AMENAGEMENT" },
    { label: "Autres projets", value: "AUTRE" },
  ];

  structureRow = [
    { label: 'DIRECTION', value: 'DIRECTION' },
    { label: 'DEPARTEMENT', value: 'DEPARTEMENT' },
  ];

  taxeRow = [
    { label: 'Hors Taxe(HT)', value: 'HT' },
    { label: 'Hors Douane(HD)', value: 'HD' },
    { label: 'Hors Taxe / Hors Douane(HT/HD)', value: 'HT/HD' },
    { label: 'Toutes Taxes Comprises(TTC)', value: 'TTC' },
  ];

  visibilites = [
    { label: 'PUBLIC', value: 'PUBLIC' },
    { label: 'PRIVEE', value: 'PRIVEE' },
  ];

  frequenceRapportRow = [
    { label: "HEBDOMADAIRE", value: "HEBDOMADAIRE" },
    { label: "MENSUEL", value: "MENSUEL" },
    { label: "TRIMESTRIEL", value: "TRIMESTRIEL" },
  ];

  typeIRow = [
    { label: 'LIBELLE', value: 'LIBELLE' },
    { label: 'COORDONNEE', value: 'COORDONNEE' },
  ];

  constructor(
    private ngZone: NgZone,
    private location: Location,
    private route: ActivatedRoute,
    private emitter: EmitterService,
    private agentService: AgentService,
    private regionService: RegionService,
    private projetService: ProjetService,
    private formBuilder: UntypedFormBuilder,
    private districtService: DistrictService,
    private uploadService: FolderUploadService,
    private dateHelperService: DateHelperService,
    private departementService: DepartementService,
    private groupeProjetService: GroupeProjetService,
    private typeFondationService: TypeFondationService,
    private departementRegionService: DepartementRegionService,
  ) {
    this.routeIdParam = this.route.snapshot.params['id'];
    this.edit = !!this.routeIdParam;
    this.initForm();
  }

  // ===== CYCLE DE VIE DU COMPOSANT =====
  ngOnInit(): void {
    this.loadInitialData();
  }

  ngAfterViewInit(): void {
    this.initGoogleMapsAutocomplete();
    if (this.edit) {
      this.editForm();
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach(sub => sub.unsubscribe());
  }

  // ===== INITIALISATION =====
  private loadInitialData(): void {
    this.isLoading = true;
    this.getFondationTypes();
    this.loadGroupeProjets();
  }

  private loadGroupeProjets(): void {
    const sub = this.groupeProjetService.index().subscribe({
      next: (res) => {
        if (res) {
          this.groupeProjets = res;
          this.isLoading = false;
        }
      },
      error: () => {
        this.isLoading = false;
      }
    });
    this.unsubscribe.push(sub);
  }

  private getFondationTypes(): void {
    const sub = this.typeFondationService.index().subscribe({
      next: (res) => {
        if (res) {
          this.fondations = res;
        }
      }
    });
    this.unsubscribe.push(sub);
  }

  // ===== INITIALISATION DES FORMULAIRES =====
  private initForm(): void {
    this.createMainForm();
    this.createLocalitesForm();
    this.createItineraireForm();
    this.setupFormValidators();
  }

  private createMainForm(): void {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      groupe: [null, [Validators.required]],
      type: ["ROUTE", [Validators.required]],
      numero: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      nouveau: ["NON", [Validators.required]],
      nature: [null],
      hauteur: [null],
      kilometrage: [null],
      pointD: [null],
      pointA: [null],
      surface: [null],
      longitude: [null],
      latitude: [null],
      budget: [null, [Validators.required, Validators.min(0)]],
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      structure: ['DIRECTION', [Validators.required]],
      direction: [null, [Validators.required]],
      departement: [null],
      contexte: [null],
      description: [null],
      chef: [null],
      assistant: [null],
      videoDemarrage: [null],
      videoExecution: [null],
      videoFin: [null],
      etat: [null],
      membres: this.formBuilder.array([]),
      itineraires: this.formBuilder.array([]),
      localisations: this.formBuilder.array([]),
      itineraireE: [null],
      itineraireA: [null],
      tauxP: [null, [Validators.min(0), Validators.max(100)]],
      tauxCD: [null, [Validators.min(0)]],
      tauxF: [null, [Validators.min(0)]],
      dateAchevement: [null],
      dateRP: [null],
      dateRD: [null],
      longueur: [null],
      largeur: [null],
      nbrTravee: [null],
      appuis: [null],
      fondation: [null],
      visibilite: ['PRIVEE', [Validators.required]],
      objectif: [null],
      taxe: ['HT', [Validators.required]],
      frequenceRapport: ['HEBDOMADAIRE', [Validators.required]],
      commandeUrgente: ['NON', [Validators.required]]
    });
  }

  private createLocalitesForm(): void {
    this.localitesForm = this.formBuilder.group({
      id: [null],
      uuid: [null],
      ville: [null, [Validators.required]],
      districtUuid: [null],
      districtValue: [null, [Validators.required]],
      regionUuid: [null],
      regionValue: [null],
      departementUuid: [null],
      departementValue: [null]
    });
  }

  private createItineraireForm(): void {
    this.itineraireForm = this.formBuilder.group({
      type: ['LIBELLE', [Validators.required]],
      libelle: [null, [Validators.required]],
      departLat: [null],
      departLng: [null],
      arriveLat: [null],
      arriveLng: [null],
      depart: [null],
      arrive: [null],
      distance: [null],
    });
  }

  // ===== CONFIGURATION DES VALIDATEURS =====
  private setupFormValidators(): void {
    this.setupTypeValidators();
    this.setupStructureValidators();
    this.setupNatureValidators();
    this.setupItineraireValidators();
    this.setupCoordinateValidators();
  }

  private setupTypeValidators(): void {
    this.form.get('type')?.valueChanges.subscribe(value => {
      this.resetTypeRelatedFields();
      this.updateTypeValidators(value);
    });
  }

  private resetTypeRelatedFields(): void {
    const fieldsToReset = ['budget', 'surface', 'nature', 'kilometrage', 'pointD', 'pointA'];
    fieldsToReset.forEach(field => {
      this.form.get(field)?.setValue(null);
    });
  }

  private updateTypeValidators(type: string): void {
    this.clearTypeValidators();
    
    switch (type) {
      case 'ROUTE':
        this.setRouteValidators();
        break;
      case 'BATIMENT':
        this.setBatimentValidators();
        break;
      default:
        this.setDefaultValidators();
        break;
    }
    
    this.updateTypeValidation();
  }

  private clearTypeValidators(): void {
    const fields = ['nature', 'kilometrage', 'budget', 'surface', 'pointD', 'pointA'];
    fields.forEach(field => {
      this.form.get(field)?.clearValidators();
    });
  }

  private setRouteValidators(): void {
    this.form.get('nature')?.setValidators([Validators.required]);
    this.form.get('kilometrage')?.setValidators([Validators.required, Validators.min(0)]);
    this.form.get('budget')?.setValidators([Validators.required, Validators.min(0)]);
    this.form.get('pointD')?.setValidators([Validators.required]);
    this.form.get('pointA')?.setValidators([Validators.required]);
  }

  private setBatimentValidators(): void {
    this.form.get('budget')?.setValidators([Validators.required, Validators.min(0)]);
    this.form.get('surface')?.setValidators([Validators.required, Validators.min(0)]);
    this.form.get('longitude')?.setValidators([Validators.required]);
    this.form.get('latitude')?.setValidators([Validators.required]);
  }

  private setDefaultValidators(): void {
    this.form.get('budget')?.setValidators([Validators.required, Validators.min(0)]);
  }

  private updateTypeValidation(): void {
    const fields = ['nature', 'kilometrage', 'budget', 'surface', 'pointD', 'pointA', 'longitude', 'latitude'];
    fields.forEach(field => {
      this.form.get(field)?.updateValueAndValidity();
    });
  }

  private setupStructureValidators(): void {
    this.form.get('structure')?.valueChanges.subscribe(value => {
      this.resetStructureFields();
      this.updateStructureValidators(value);
    });
  }

  private resetStructureFields(): void {
    this.f['direction'].setValue(null);
    this.f['departement'].setValue(null);
    this.departementsList = [];
  }

  private updateStructureValidators(structure: string): void {
    this.form.get('direction')?.clearValidators();
    this.form.get('departement')?.clearValidators();

    if (structure === "DEPARTEMENT") {
      this.form.get('departement')?.setValidators([Validators.required]);
      this.onLoadDepartement(null, "AGEROUTE");
    } else if (structure === "DIRECTION") {
      this.form.get('direction')?.setValidators([Validators.required]);
    }

    this.form.get('direction')?.updateValueAndValidity();
    this.form.get('departement')?.updateValueAndValidity();
  }

  private setupNatureValidators(): void {
    this.form.get('nature')?.valueChanges.subscribe(value => {
      this.form.get('hauteur')?.setValue(null);
      
      if (value === "ART") {
        this.form.get('hauteur')?.setValidators([Validators.required]);
        this.form.get('longueur')?.setValidators([Validators.required]);
        this.form.get('largeur')?.setValidators([Validators.required]);
        this.form.get('nbrTravee')?.setValidators([Validators.required]);
        this.form.get('appuis')?.setValidators([Validators.required]);
        this.form.get('fondation')?.setValidators([Validators.required]);
      } else {
        this.form.get('hauteur')?.clearValidators();
        this.form.get('longueur')?.clearValidators();
        this.form.get('largeur')?.clearValidators();
        this.form.get('nbrTravee')?.clearValidators();
        this.form.get('appuis')?.clearValidators();
        this.form.get('fondation')?.clearValidators();
      }
      
      this.updateNatureValidation();
    });
  }

  private updateNatureValidation(): void {
    const fields = ['hauteur', 'longueur', 'largeur', 'nbrTravee', 'appuis', 'fondation'];
    fields.forEach(field => {
      this.form.get(field)?.updateValueAndValidity();
    });
  }

  private setupItineraireValidators(): void {
    this.itineraireForm.get('type')?.valueChanges.subscribe(value => {
      this.resetItineraireFields();
      this.updateItineraireValidators(value);
    });
  }

  private resetItineraireFields(): void {
    const fields = ['depart', 'arrive', 'departLat', 'departLng', 'arriveLat', 'arriveLng', 'distance'];
    fields.forEach(field => {
      this.itineraireF[field].setValue(null);
    });
  }

  private updateItineraireValidators(type: string): void {
    this.clearItineraireValidators();
    
    if (type === "LIBELLE") {
      this.setLibelleValidators();
    } else if (type === "COORDONNEE") {
      this.setCoordonneeValidators();
    }
    
    this.updateItineraireValidation();
  }

  private clearItineraireValidators(): void {
    const fields = ['depart', 'arrive', 'departLat', 'departLng', 'arriveLat', 'arriveLng'];
    fields.forEach(field => {
      this.itineraireForm.get(field)?.clearValidators();
    });
  }

  private setLibelleValidators(): void {
    this.itineraireForm.get('depart')?.setValidators([Validators.required]);
    this.itineraireForm.get('arrive')?.setValidators([Validators.required]);
    this.itineraireForm.get('depart')?.enable();
    this.itineraireForm.get('arrive')?.enable();
    this.itineraireForm.get('departLat')?.disable();
    this.itineraireForm.get('departLng')?.disable();
    this.itineraireForm.get('arriveLat')?.disable();
    this.itineraireForm.get('arriveLng')?.disable();
  }

  private setCoordonneeValidators(): void {
    this.itineraireForm.get('departLat')?.setValidators([Validators.required]);
    this.itineraireForm.get('departLng')?.setValidators([Validators.required]);
    this.itineraireForm.get('arriveLat')?.setValidators([Validators.required]);
    this.itineraireForm.get('arriveLng')?.setValidators([Validators.required]);
    this.itineraireForm.get('depart')?.disable();
    this.itineraireForm.get('arrive')?.disable();
    this.itineraireForm.get('departLat')?.enable();
    this.itineraireForm.get('departLng')?.enable();
    this.itineraireForm.get('arriveLat')?.enable();
    this.itineraireForm.get('arriveLng')?.enable();
  }

  private updateItineraireValidation(): void {
    const fields = ['depart', 'arrive', 'departLat', 'departLng', 'arriveLat', 'arriveLng'];
    fields.forEach(field => {
      this.itineraireForm.get(field)?.updateValueAndValidity();
    });
  }

  private setupCoordinateValidators(): void {
    this.setupDepartCoordinateValidators();
    this.setupArriveCoordinateValidators();
  }

  private setupDepartCoordinateValidators(): void {
    this.itineraireForm.get('departLat')?.valueChanges.subscribe(value => {
      if (value && this.itineraireForm.get('departLng')?.value) {
        this.updateAddressFromCoordinates(value, this.itineraireForm.value.departLng, 'depart');
      }
    });

    this.itineraireForm.get('departLng')?.valueChanges.subscribe(value => {
      if (value && this.itineraireForm.get('departLat')?.value) {
        this.updateAddressFromCoordinates(this.itineraireForm.value.departLat, value, 'depart');
      }
    });
  }

  private setupArriveCoordinateValidators(): void {
    this.itineraireForm.get('arriveLat')?.valueChanges.subscribe(value => {
      if (value && this.itineraireForm.get('arriveLng')?.value) {
        this.updateAddressFromCoordinates(value, this.itineraireForm.value.arriveLng, 'arrive');
      }
    });

    this.itineraireForm.get('arriveLng')?.valueChanges.subscribe(value => {
      if (value && this.itineraireForm.get('arriveLat')?.value) {
        this.updateAddressFromCoordinates(this.itineraireForm.value.arriveLat, value, 'arrive');
      }
    });
  }

  private updateAddressFromCoordinates(lat: number, lng: number, type: 'depart' | 'arrive'): void {
    if (!this.geoCoder) return;
    
    this.geoCoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === 'OK' && results?.[0]) {
        const address = results[0].formatted_address;
        
        if (type === 'depart') {
          this.adressDepart = address;
          this.itineraireF['depart'].setValue(address);
        } else {
          this.adressArrive = address;
          this.itineraireF['arrive'].setValue(address);
        }
        
        this.onCalculDistance();
      } else {
        this.showError('Aucun résultat trouvé');
      }
    });
  }

  // ===== GESTION DES ÉVÉNEMENTS =====
  onChangeNouveauValue(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    if (value !== 'NON') {
      this.f['etat']?.reset();
    }
  }

  onChangeTypeValue(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    this.updateTypeValidators(value);
  }

  onChangeNatureValue(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    this.form.get('hauteur')?.setValue(null);
    
    if (value === 'ART') {
      this.form.get('hauteur')?.setValidators([Validators.required]);
    } else {
      this.form.get('hauteur')?.clearValidators();
    }
    this.form.get('hauteur')?.updateValueAndValidity();
  }

  onSelectDate(): void {
    const startControl = this.form.get('dateD');
    const endControl = this.form.get('dateF');

    if (!startControl?.value || !endControl?.value) {
      console.error('Veuillez sélectionner les deux dates.');
      return;
    }

    const startDate = new Date(startControl.value);
    const endDate = new Date(endControl.value);

    if (endDate < startDate) {
      this.toast.fire({
        icon: 'warning',
        title: 'Erreur de date',
        text: 'La date de début ne peut être supérieure à la date de fin !',
        timer: 5000
      });
      endControl.reset(); // Réinitialise seulement la date de fin
    }
  }

  onSelectDateReception(): void {
    const startControl = this.form.get('dateRP');
    const endControl = this.form.get('dateRD');
    
    if (!startControl?.value || !endControl?.value) return;
    
    const compareDate = DateHelperService.compareFlatpickrDate(startControl.value, endControl.value);
    if (compareDate) {
      this.toast.fire({
        icon: 'warning',
        title: "",
        text: 'La date de réception provisoire ne peut être supérieure à la date de réception définitive !',
        timer: 5000
      });
      endControl.reset();
    }
  }

  onKeyPress(): void {
    $('.pac-container').css("z-index", "999999");
  }

  onMapClick(event: google.maps.MapMouseEvent): void {
    const lat = event.latLng!.lat();
    const lng = event.latLng!.lng();
    
    this.f['longitude']?.setValue(lng);
    this.f['latitude']?.setValue(lat);
    
    this.markers = [{ position: { lat, lng } }];
  }

  // ===== GESTION DES DIRECTIONS ET DÉPARTEMENTS =====
  setDirectionUuid(uuid: string): void {
    if (uuid) {
      this.f['direction'].setValue(uuid);
      this.onLoadDepartement(uuid, "AGEROUTE");
    } else {
      this.f['direction'].setValue(null);
      this.f['departement'].setValue(null);
      this.departementsList = [];
    }
  }

  onLoadDepartement(uuid: string | null, type: string): void {
    if (type === "AGEROUTE") {
      this.departementsList = [];
      const sub = this.departementService.index(uuid, null).subscribe({
        next: (res: any) => {
          if (res) {
            this.departementsList = res;
          }
        }
      });
      this.unsubscribe.push(sub);
    } else if (type === "DEPARTEMENT") {
      this.departements = [];
      const sub = this.departementRegionService.index(uuid).subscribe({
        next: (res: any) => {
          if (res) {
            this.departements = res;
          }
        }
      });
      this.unsubscribe.push(sub);
    }
  }

  setDepartementUuid(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    this.f['departement'].setValue(value || null);
  }

  // ===== GESTION DES AGENTS =====
  setChefUuid(uuid: string): void {
    if (uuid) {
      this.onLoadAgent(uuid, 'CHEF');
    } else {
      this.resetChef();
    }
  }

  setAssistantUuid(uuid: string): void {
    if (uuid) {
      this.onLoadAgent(uuid, 'ASSISTANT');
    } else {
      this.resetAssistant();
    }
  }

  private resetChef(): void {
    this.chef = null!;
    this.responsableSelected = undefined;
    this.f['chef'].setValue(null);
  }

  private resetAssistant(): void {
    this.assistantchef = null!;
    this.responsableAssistantSelected = null;
    this.f['assistant'].setValue(null);
  }

  onLoadAgent(uuid: string, type: string, row?: any): void {
    const sub = this.agentService.show(uuid).subscribe({
      next: (res: any) => {
        if (res) {
          this.handleAgentResponse(res, type, row, uuid);
        }
      }
    });
    this.unsubscribe.push(sub);
  }

  private handleAgentResponse(agent: any, type: string, row: any, uuid: string): void {
    if (!agent.contrat) {
      this.handleAgentWithoutContract(type, row);
      return;
    }

    switch (type) {
      case 'CHEF':
        this.handleChefAgent(agent, uuid);
        break;
      case 'ASSISTANT':
        this.handleAssistantAgent(agent, uuid);
        break;
      case 'MEMBRE':
        this.handleMembreAgent(agent, row);
        break;
    }
  }

  private handleAgentWithoutContract(type: string, row?: any): void {
    const message = 'Cet agent n\'a pas de contrat valide !';
    
    switch (type) {
      case 'CHEF':
        this.resetChef();
        break;
      case 'ASSISTANT':
        this.resetAssistant();
        break;
      case 'MEMBRE':
        this.resetMembre(row);
        break;
    }
    
    this.showWarning(message);
  }

  private handleChefAgent(agent: any, uuid: string): void {
    this.chef = agent;
    this.responsableSelected = agent;
    this.f['chef'].setValue(uuid);
  }

  private handleAssistantAgent(agent: any, uuid: string): void {
    this.assistantchef = agent;
    this.responsableAssistantSelected = agent;
    this.f['assistant'].setValue(uuid);
  }

  private handleMembreAgent(agent: any, row: any): void {
    this.agent = agent;
    row.controls.fonction.setValue(agent.contrat.fonction.libelle);
    row.controls.contact.setValue(agent.contact);
  }

  private resetMembre(row: any): void {
    this.agentSelected = null;
    row.controls.fonction.setValue(null);
    row.controls.contact.setValue(null);
  }

  // ===== GESTION DES MEMBRES =====
  addMembre(): void {
    this.membres.push(
      this.formBuilder.group({
        id: [null],
        uuid: [null],
        agentUuid: [null],
        membre: [null],
        type: ["INTERNE"],
        groupement: ["NON"],
        contact: [null, [Validators.required]],
        fonction: [null, [Validators.required]],
      })
    );
  }

  setAgentUuid(uuid: string, row: any): void {
    if (uuid) {
      this.agent = null!;
      row.controls.agentUuid.setValue(uuid);
      this.onLoadAgent(uuid, 'MEMBRE', row);
    } else {
      this.resetMembreAgent(row);
    }
  }

  private resetMembreAgent(row: any): void {
    this.agent = null!;
    row.controls.fonction.setValue(null);
    row.controls.contact.setValue(null);
    row.controls.agentUuid.setValue(null);
  }

  onDeleteM(i: number): void {
    this.membres.removeAt(i);
  }

  // ===== GESTION DES LOCALISATIONS =====
  addLocalite(): void {
    this.localisations.push(
      this.formBuilder.group({
        uuid: [null],
        id: [null],
        ville: [this.local['ville'].value],
        regionUuid: [this.local['regionUuid'].value],
        regionValue: [this.local['regionValue'].value],
        districtUuid: [this.local['districtUuid'].value],
        districtValue: [this.local['districtValue'].value],
        departementUuid: [this.local['departementUuid'].value],
        departementValue: [this.local['departementValue'].value]
      })
    );

    this.resetLocaliteForm();
  }

  private resetLocaliteForm(): void {
    this.districtSelected = null;
    this.regions = [];
    this.departements = [];
    this.localitesForm.reset();
  }

  onDeleteL(item: any): void {
    const index = this.localisations.controls.findIndex(control => control.value === item);
    if (index > -1) {
      this.localisations.removeAt(index);
    }
  }

  setDistrictUuid(uuid: string): void {
    if (uuid) {
      this.local['districtUuid'].setValue(uuid);
      this.loadDistrictDetails(uuid);
      this.onLoadRegion(uuid);
    } else {
      this.resetDistrictFields();
    }
  }

  private loadDistrictDetails(uuid: string): void {
    const sub = this.districtService.show(uuid).subscribe({
      next: (res: any) => {
        if (res?.data) {
          this.local['districtValue'].setValue(res.data.libelle);
          this.district = res.data;
        }
      }
    });
    this.unsubscribe.push(sub);
  }

  private resetDistrictFields(): void {
    this.local['districtUuid'].setValue(null);
    this.local['departementUuid'].setValue(null);
    this.local['regionUuid'].setValue(null);
  }

  onLoadRegion(uuid: string): void {
    const sub = this.regionService.index(uuid).subscribe({
      next: (res: any) => {
        if (res) {
          this.regions = res;
        }
      }
    });
    this.unsubscribe.push(sub);
  }

  setRegionUuid(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    
    if (value) {
      this.local['regionUuid'].setValue(value);
      this.loadRegionDetails(value);
      this.onLoadDepartement(value, "DEPARTEMENT");
    }
  }

  private loadRegionDetails(uuid: string): void {
    const sub = this.regionService.show(uuid).subscribe({
      next: (res: any) => {
        if (res?.data) {
          this.local['regionValue'].setValue(res.data.libelle);
        }
      }
    });
    this.unsubscribe.push(sub);
  }

  selectDepartement(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    
    if (value) {
      this.local['departementUuid'].setValue(value);
      this.loadDepartementDetails(value);
    } else {
      this.local['departementUuid'].setValue(null);
    }
  }

  private loadDepartementDetails(uuid: string): void {
    const sub = this.departementRegionService.show(uuid).subscribe({
      next: (res: any) => {
        if (res?.data) {
          this.local['departementValue'].setValue(res.data.libelle);
        }
      }
    });
    this.unsubscribe.push(sub);
  }

  // ===== GESTION DES ITINÉRAIRES =====
  addItineraire(): void {
    this.itineraires.push(
      this.formBuilder.group({
        uuid: [null],
        id: [null],
        index: [this.index++],
        type: [this.itineraireF['type'].value, [Validators.required]],
        libelle: [this.itineraireF['libelle'].value, [Validators.required]],
        departLat: [this.itineraireF['departLat'].value],
        departLng: [this.itineraireF['departLng'].value],
        arriveLat: [this.itineraireF['arriveLat'].value],
        arriveLng: [this.itineraireF['arriveLng'].value],
        depart: [this.itineraireF['depart'].value, [Validators.required]],
        arrive: [this.itineraireF['arrive'].value, [Validators.required]],
        distance: [this.itineraireF['distance'].value, [Validators.required]]
      })
    );
    
    this.resetItineraireForm();
  }

  private resetItineraireForm(): void {
    this.latitude = 0;
    this.longitude = 0;
    this.adressDepart = null;
    this.adressArrive = null;
    this.itineraireForm.reset();
    this.itineraireF['type'].setValue('LIBELLE');
  }

  onDeleteI(item: any, index: number): void {
    const itemIndex = this.itineraires.value.findIndex((itineraire: any) => itineraire.index === index);
    if (itemIndex > -1) {
      this.itineraires.removeAt(itemIndex);
    }
  }

  onCalculDistance(): void {
    this.distance = 0;
    this.itineraireF['distance'].setValue(null);
    
    if (!this.adressDepart || !this.adressArrive) return;
    
    const service = new google.maps.DistanceMatrixService();
    service.getDistanceMatrix({
      origins: [this.adressDepart],
      destinations: [this.adressArrive],
      travelMode: google.maps.TravelMode.DRIVING
    }, (response, status) => {
      if (status === 'OK' && response?.rows[0]?.elements[0]?.distance) {
        this.distance = response.rows[0].elements[0].distance.value / 1000;
        this.itineraireF['distance'].setValue(this.distance);
      }
    });
  }

  // ===== GESTION DE GOOGLE MAPS =====
  private initGoogleMapsAutocomplete(): void {
    if (!window.google) return;
    
    this.geoCoder = new google.maps.Geocoder();
    this.setCurrentLocation();
    this.setupMainAutocomplete();
    this.setupItineraireAutocomplete();
    this.setupLocaliteAutocomplete();
  }

  private setupMainAutocomplete(): void {
    if (this.searchElementRefA?.nativeElement) {
      this.setupCityAutocomplete(this.searchElementRefA.nativeElement, (place) => {
        this.adressDepart = place.formatted_address;
        this.f['pointD'].setValue(this.adressDepart);
        this.updateCoordinatesFromPlace(place);
      });
    }

    if (this.searchElementRefB?.nativeElement) {
      this.setupCityAutocomplete(this.searchElementRefB.nativeElement, (place) => {
        this.adressArrive = place.formatted_address;
        this.f['pointA'].setValue(this.adressArrive);
        this.updateCoordinatesFromPlace(place);
      });
    }
  }

  private setupItineraireAutocomplete(): void {
    if (this.searchElementRefDepart?.nativeElement) {
      this.setupCityAutocomplete(this.searchElementRefDepart.nativeElement, (place) => {
        this.adressDepart = place.formatted_address;
        this.itineraireF['depart'].setValue(this.adressDepart);
        this.updateItineraireCoordinates(place, 'depart');
        this.onCalculDistance();
      });
    }

    if (this.searchElementRefArrive?.nativeElement) {
      this.setupCityAutocomplete(this.searchElementRefArrive.nativeElement, (place) => {
        this.adressArrive = place.formatted_address;
        this.itineraireF['arrive'].setValue(this.adressArrive);
        this.updateItineraireCoordinates(place, 'arrive');
        this.onCalculDistance();
      });
    }
  }

  private setupLocaliteAutocomplete(): void {
    if (this.searchElementRefV?.nativeElement) {
      this.setupCityAutocomplete(this.searchElementRefV.nativeElement, (place) => {
        this.local['ville'].setValue(place.formatted_address);
        this.updateCoordinatesFromPlace(place);
      });
    }
  }

  private setupAutocomplete(element: HTMLElement, callback: (place: google.maps.places.PlaceResult) => void): void {
    // @ts-ignore
    const autocomplete = new google.maps.places.Autocomplete(element, { 
      types: ['(cities)'], // Pour cibler les villes/localités
      componentRestrictions: { country: 'ci' } // Limiter à la Côte d'Ivoire (optionnel)
    });
    
    autocomplete.addListener('place_changed', () => {
      this.ngZone.run(() => {
        const place = autocomplete.getPlace();
        if (place.geometry) {
          callback(place);
        }
      });
    });
  }

  private setupCityAutocomplete(element: HTMLElement, callback: (place: google.maps.places.PlaceResult) => void): void {
    //@ts-ignore
    const autocomplete = new google.maps.places.Autocomplete(element, { 
      types: ['(cities)'], // Villes uniquement
      componentRestrictions: { country: 'ci' }
    });
    
    autocomplete.addListener('place_changed', () => {
      this.ngZone.run(() => {
        const place = autocomplete.getPlace();
        if (place.geometry) {
          callback(place);
        }
      });
    });
  }

  private setupRegionAutocomplete(element: HTMLElement, callback: (place: google.maps.places.PlaceResult) => void): void {
    //@ts-ignore
    const autocomplete = new google.maps.places.Autocomplete(element, { 
      types: ['(regions)'], // Régions, départements, districts
      componentRestrictions: { country: 'ci' }
    });
    
    autocomplete.addListener('place_changed', () => {
      this.ngZone.run(() => {
        const place = autocomplete.getPlace();
        if (place.geometry) {
          callback(place);
        }
      });
    });
  }

  private updateCoordinatesFromPlace(place: google.maps.places.PlaceResult): void {
    if (place.geometry?.location) {
      this.latitude = place.geometry.location.lat();
      this.longitude = place.geometry.location.lng();
      this.zoom = 12;
    }
  }

  private updateItineraireCoordinates(place: google.maps.places.PlaceResult, type: 'depart' | 'arrive'): void {
    if (place.geometry?.location) {
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      
      if (type === 'depart') {
        this.itineraireF['departLat'].setValue(lat);
        this.itineraireF['departLng'].setValue(lng);
      } else {
        this.itineraireF['arriveLat'].setValue(lat);
        this.itineraireF['arriveLng'].setValue(lng);
      }
      
      this.zoom = 12;
    }
  }

  private setCurrentLocation(): void {
    if (!navigator.geolocation) return;
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.latitude = position.coords.latitude;
        this.longitude = position.coords.longitude;
        this.zoom = 8;
        this.reverseGeocode(this.latitude, this.longitude);
      },
      (error) => {
        console.error('Erreur de géolocalisation:', error);
      }
    );
  }

  private reverseGeocode(lat: number, lng: number): void {
    this.geoCoder.geocode({ location: { lat, lng } }, (results, status) => {
      if (status === 'OK' && results?.[0]) {
        this.zoom = 12;
        this.address = results[0].formatted_address;
      } else {
        this.showError('Aucun résultat trouvé');
      }
    });
  }

  // ===== GESTION DU FORMULAIRE D'ÉDITION =====
  private editForm(): void {
    this.isLoading = true;
    if (!this.edit) return;

    this.projetService.show(this.routeIdParam).subscribe({
      next: (data) => {
        const updateData = { ...data.data}

        this.loadEditData(updateData);
        this.patchFormData(updateData);
        this.loadEditRelatedData(updateData);
        this.title = this.edit ? `Modifier le projet: <span class="text-primary fw-bold">${updateData.numero}</span>` : "Ajouter un projet";
        
        this.fileContent = this.uploadService.onLoadFile(updateData?.file);
        this.file = this.fileContent.file;
        this.inFile = this.fileContent.inFile;
        this.filesContent = this.uploadService.onLoadFiles(updateData?.folder);
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;          
        this.isLoading = false;
      }
    })
  }

  private loadEditData(data: any): void {
    if (data.structure) {
      this.onLoadDepartement(data.direction?.uuid, "AGEROUTE");
    }
  }

  private patchFormData(data: any): void {
    // Formatage des dates
    data.dateD = DateHelperService.fromJsonDate(data.dateD);
    data.dateF = DateHelperService.fromJsonDate(data.dateF);
    data.dateRP = DateHelperService.fromJsonDate(data.dateRP);
    data.dateRD = DateHelperService.fromJsonDate(data.dateRD);
    data.dateAchevement = DateHelperService.fromJsonDate(data.dateAchevement);
    
    this.form.patchValue(data);
  }

  private loadEditRelatedData(data: any): void {
    // Sélections
    this.selectedFondation = data.fondation?.uuid || null;
    this.directionSelected = data.direction;
    this.responsableSelected = data.chef;
    this.responsableAssistantSelected = data.assistant;
    
    // Mise à jour des UUID
    this.updateFormUuids(data);
    
    // Chargement des collections
    this.loadEditCollections(data);
    
    // Chargement des fichiers
    this.loadEditFiles(data);
  }

  private updateFormUuids(data: any): void {
    this.f['chef'].setValue(data.chef?.uuid || null);
    this.f['groupe'].setValue(data.groupe?.uuid || null);
    this.f['direction'].setValue(data.direction?.uuid || null);
    this.f['assistant'].setValue(data.assistant?.uuid || null);
    this.f['departement'].setValue(data.departement?.uuid || null);
  }

  private loadEditCollections(data: any): void {
    this.loadEditMembres(data.membres);
    this.loadEditLocalisations(data.localisations);
    this.loadEditItineraires(data.itineraires);
  }

  private loadEditMembres(membres: any[]): void {
    if (!membres?.length) return;
    
    this.membres.clear();
    membres.forEach(membre => {
      this.membres.push(
        this.formBuilder.group({
          id: [membre.id],
          uuid: [membre.uuid],
          agentUuid: [membre.agent?.uuid || null],
          membre: [membre.agent?.nom || null],
          type: [membre.type],
          groupement: [membre.groupement],
          contact: [membre.agent?.contact || null, [Validators.required]],
          fonction: [membre.fonction, [Validators.required]],
        })
      );
    });
  }

  private loadEditLocalisations(localisations: any[]): void {
    if (!localisations?.length) return;
    
    this.localisations.clear();
    localisations.forEach(localisation => {
      this.localisations.push(
        this.formBuilder.group({
          id: [null],
          uuid: [localisation.uuid],
          ville: [localisation.ville],
          regionUuid: [localisation.region?.uuid],
          districtUuid: [localisation.district?.uuid],
          regionValue: [localisation.region?.libelle],
          departementUuid: [localisation.departement?.uuid],
          districtValue: [localisation.district?.libelle],
          departementValue: [localisation.departement?.libelle]
        })
      );
    });
  }

  private loadEditItineraires(itineraires: any[]): void {
    if (!itineraires?.length) return;
    
    this.itineraires.clear();
    itineraires.forEach(itineraire => {
      this.itineraires.push(
        this.formBuilder.group({
          uuid: [itineraire.uuid],
          id: [null],
          index: [this.index++],
          type: ['LIBELLE', [Validators.required]],
          libelle: [itineraire.libelle, [Validators.required]],
          departLat: [itineraire.departLat],
          departLng: [itineraire.departLng],
          arriveLat: [itineraire.arriveLat],
          arriveLng: [itineraire.arriveLng],
          depart: [itineraire.depart, [Validators.required]],
          arrive: [itineraire.arrive, [Validators.required]],
          distance: [itineraire.distance, [Validators.required]]
        })
      );
    });
  }

  private loadEditFiles(data: any): void {
    this.filesContent = this.uploadService.onLoadFiles(data.folder);
    this.files = this.filesContent.files;
    this.inFiles = this.filesContent.inFiles;
  }

  // ===== UTILITAIRES =====
  addFondation(term: string): any {
    return { uuid: term, libelle: term, tag: true };
  }

  goBack(data?): void {
    if (this.form.dirty && data) {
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
          this.location.back();
        } else if (result.dismiss === Swal.DismissReason.cancel) {
          swalWithBootstrapButtons.fire({
            title: "Annulé",
            text: "Vous êtes resté sur la page, vos modifications sont intactes.",
            icon: "info"
          });
        }
      });
    } else {
      this.location.back(); // quitte directement si le formulaire n’a pas été modifié
    }
  }

  private showError(message: string): void {
    this.toast.fire({
      icon: 'error',
      title: "Erreur",
      text: message,
      timer: 5000
    });
  }

  private showWarning(message: string): void {
    Swal.fire('Attention !', message, 'warning');
  }

  // ===== SOUMISSION DU FORMULAIRE =====
  onConfirm(): void {
    this.submitted = true;
    
    console.log('ddd',this.form.invalid)

    if (this.form.invalid) {
      this.showMissingFieldsAlert();
      return;
    }
    
    this.showConfirmationDialog();
  }

  private showMissingFieldsAlert(): void {
    const missingFields = this.getMissingRequiredFields();
    console.log('missingFields',missingFields)
    
    if (missingFields.length > 0) {
      const fieldsHtml = missingFields.map(field => `<li class="text-start">${field}</li>`).join('');
      
      Swal.fire({
        icon: 'warning',
        title: 'Champs obligatoires manquants',
        html: `
          <div class="text-start">
            <p class="mb-3">Veuillez remplir les champs suivants :</p>
            <ul class="list-unstyled text-danger">
              ${fieldsHtml}
            </ul>
          </div>
        `,
        confirmButtonText: 'OK',
        confirmButtonColor: '#dc3545',
        width: '500px'
      });
    }
  }

  private getMissingRequiredFields(): string[] {
    const missingFields: string[] = [];
    const fieldLabels = this.getFieldLabels();
    
    // Vérifier les champs principaux
    this.checkMainFormFields(missingFields, fieldLabels);
    
    // Vérifier les champs conditionnels
    this.checkConditionalFields(missingFields, fieldLabels);
    
    // Vérifier les FormArrays
    this.checkFormArrays(missingFields);
    
    // Vérifier les formulaires imbriqués
    this.checkNestedForms(missingFields);
    
    return missingFields;
  }

  private getFieldLabels(): { [key: string]: string } {
    return {
      'groupe': 'Groupe projet',
      'numero': 'Numéro du marché',
      'libelle': 'Libellé',
      'type': 'Type',
      'nouveau': 'Nouveau projet',
      'nature': 'Nature travaux',
      'hauteur': 'Hauteur (m)',
      'longueur': 'Longueur (ml)',
      'largeur': 'Largeur (ml)',
      'nbrTravee': 'Nombre de travées',
      'appuis': 'Appuis',
      'fondation': 'Type de fondation',
      'kilometrage': 'Linéaire prévu (Km)',
      'pointD': 'Point de départ',
      'pointA': 'Point d\'arrivée',
      'surface': 'Surface (m²)',
      'longitude': 'Longitude',
      'latitude': 'Latitude',
      'budget': 'Montant du marché',
      'dateD': 'Date début prévisionnelle',
      'dateF': 'Date fin prévisionnelle',
      'structure': 'Structure',
      'direction': 'Direction',
      'departement': 'Département',
      'commandeUrgente': 'Commande urgente',
      'visibilite': 'Visibilité du projet',
      'taxe': 'Taxes',
      'frequenceRapport': 'Fréquence des rapports',
      'objectif': 'Objectif du projet'
    };
  }

  private checkMainFormFields(missingFields: string[], fieldLabels: { [key: string]: string }): void {
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      if (control && control.invalid && control.hasError('required')) {
        if (fieldLabels[key]) {
          missingFields.push(fieldLabels[key]);
        }
      }
    });
  }

  private checkConditionalFields(missingFields: string[], fieldLabels: { [key: string]: string }): void {
    const typeValue = this.f['type'].value;
    const nouveauValue = this.f['nouveau'].value;
    const natureValue = this.f['nature'].value;
    const structureValue = this.f['structure'].value;
    
    // Champs spécifiques au type ROUTE
    if (typeValue === 'ROUTE') {
      this.checkRouteFields(missingFields, fieldLabels, natureValue);
    }
    
    // Champs spécifiques au type BATIMENT
    if (typeValue === 'BATIMENT') {
      this.checkBatimentFields(missingFields, fieldLabels);
    }
    
    // Champs spécifiques aux projets non nouveaux
    if (nouveauValue === 'NON') {
      this.checkExistingProjectFields(missingFields, fieldLabels);
    }
    
    // Champs spécifiques à la structure DEPARTEMENT
    if (structureValue === 'DEPARTEMENT') {
      this.checkDepartementFields(missingFields, fieldLabels);
    }
  }

  private checkRouteFields(missingFields: string[], fieldLabels: { [key: string]: string }, natureValue: string): void {
    const routeFields = ['nature', 'kilometrage', 'pointD', 'pointA'];
    
    routeFields.forEach(field => {
      const control = this.form.get(field);
      if (control && control.invalid && control.hasError('required')) {
        if (fieldLabels[field]) {
          missingFields.push(fieldLabels[field]);
        }
      }
    });
    
    // Champs spécifiques à la nature ART
    if (natureValue === 'ART') {
      const artFields = ['hauteur', 'longueur', 'largeur', 'nbrTravee', 'appuis', 'fondation'];
      
      artFields.forEach(field => {
        const control = this.form.get(field);
        if (control && control.invalid && control.hasError('required')) {
          if (fieldLabels[field]) {
            missingFields.push(fieldLabels[field]);
          }
        }
      });
    }
  }

  private checkBatimentFields(missingFields: string[], fieldLabels: { [key: string]: string }): void {
    const batimentFields = ['surface', 'longitude', 'latitude'];
    
    batimentFields.forEach(field => {
      const control = this.form.get(field);
      if (control && control.invalid && control.hasError('required')) {
        if (fieldLabels[field]) {
          missingFields.push(fieldLabels[field]);
        }
      }
    });
  }

  private checkExistingProjectFields(missingFields: string[], fieldLabels: { [key: string]: string }): void {
    // Vous pouvez ajouter ici des champs obligatoires pour les projets existants
    // Par exemple : dateAchevement, dateRP, dateRD si obligatoires
  }

  private checkDepartementFields(missingFields: string[], fieldLabels: { [key: string]: string }): void {
    const control = this.form.get('departement');
    if (control && control.invalid && control.hasError('required')) {
      missingFields.push('Département');
    }
  }

  private checkFormArrays(missingFields: string[]): void {
    // Vérifier si au moins une localisation est requise
    if (this.localisations.length === 0) {
      missingFields.push('Au moins une localisation');
    }
    
    // Vérifier les champs obligatoires dans les membres
    this.checkMembresArray(missingFields);
    
    // Vérifier les itinéraires pour les projets ROUTE
    if (this.f['type'].value === 'ROUTE') {
      this.checkItinerairesArray(missingFields);
    }
  }

  private checkMembresArray(missingFields: string[]): void {
    this.membres.controls.forEach((membre, index) => {
      const membreGroup = membre as FormGroup;
      const fonctionControl = membreGroup.get('fonction');
      const contactControl = membreGroup.get('contact');
      
      if (fonctionControl && fonctionControl.invalid && fonctionControl.hasError('required')) {
        missingFields.push(`Fonction du membre ${index + 1}`);
      }
      
      if (contactControl && contactControl.invalid && contactControl.hasError('required')) {
        missingFields.push(`Contact du membre ${index + 1}`);
      }
    });
  }

  private checkItinerairesArray(missingFields: string[]): void {
    this.itineraires.controls.forEach((itineraire, index) => {
      const itineraireGroup = itineraire as FormGroup;
      const libelleControl = itineraireGroup.get('libelle');
      const departControl = itineraireGroup.get('depart');
      const arriveControl = itineraireGroup.get('arrive');
      
      if (libelleControl && libelleControl.invalid && libelleControl.hasError('required')) {
        missingFields.push(`Nom de l'itinéraire ${index + 1}`);
      }
      
      if (departControl && departControl.invalid && departControl.hasError('required')) {
        missingFields.push(`Lieu de départ de l'itinéraire ${index + 1}`);
      }
      
      if (arriveControl && arriveControl.invalid && arriveControl.hasError('required')) {
        missingFields.push(`Lieu d'arrivée de l'itinéraire ${index + 1}`);
      }
    });
  }

  private checkNestedForms(missingFields: string[]): void {
    // Vérifier le formulaire d'itinéraire si en cours de saisie
    if (this.itineraireForm && this.itineraireForm.touched) {
      const itineraireLabels = {
        'type': 'Type d\'itinéraire',
        'libelle': 'Nom de l\'itinéraire',
        'depart': 'Lieu de départ',
        'arrive': 'Lieu d\'arrivée',
        'departLat': 'Latitude de départ',
        'departLng': 'Longitude de départ',
        'arriveLat': 'Latitude d\'arrivée',
        'arriveLng': 'Longitude d\'arrivée'
      };
      
      Object.keys(this.itineraireForm.controls).forEach(key => {
        const control = this.itineraireForm.get(key);
        if (control && control.invalid && control.hasError('required')) {
          if (itineraireLabels[key]) {
            missingFields.push(itineraireLabels[key]);
          }
        }
      });
    }
    
    // Vérifier le formulaire de localités si en cours de saisie
    if (this.localitesForm && this.localitesForm.touched) {
      const localiteLabels = {
        'ville': 'Ville',
        'districtValue': 'District'
      };
      
      Object.keys(this.localitesForm.controls).forEach(key => {
        const control = this.localitesForm.get(key);
        if (control && control.invalid && control.hasError('required')) {
          if (localiteLabels[key]) {
            missingFields.push(localiteLabels[key]);
          }
        }
      });
    }
  }

  private showConfirmationDialog(): void {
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

  private onSubmit(): void {
    this.loading = true;
    
    const formData = this.form.getRawValue();
    
    const files = this.uploadService.getDataFolderUpload();
    const file = this.uploadService.getDataFileUpload();
    const data = this.uploadService.onSaveFormData(formData, files, file);
    
    const sub = this.projetService.add(data).subscribe({
      next: (res) => {
        if (res.status === 'success') {
          this.handleSubmitSuccess(res.data);
        }
      },
      error: (error) => {
        this.handleSubmitError(error);
      }
    });
    
    this.unsubscribe.push(sub);
  }

  private handleSubmitSuccess(data: any): void {
    this.loading = false;
    this.goBack(data);
    
    const action = this.form.value.uuid ? 'PROJET_UPDATED' : 'PROJET_ADD';
    this.emitter.emit({ action, payload: data });
    this.emitter.stopLoading();
  }

  private handleSubmitError(error: any): void {
    this.submitted = false;
    this.loading = false;
    console.error('Erreur lors de la soumission:', error);
  }

  // ===== ACCESSEURS =====
  get f() { return this.form.controls; }
  get local() { return this.localitesForm.controls; }
  get itineraireF() { return this.itineraireForm.controls; }
  get membres() { return this.form.get('membres') as FormArray; }
  get itineraires() { return this.form.get('itineraires') as FormArray; }
  get localisations() { return this.form.get('localisations') as FormArray; }
}