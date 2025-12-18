import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

import Swal from 'sweetalert2';
import moment from 'moment';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import { Agent } from '@core/models/rh/agent';
import { Absence } from '@core/models/rh/absence';
import { GlobalComponent } from 'src/app/global-component';
import { AbsenceMotif } from '@core/models/rh/absence-motif';
import { AgentService } from '@core/services/rh/agent.service';
import { AbsenceService } from '@core/services/rh/absence.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { VehiculeService } from '@core/services/parc-auto/vehicule.service';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

defineLocale('fr', frLocale);

interface MissingField {
  fieldName: string;
  displayName: string;
  formGroupPath?: string;
  index?: number;
}

@Component({
  selector: 'app-absence-add',
  templateUrl: './absence-add.component.html',
  styleUrl: './absence-add.component.scss'
})
export class AbsenceAddComponent implements OnInit {
  // Propriétés pour les itinéraires (pour l'intégration avec le composant)
  itinerariesData: any[] = [];
  existingItineraries: any[] = [];

  form: FormGroup;
  user: any;
  agent: Agent;
  absence: Absence;
  motifs: AbsenceMotif[] = [];
  title: string = '';
  uuid: string = null;
  agentSelected: any;
  dateD: any;
  dateR: any;
  dateRE: any;

  edit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  showLoading: boolean = false;
  isLoadingHouse: boolean = false;
  isLoadingRental: boolean = false;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  modalRefData: any = { edit: false, absence: null };


  filesContent: any;
  files: any[] = [];
  inFiles: any[] = [];

  // Mapping des noms de champs pour l'affichage
  private fieldDisplayNames: { [key: string]: string } = {
    'demandeur': 'Demandeur',
    'agent': 'Agent concerné',
    'motif': 'Motif d\'absence',
    'dateD': 'Date de début',
    'heureD': 'Heure de début',
    'dateR': 'Date de retour',
    'heureR': 'Heure de retour',
    'autorisation': 'Autorisation de véhicule',
    'type': 'Type de véhicule',
    'nbV': 'Nombre de véhicules',
    'chauffeur': 'Chauffeur',
    'carburant': 'Carburant',
    'libelle': 'Libellé du véhicule',
    'categorie': 'Catégorie du véhicule',
    'vehicule': 'Véhicule',
    'description': 'Description',
    'distance': 'Distance totale',
    'distanceT': 'Distance avec majoration',
    'majoration': 'Majoration'
  };
  agents: Agent[];

  constructor(
    private modal: NgbActiveModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private agentService: AgentService,
    private absenceService: AbsenceService,
    private vehiculeService: VehiculeService,
    private tokenService: TokenStorageService,
    private uploadService: FolderUploadService,
    private absenceMotifService: AbsenceMotifService,
  ) {
    this.user = this.tokenService.getDataToken();
    this.getAbsenceMotifs();
    this.initForm();
    this.agentService.index().subscribe(res => { 
        if (res) { 
          this.agents = res;
        }
      });
  }

  ngOnInit(): void {
    this.edit = this.absenceService.edit ?? false;
    this.absence = this.absenceService.getAbsence() ?? null;
    this.uuid = this.absence ? this.absence.uuid : null;
    this.title = this.edit ? `Modifier la demande d'absence de : ${this.absence?.list?.nom}` : `Effectuer une demande d'absence`;
    if(this.edit ) {
      this.filesContent = this.uploadService.onLoadFiles(this.absence.folder)    
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;    
    }
    this.getAbsenceMotifs();
    this.getAgent();
  }

  ngAfterViewInit(): void {
    if (this.edit) {
      this.showLoading = true;
      this.absenceService.show(this.uuid).subscribe((res: any) => {
        if (res) {
          this.showLoading = false;
          this.absence = res;
          this.editForm();
        }
      }, error => { });
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      demandeur: [null, [Validators.required]],
      agent: [this.user.agent, [Validators.required]],
      motif: [null, [Validators.required]],
      dateD: [null, [Validators.required]],
      heureD: [null, [Validators.required]],
      dateR: [null, [Validators.required]],
      heureR: [null, [Validators.required]],
      prelevement: [null],
      carburant: ['NON'],
      autorisation: ['NON', [Validators.required]],
      type: ['PARC'],
      nbV: [1],
      chauffeur: ['NON'],
      description: [null],
      distance: [0],
      distanceT: [0],
      majoration: [0],
      vehicules: this.formBuilder.array([]),
      dateRE: [null, [Validators.required]]
    });

