import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { GlobalComponent } from 'src/app/global-component';
import { AlerteZone, Entreprise, ZoneIndustrielle } from '@core/models/alerte-zone/alerte-zone';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { ZoneIndustrielleService } from '@core/services/zone-industrielle/zone-industrielle.service';

@Component({
  selector: 'app-alerte-zone-add',
  templateUrl: './alerte-zone-add.component.html',
  styleUrls: ['./alerte-zone-add.component.scss']
})
export class AlerteZoneAddComponent implements OnInit {
  title: string = '';
  loading: boolean = false;
  isLoading: boolean = false;
  alerteZone: AlerteZone;
  alertes: Array<AlerteZone> = [];
  validation = GlobalComponent.validation;
  zones: Array<ZoneIndustrielle> = [];
  entreprises: Array<Entreprise> = [];
  zone: ZoneIndustrielle;
  entreprise: Entreprise;
  form: FormGroup;
  zoneSelected: any;
  entrepriseSelected: any;
  edit: boolean = false;
  submit: boolean = false;
  
  // Données affichées automatiquement
  entrepriseNom: string = '';
  zoneSecteur: string = '';
  entrepriseContact: string = '';
  zoneAdresse: string = '';
  
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  // Options pour les dropdowns
  niveauGraviteRow = [
    { label: 'MINEUR', value: 'Mineur' },
    { label: 'MODÉRÉ', value: 'Modéré' },
    { label: 'GRAVE', value: 'Grave' },
    { label: 'CRITIQUE', value: 'Critique' }
  ];

  etatRow = [
    { label: 'EN ATTENTE', value: 'En attente' },
    { label: 'EN COURS', value: 'En cours' }
  ];

  actionsImmediatesOptions = [
    { label: 'Évacuation', value: 'evacuation', checked: false },
    { label: 'Pompiers', value: 'pompiers', checked: false },
    { label: 'Police', value: 'police', checked: false },
    { label: 'SAMU', value: 'samu', checked: false },
    { label: 'Maintenance', value: 'maintenance', checked: false },
    { label: 'Sécurité', value: 'securite', checked: false },
    { label: 'Coupure électrique', value: 'coupure_electrique', checked: false },
    { label: 'Confinement zone', value: 'confinement', checked: false }
  ];

  piecesJustificatives = [
    { label: 'Photos de l\'incident' },
    { label: 'Rapport d\'intervention' },
    { label: 'Témoignages' },
    { label: 'Documents techniques' }
  ];

  constructor(
    public activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private alerteZoneService: AlerteZoneService,
    private zoneIndustrielleService: ZoneIndustrielleService,
    private entrepriseService: FournisseurService,
    private localeService: BsLocaleService,
    private uploadService: FolderUploadService
  ) {
    this.localeService.use('fr');
    this.edit = this.alerteZoneService.edit;
    this.alerteZone = this.alerteZoneService.getAlerteZone();
    this.title = (!this.edit) 
      ? 'Créer une nouvelle alerte' 
      : 'Modifier l\'alerte ' + this.alerteZone?.code;
    this.newForm();
  }