    // Gestion des validations conditionnelles pour l'autorisation de véhicule
    this.form.get('autorisation')?.valueChanges.subscribe(res => {
        if (res === "OUI") {
          // Ajouter les validateurs quand autorisation = OUI
          this.form.get('type')?.setValidators([Validators.required]);
          this.form.get('nbV')?.setValidators([Validators.required, Validators.min(1)]);
          this.form.get('chauffeur')?.setValidators([Validators.required]);
          this.form.get('carburant')?.setValidators([Validators.required]);          
        } else {
          // Supprimer les validateurs quand autorisation = NON
          this.form.get('type')?.clearValidators();
          this.form.get('nbV')?.clearValidators();
          this.form.get('chauffeur')?.clearValidators();
          this.form.get('carburant')?.clearValidators();
          
          // IMPORTANT: Réinitialiser les erreurs existantes
          this.form.get('type')?.setErrors(null);
          this.form.get('nbV')?.setErrors(null);
          this.form.get('chauffeur')?.setErrors(null);
          this.form.get('carburant')?.setErrors(null);
          this.form.get('vehicules')?.setErrors(null);
          
          // Réinitialiser les itinéraires quand l'autorisation est NON
          this.itinerariesData = [];
          this.form.patchValue({
            distance: 0,
            distanceT: 0,
            majoration: 0
          });
        }
        
        // Mettre à jour la validité de tous les champs concernés
        this.form.get('type')?.updateValueAndValidity();
        this.form.get('nbV')?.updateValueAndValidity();
        this.form.get('chauffeur')?.updateValueAndValidity();
        this.form.get('carburant')?.updateValueAndValidity();
        this.form.get('vehicules')?.updateValueAndValidity();
      });

  }

  editForm() {
    const data = { ...this.absence };
    
    console.log('data',data)
    data.dateD = DateHelperService.fromJsonDate(data.dateD);
    data.dateR = DateHelperService.fromJsonDate(data.dateR);
    data.heureD = DateHelperService.getFormatFrenchTime(data.heureD);
    data.heureR = DateHelperService.getFormatFrenchTime(data.heureR);
    data.dateRE = DateHelperService.fromJsonDate(data.dateRE);
    this.agentSelected = data.agent;
    this.form.patchValue(data);

    console.log('data',data)
    this.f['motif'].setValue(data.motif.uuid);
    this.f['agent'].setValue(data.agent.uuid);

    // Charger les véhicules
    const isCarburant = data.carburant === 'OUI';
    const isVehicule = data.type === 'SERVICE';
    data.options?.forEach((item: any, i: number) => {
      this.vehicules.push(
        this.formBuilder.group({
          id: [item.id],
          uuid: [item.uuid],
          libelle: [item.libelle, [Validators.required]],
          categorie: [item.categorie ? item.categorie.uuid : null, [Validators.required]],
          chauffeur: [item.chauffeur ? item.chauffeur.uuid : null],
          vehicule: isVehicule ? [item.vehicule ? item.vehicule.uuid : null, [Validators.required]] : [null],
          carburant: isCarburant ? [item.carburant ? item.carburant.uuid : null, [Validators.required]] : [null],
          vehiTitle: [item.vehicule ? item.vehicule.title : null],
          vehiDetail: [item.vehicule ? item.vehicule.detail : null],
          carbTitle: [item.carburant ? item.carburant.title : null],
          carbDetail: [item.carburant ? item.carburant.detail : null],
          catTitle: [item.categorie ? item.categorie.title : null],
          catDetail: [item.categorie ? item.categorie.detail : null],
          chauTitle: [item.chauffeur ? item.chauffeur.title : 'CHAUFFEUR ' + (i + 1)],
          chauDetail: [item.chauffeur ? item.chauffeur.detail : null]
        })
      );
    });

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

    // Charger les fichiers
  }

  lengthValidator(minLength: number) {
    return (formArray: FormArray) => {
      return formArray.length >= minLength ? null : { minLength: true };
    };
  }

  /**
   * Fonction pour lister tous les champs obligatoires non renseignés
   * @returns Array<MissingField> - Liste des champs manquants
   */
  getMissingRequiredFields(): MissingField[] {
    const missingFields: MissingField[] = [];

    // Fonction récursive pour parcourir le formulaire
    const checkFormGroup = (formGroup: FormGroup, path: string = '') => {
      Object.keys(formGroup.controls).forEach(key => {
        const control = formGroup.get(key);
        const fullPath = path ? `${path}.${key}` : key;

        if (control instanceof FormGroup) {
          // Récursion pour les sous-groupes
          checkFormGroup(control, fullPath);
        } else if (control instanceof FormArray) {
          // Vérifier les FormArray
          control.controls.forEach((arrayControl, index) => {
            if (arrayControl instanceof FormGroup) {
              checkFormGroup(arrayControl, `${fullPath}[${index}]`);
            } else if (arrayControl.hasError('required')) {
              missingFields.push({
                fieldName: key,
                displayName: this.getFieldDisplayName(key, index),
                formGroupPath: fullPath,
                index: index
              });
            }
          });
          
          // Vérifier si le FormArray lui-même a des erreurs de validation
          if (control.hasError('minLength')) {
            missingFields.push({
              fieldName: key,
              displayName: this.getFieldDisplayName(key),
              formGroupPath: fullPath
            });
          }
        } else if (control?.hasError('required')) {
          // Champ simple requis mais vide
          missingFields.push({
            fieldName: key,
            displayName: this.getFieldDisplayName(key),
            formGroupPath: fullPath
          });
        } else if (control?.hasError('min')) {
          // Champ avec valeur minimum non respectée
          missingFields.push({
            fieldName: key,
            displayName: `${this.getFieldDisplayName(key)} (valeur minimum non respectée)`,
            formGroupPath: fullPath
          });
        }
      });
    };

    // Commencer l'analyse depuis le formulaire principal
    checkFormGroup(this.form);

    return missingFields;
  }

  /**
   * Obtenir le nom d'affichage d'un champ
   */
  private getFieldDisplayName(fieldName: string, index?: number): string {
    let displayName = this.fieldDisplayNames[fieldName] || fieldName;
    
    if (index !== undefined) {
      displayName += ` (élément ${index + 1})`;
    }
    
    return displayName;
  }

  /**
   * Afficher les champs manquants dans une alerte
   */
  showMissingFieldsAlert(): void {
    const missingFields = this.getMissingRequiredFields();
    const fieldsList = missingFields.map(field => `• ${field.displayName}`).join('\n');    
    Swal.fire({
      title: 'Champs obligatoires manquants',
      html: `<div style="text-align: left;">Les champs suivants sont obligatoires :<br><br>${fieldsList.replace(/\n/g, '<br>')}</div>`,
      icon: 'warning',
      confirmButtonText: 'OK'
    });
  }

  /**
   * Valider le formulaire et afficher les erreurs si nécessaire
   */
  validateForm(): boolean {
    // Marquer tous les champs comme touchés pour afficher les erreurs
    console.log('invalide', this.form)
    console.log('jsjs',this.form.invalid)

    if (this.form.invalid) {
      this.showMissingFieldsAlert();
      return false;
    }
    
    return true;
  }


  getAbsenceMotifs() {
    this.absenceMotifService.index().subscribe(res => {
      console.log('res',res)
      if (res) { this.motifs = res; }      
    }, error => { });
  }

  getAgent() {
    this.agentService.show(this.user.agent).subscribe(res => {
      if (res) { this.agent = res; }
    });
  }

  onSelectDemandeur($event: any) {
    const value = $event.target.value;

    console.log('value',value)
    console.log('(this.user.agent',this.user.agent)
    if (value === 'LUI-MEME') {
      this.f['agent'].setValue(this.user.agent);
      this.getAgent();
      this.onSelectAutorisation();
    } else {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    }
  }

  setAgentUuid(uuid: string) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadAgent(uuid);
    } else {
      this.f['agent'].setValue(null);
    }
  }

  onLoadAgent(uuid: string) {
    if (!this.agent) {
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          if (res.contrat) {
            this.f['agent'].setValue(uuid);
            this.agent = res;
            this.onSelectAutorisation();
          } else {
            this.agentSelected = null;
            this.f['agent'].setValue(null);
            Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
            );
          }
        }
      });
    }
  }

  onSelectAutorisation() {
    this.vehicules.controls = [];
    if (this.f['autorisation'].value === 'OUI') {
      const isCarburant = this.f['carburant'].value === 'OUI';
      if (this.f['nbV'].value > 0) {
        if (this.f['type'].value === 'PARC') {
          for (let i = 0; i < this.f['nbV'].value; i++) {
            this.vehicules.push(
              this.formBuilder.group({
                id: [null],
                uuid: [null],
                libelle: ['VEHICULE ' + (i + 1), [Validators.required]],
                categorie: [null, [Validators.required]],
                chauffeur: [null],
                vehicule: [null],
                carburant: isCarburant ? [null, [Validators.required]] : [null],
                categorieH: [null],
                vehiTitle: [null],
                vehiDetail: [null],
                carbTitle: [null],
                carbDetail: [null],
                catTitle: [null],
                catDetail: [null],
                chauTitle: ['CHAUFFEUR ' + (i + 1)],
                chauDetail: [null]
              })
            );
          }
        } else if (this.f['type'].value === 'SERVICE') {
          if (this.agent) {
            const vehicule = this.agent.vehicule ? this.agent.vehicule : null;
            const chauffeur = this.agent.vehicule && this.agent.vehicule.chauffeur ? this.agent.vehicule.chauffeur : null;
            const carburant = this.agent.vehicule && this.agent.vehicule.carburant ? this.agent.vehicule.carburant : null;
            const categorie = this.agent.vehicule && this.agent.vehicule.categorie ? this.agent.vehicule.categorie : null;
            for (let i = 0; i < this.f['nbV'].value; i++) {
              this.vehicules.push(
                this.formBuilder.group({
                  id: [null],
                  uuid: [null],
                  libelle: ['VEHICULE ' + (i + 1), [Validators.required]],
                  categorie: [i === 0 ? (categorie ? categorie.uuid : null) : null],
                  chauffeur: [i === 0 ? (chauffeur ? chauffeur.uuid : null) : null],
                  vehicule: [i === 0 ? (vehicule ? vehicule.uuid : null) : null, [Validators.required]],
                  carburant: isCarburant ? [i === 0 ? (carburant ? carburant.uuid : null) : null, [Validators.required]] : [null],
                  vehiTitle: [i === 0 ? (vehicule ? vehicule.title : null) : null],
                  vehiDetail: [i === 0 ? (vehicule ? vehicule.detail : null) : null],
                  carbTitle: [i === 0 ? (carburant ? carburant.title : null) : null],
                  carbDetail: [i === 0 ? (carburant ? carburant.detail : null) : null],
                  catTitle: [i === 0 ? (categorie ? categorie.title : null) : null],
                  catDetail: [i === 0 ? (categorie ? categorie.detail : null) : null],
                  chauTitle: [i === 0 ? (chauffeur ? chauffeur.title : 'CHAUFFEUR') : 'CHAUFFEUR' + (i + 1)],
                  chauDetail: [i === 0 ? (chauffeur ? chauffeur.detail : 'CHAUFFEUR') : null]
                })
              );
            }
          }
        }
      }
    }
  }

  setVehiculeUuid(uuid: string, item:any) {
    if (uuid) {
      this.onLoadVehicule(uuid, item);
      item.get('vehicule')?.setValue(uuid);
    } else {
      item.get('vehicule')?.setValue(null);
      item.get('chauffeur')?.setValue(null);
      item.get('carburant')?.setValue(null);
      item.get('catTitle')?.setValue(null);
      item.get('catDetail')?.setValue(null);
      item.get('chauTitle')?.setValue(null);
      item.get('chauDetail')?.setValue(null);
    }
  }

  onLoadVehicule(uuid: string, item:any) {
    this.vehiculeService.show(uuid).subscribe(res => {
      if (res) {
        item.get('vehicule')?.setValue(uuid);
        item.get('chauffeur')?.setValue(res.chauffeur ? res.chauffeur.uuid : null);
        item.get('carburant')?.setValue(res.carburant ? res.carburant.uuid : null);
        item.get('catTitle')?.setValue(res.carburant ? res.carburant.title : null);
        item.get('catDetail')?.setValue(res.carburant ? res.carburant.detail : null);
        item.get('chauTitle')?.setValue(res.carburant ? res.chauffeur.title : null);
        item.get('chauDetail')?.setValue(res.carburant ? res.chauffeur.detail : null);
      }
    });
  }

  setCategorieUuid(uuid: string, item:any) {
    if (uuid) {
      item.get('categorie')?.setValue(uuid);
    } else {
      item.get('categorie')?.setValue(null);
    }
  }

  setCarburantUuid(uuid: string, item: any) {
    if (uuid) {
      item.get('carburant')?.setValue(uuid);
    } else {
      item.get('carburant')?.setValue(null);
    }
  }

  setChauffeurUuid(uuid: string, item: any) {
    if (uuid) {
      item.get('chauffeur')?.setValue(uuid);
    } else {
      item.get('chauffeur')?.setValue(null);
    }
  }

  onSelectDate() {
    if (this.f['dateD'].value && this.f['dateR'].value) {
      const compare = DateHelperService.compareNgbDateStruct(this.f['dateD'].value, this.f['dateR'].value);
      if (!compare && this.f['dateD'].value && this.f['dateR'].value) {
        Swal.fire(
          'Attention !',
          'La date de début ne peut être supérieur à la date de fin !',
          'warning'
        );
        this.form.get('dateR')?.reset();
      }
    }
  }

  onChangeTime() {
    const dateD = this.f['dateD'].value;
    const dateR = this.f['dateR'].value;
    const heureD = this.f['heureD'].value;
    const heureR = this.f['heureR'].value;

    if (!heureD || !heureR) {
      return false;
    }
    const debut = moment(dateD + heureD, 'YYYY-MM-DD HH:mm:ss');
    const fin = moment(dateR + heureR, 'YYYY-MM-DD HH:mm:ss');
    if (fin.isBefore(debut)) {
      Swal.fire(
        'Attention !',
        'L\'heure de début ne peut être supérieure à l\'heure de retour !',
        'warning'
      );
      this.form.get('heureR')?.reset();
      return false;
    }
    return true;
  }

  // Méthode pour recevoir les changements d'itinéraires du composant enfant
  onItinerariesChange(event: any) {
    const { itineraries, totalDistance, totalDistanceWithMajoration } = event;
    
    // Mettre à jour les FormControls du formulaire principal
    this.form.patchValue({
      distance: totalDistance,
      distanceT: totalDistanceWithMajoration
    });
    
    // Stocker les itinéraires pour la sauvegarde
    this.itinerariesData = itineraries;
    
    console.log('Itinéraires mis à jour:', {
      count: itineraries.length,
      totalDistance,
      totalDistanceWithMajoration:
      itineraries
    });
  }

  onClose(event?: any) {
    this.modal.dismiss('Close');
  }

  onConfirm() {
    this.submitted = true;
    if (!this.validateForm()) {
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
    let verif = false;
    this.submitted = true;    
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    if (this.form.valid && !verif) {
      const form = this.form.value;
      const formWithItineraries = {...form, itineraires: this.itinerariesData};
      
      // Gestion des fichiers
      const files = this.uploadService.getDataFolderUpload();
      const file = this.uploadService.getDataFileUpload();
      const data = this.uploadService.onSaveFormData(formWithItineraries, files, file);

      this.absenceService.add(data).subscribe({
        next: (res) => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);            
            this.loading = false;
             this.emitter.emit({action: 'ABSENCE_ADD', payload: res.data});            
            this.modal.close('new');
            Swal.fire('Succès!', 'Demande d\'absence enregistrée avec succès', 'success');
          }
          this.emitter.stopLoading();
            
        },error: (error) => {
          this.loading = false;
          this.submitted = false;
          this.emitter.stopLoading();
          Swal.fire(
            'Erreur!', 
            'Une erreur est survenue lors de l\'enregistrement', 
            'error'
          );
        },
      }
      );
    } else {
      if (!verif) {
        this.showMissingFieldsAlert();
      }
      return;
    }
  }

  get f() { return this.form.controls; }
  get vehicules() { return this.form.get('vehicules') as FormArray; }
}