  ngOnInit(): void {
    //this.loadZones();
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required, Validators.minLength(3)]],
      niveau_gravite: ['Mineur', [Validators.required]],
      etat: ['En attente'],
      description: [null, [Validators.required, Validators.minLength(10)]],
      zone: [null, [Validators.required]],
      entreprise: [null],
      lat: [null, [Validators.min(-90), Validators.max(90)]],
      lng: [null, [Validators.min(-180), Validators.max(180)]],
      contact_sur_site: [null, [Validators.pattern('^[0-9+\\-\\s()]+$')]],
      actions_immediates: [[]],
      date_incident: [new Date().toISOString().split('T')[0]],
      heure_incident: [new Date().toTimeString().split(' ')[0].substring(0, 5)]
    });
  }

  loadZones() {
    this.zoneIndustrielleService.index().subscribe(res => {
      this.zones = res;
    });
  }

  setZoneUuid(uuid) {
    this.entrepriseNom = '';
    this.zoneSecteur = '';
    this.zoneAdresse = '';
    this.entreprises = [];
    
    if (uuid) {
      this.f['zone'].setValue(uuid);
      this.onLoadZone(uuid);
      this.loadEntreprisesByZone(uuid);
    } else {
      this.f['zone'].setValue(null);
      this.f['entreprise'].setValue(null);
    }
  }

  setEntrepriseUuid(uuid) {
    this.entrepriseNom = '';
    this.entrepriseContact = '';
    
    if (uuid) {
      this.f['entreprise'].setValue(uuid);
      this.onLoadEntreprise(uuid);
    } else {
      this.f['entreprise'].setValue(null);
    }
  }

  onLoadZone(uuid) {
    this.zoneIndustrielleService.show(uuid).subscribe((res: any) => {
      if (res) {
        this.zoneSecteur = res.data.description || 'Zone industrielle';
        this.zoneAdresse = res.data.adresse || 'Abidjan, Côte d\'Ivoire';
        this.zone = res.data;
        
        // Pré-remplir les coordonnées si disponibles
        if (res.data.lat && res.data.lng) {
          this.f['lat'].setValue(res.data.lat);
          this.f['lng'].setValue(res.data.lng);
        }
      }
    });
  }

  onLoadEntreprise(uuid) {
    this.entrepriseService.show(uuid).subscribe((res: any) => {
      if (res) {
        this.entrepriseNom = res.data.raison_sociale;
        this.entrepriseContact = res.data.contact_urgence || res.data.telephone;
        this.entreprise = res.data;
      }
    });
  }

  loadEntreprisesByZone(zoneUuid) {
    // this.entrepriseService.getByZone(zoneUuid).subscribe(res => {
    //   this.entreprises = res;
    // });
  }

  onActionImmediateChange(action: any, event: any) {
    const actionsArray = this.f['actions_immediates'].value || [];
    
    if (event.target.checked) {
      if (!actionsArray.includes(action.value)) {
        actionsArray.push(action.value);
      }
    } else {
      const index = actionsArray.indexOf(action.value);
      if (index > -1) {
        actionsArray.splice(index, 1);
      }
    }
    
    this.f['actions_immediates'].setValue(actionsArray);
  }

  getCurrentLocation() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          this.f['lat'].setValue(position.coords.latitude);
          this.f['lng'].setValue(position.coords.longitude);
        },
        (error) => {
          console.error('Erreur de géolocalisation:', error);
        }
      );
    }
  }

  editForm() {
    if (this.edit) {
      const data = { ...this.alerteZoneService.getAlerteZone() };
      
      // Chargement des données de l'alerte existante
      if (data.zone) {
        this.zoneSelected = data.zone;
        this.zoneSecteur = data.zone.description || 'Zone industrielle';
        this.zoneAdresse = data.zone.adresse || 'Abidjan, Côte d\'Ivoire';
        this.loadEntreprisesByZone(data.zone.uuid);
      }
      
      if (data.entreprise) {
        this.entrepriseSelected = data.entreprise;
        this.entrepriseNom = data.entreprise.nom;
        this.entrepriseContact = data.entreprise.contact_urgence || data.entreprise.telephone;
      }

      // Formatage des données pour le formulaire
      this.form.patchValue({
        uuid: data.uuid,
        libelle: data.libelle,
        niveau_gravite: data.niveau_gravite,
        etat: data.etat,
        description: data.description,
        lat: data.lat,
        lng: data.lng,
      });

      this.f['zone'].setValue(data.zone?.uuid);
      this.f['entreprise'].setValue(data.entreprise?.uuid);

      // Chargement des fichiers existants
      if (data.folder) {
        this.filesContent = this.uploadService.onLoadFiles(data.folder);
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;
      }
    }
  }

  onSubmit() {
    this.submit = true;
    
    if (this.form.valid) {
      const data = this.form.value;
      
      // Validation côté client des coordonnées GPS
      if (data.lat && data.lng) {
        if (data.lat < -90 || data.lat > 90 || data.lng < -180 || data.lng > 180) {
          alert('Coordonnées GPS invalides');
          return;
        }
      }

      // Préparation des données
      const alerteData = {
        ...data,
        actions_immediates: data.actions_immediates || []
      };

      const files = this.uploadService.getDataFolderUpload();
      const form = this.uploadService.onSaveFormData(alerteData, files, null);

      this.loading = true;
      this.alerteZoneService.add(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.activeModal.close('ferme');
            
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'ALERTE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'ALERTE_ADD', payload: res.data });
            }
            
            // Notification de succès
            if (res.data.niveau_gravite === 'Critique') {
              this.emitter.emit({ 
                action: 'ALERTE_CRITIQUE_CREATED', 
                payload: { 
                  alerte: res.data,
                  message: `Alerte critique créée: ${res.data.libelle}`
                }
              });
            }
          }
          this.loading = false;
          this.emitter.stopLoading();
        },
        error => {
          this.loading = false;
          console.error('Erreur lors de la création de l\'alerte:', error);
        }
      );
    } else {
      // Affichage des erreurs de validation
      Object.keys(this.form.controls).forEach(key => {
        const control = this.form.get(key);
        if (control && control.invalid) {
          control.markAsTouched();
        }
      });
      return;
    }
  }

  close() {
    this.form.reset();
    this.activeModal.dismiss('Cancel');
  }

  resetForm() {
    this.form.reset();
    this.newForm();
    this.entrepriseNom = '';
    this.zoneSecteur = '';
    this.entrepriseContact = '';
    this.zoneAdresse = '';
    this.actionsImmediatesOptions.forEach(option => {
      option.checked = false;
    });
  }

  get f() { 
    return this.form.controls; 
  }

  // Validation personnalisée pour les coordonnées d'Abidjan
  isInAbidjanArea(lat: number, lng: number): boolean {
    // Coordonnées approximatives d'Abidjan
    const abidjanBounds = {
      north: 5.45,
      south: 5.15,
      east: -3.85,
      west: -4.25
    };
    
    return lat >= abidjanBounds.south && 
           lat <= abidjanBounds.north && 
           lng >= abidjanBounds.west && 
           lng <= abidjanBounds.east;
  }

  // Validation des coordonnées avec suggestion
  validateCoordinates() {
    const lat = this.f['lat'].value;
    const lng = this.f['lng'].value;
    
    if (lat && lng && !this.isInAbidjanArea(lat, lng)) {
      return 'Les coordonnées semblent être en dehors de la région d\'Abidjan. Voulez-vous continuer ?';
    }
    return null;
  }

  // Prévisualisation de la localisation
  previewLocation() {
    const lat = this.f['lat'].value;
    const lng = this.f['lng'].value;
    
    if (lat && lng) {
      const url = `https://www.google.com/maps?q=${lat},${lng}`;
      window.open(url, '_blank');
    }else{
       const url = `https://www.google.com/maps`;
      window.open(url, '_blank');
    }
  }
}