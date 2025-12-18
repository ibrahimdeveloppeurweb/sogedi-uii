import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

import Swal from 'sweetalert2';
import moment from 'moment';
import { defineLocale, frLocale } from 'ngx-bootstrap/chronos';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Agent } from '@core/models/rh/agent';
import { GlobalComponent } from 'src/app/global-component';
import { AgentService } from '@core/services/rh/agent.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { AttestationService } from '@core/services/rh/attestation.service';
import { Attestation } from '@core/models/rh/attestation';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AbsenceMotif } from '@core/models/rh/absence-motif';
import { AbsenceMotifService } from '@core/services/rh/absence-motif.service';
import { JourFerieService } from '@core/services/setting/jour-ferie.service copy';
import { JourFerie } from '@core/models/setting/jour-ferie';


interface MissingField {
  fieldName: string;
  displayName: string;
  formGroupPath?: string;
  index?: number;
}

interface PosteOccupe {
  intitule: string;
  dateDebut: string;
  dateFin?: string;
  estActuel?: boolean;
}

interface CongeMaterniteInfo {
  joursCalcules: number;    // Nombre total de jours calendaires
  joursTotal: number;       // Même chose (pour compatibilité)
  weekendsExclus: number;   // Nombre de weekends INCLUS (nom gardé pour compatibilité)
  joursFerias: number;      // Nombre de jours fériés INCLUS
}

@Component({
  selector: 'app-attestation-add',
  templateUrl: './attestation-add.component.html',
  styleUrl: './attestation-add.component.scss'
})
export class AttestationAddComponent implements OnInit {
  // Propriétés pour les itinéraires (pour l'intégration avec le composant)
  itinerariesData: any[] = [];
  existingItineraries: any[] = [];

  // Constante pour le nombre de jours de congé de maternité (non modifiable)
  private readonly CONGE_MATERNITE_JOURS_DEFAULT = 98;

  form: FormGroup;
  user: any;
  agent: Agent;
  attestation: Attestation;
  title: string = '';
  uuid: string = null;
  agentSelected: any;

  edit: boolean = false;
  loading: boolean = false;
  submitted: boolean = false;
  showLoading: boolean = false;
  isLoadingHouse: boolean = false;
  isLoadingRental: boolean = false;
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  modalRefData: any = { edit: false, attestation: null };

  filesContent: any;
  files: any[] = [];
  inFiles: any[] = [];
  motifs: AbsenceMotif[] = [];

  // Informations pour le calcul du congé de maternité
  congeMaterniteInfo: CongeMaterniteInfo = {
    joursCalcules: 0,
    joursTotal: 0,
    weekendsExclus: 0,
    joursFerias: 0
  };

  // Liste des jours fériés au format { [key: string]: string }
  private joursFerias: { [key: string]: string } = {};

  typeAttestation = [
    {label: "ATTESTATION CONGE DE MATERNITE", value: "ATTESTATION CONGE DE MATERNITE"},
    {label: "ATTESTATION DE PRISE DE SERVICE", value: "ATTESTATION DE PRISE DE SERVICE"}
  ];

  // Mapping des noms de champs pour l'affichage
  private fieldDisplayNames: { [key: string]: string } = {
    'demandeur': 'Demandeur',
    'agent': 'Agent concerné',
    'motif': 'Motif de la demande',
    'libelle': 'Libellé',
    'type': 'Type d\'attestation',
    'datePriseService': 'Date de prise de service',
    'postesOccupes': 'Postes occupés',
    'intitule': 'Intitulé du poste',
    'dateDebut': 'Date de début',
    'dateFin': 'Date de fin',
    'nombreJoursConge': 'Nombre de jours de congé',
    'dateDebutConge': 'Date de début du congé',
    'dateFinConge': 'Date de fin du congé'
  };
  agents: Agent[];

  // Propriété pour la date d'aujourd'hui (utilisée dans le template)
  get todayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  // Getter pour afficher le nombre de jours de congé de maternité
  get congeMaterniteJoursDefault(): number {
    return this.CONGE_MATERNITE_JOURS_DEFAULT;
  }

  constructor(
    private modal: NgbActiveModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private agentService: AgentService,
    private tokenService: TokenStorageService,
    private attestationService: AttestationService,
    private uploadService: FolderUploadService,
    private absenceMotifService: AbsenceMotifService,
    private jourFerieService: JourFerieService,
  ) {
    this.user = this.tokenService.getDataToken();
    this.initForm();
     this.agentService.index().subscribe(res => { 
        if (res) { 
          this.agents = res;
        }
      });
    
    // Charger les jours fériés depuis le service
    this.jourFerieService.index().subscribe(res => { 
      if (res) { 
        // Convertir le tableau JourFerie[] vers le format { [key: string]: string }
        this.joursFerias = {};
        
        res.forEach(jourFerie => {
          const date = new Date(jourFerie.date);
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          const key = `${month}-${day}`;
          
          // Utiliser le libellé du jour férié ou un nom par défaut
          this.joursFerias[key] = jourFerie.libelle ||  'Jour férié';
        });
        
        console.log('Jours fériés chargés:', this.joursFerias);
      }
    });
  }

  ngOnInit(): void {
    this.edit = this.attestationService.edit ?? false;
    this.attestation = this.attestationService.getAttestation() ?? null;
    this.uuid = this.attestation ? this.attestation.uuid : null;
    
    this.title = this.edit ? `Modifier la demande d'attestation de : ${this.attestation?.type}` : `Effectuer une demande d'attestation`;

    this.getAgent();
  }

  ngAfterViewInit(): void {
    if (this.edit) {
      this.showLoading = true;
      this.attestationService.show(this.uuid).subscribe((res: any) => {
        if (res) {
          this.showLoading = false;
          this.attestation = res;
          this.editForm();
        }
      }, error => { 
        this.showLoading = false;
      });
    }
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      demandeur: [null, [Validators.required]],
      agent: [this.user.agent, [Validators.required]],
      type: [null, [Validators.required]],
      motiType: [null],
      motif: [null, [Validators.required]],
      // Champs spécifiques pour ATTESTATION DE PRISE DE SERVICE
      datePriseService: [null],
      postesOccupes: this.formBuilder.array([]),
      // Champs spécifiques pour ATTESTATION CONGE DE MATERNITE
      nombreJoursConge: [null],
      dateDebutConge: [null],
      dateFinConge: [null]
    });
  }

  /**
   * Formater une date pour l'affichage
   */
  formatDate(dateString: string): string {
    if (!dateString) return '';
    return moment(dateString).format('DD/MM/YYYY');
  }

  /**
   * Calculer le nombre de jours calendaires entre deux dates (MODIFIÉ)
   * Inclut TOUS les jours (weekends et fériés compris)
   */
  private calculateCalendarDays(startDate: Date, endDate: Date): CongeMaterniteInfo {
    let current = new Date(startDate);
    let end = new Date(endDate);
    let totalDays = 0;
    let weekendsIncluded = 0;
    let holidaysIncluded = 0;

    while (current <= end) {
      totalDays++;
      
      // Compter les week-ends (mais ne pas les exclure)
      const dayOfWeek = current.getDay();
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        weekendsIncluded++;
      }
      
      // Compter les jours fériés (mais ne pas les exclure)
      if (this.isHoliday(current)) {
        holidaysIncluded++;
      }
      
      current.setDate(current.getDate() + 1);
    }

    return {
      joursCalcules: totalDays, // Tous les jours calendaires
      joursTotal: totalDays,     // Même chose
      weekendsExclus: weekendsIncluded,  // Renommé pour clarifier
      joursFerias: holidaysIncluded      // Inclus dans le calcul
    };
  }

  /**
   * Vérifier si une date est un jour férié
   */
  private isHoliday(date: Date): boolean {
    const monthDay = String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
    return !!this.joursFerias[monthDay];
  }

  /**
   * Calculer la date de fin basée sur le nombre de jours calendaires (MODIFIÉ)
   * Compte TOUS les jours (y compris weekends et fériés)
   */
  private calculateEndDateFromCalendarDays(startDate: Date, calendarDaysNeeded: number): Date {
    const current = new Date(startDate);
    
    // Simplement ajouter le nombre de jours calendaires - 1 (car on compte le premier jour)
    current.setDate(current.getDate() + calendarDaysNeeded - 1);
    
    return current;
  }

  /**
   * Gérer le changement de la date de début de congé
   */
  onDateDebutCongeChange(): void {
    this.calculateCongeMaternite();
  }

  /**
   * Calculer automatiquement les informations du congé de maternité (MODIFIÉ)
   * Utilise les jours calendaires (98 jours incluant weekends et fériés)
   */
  private calculateCongeMaternite(): void {
    const nombreJours = this.CONGE_MATERNITE_JOURS_DEFAULT;
    const dateDebut = this.f['dateDebutConge'].value;

    if (!dateDebut) {
      this.congeMaterniteInfo = {
        joursCalcules: 0,
        joursTotal: 0,
        weekendsExclus: 0,
        joursFerias: 0
      };
      this.f['dateFinConge'].setValue('');
      return;
    }

    const startDate = new Date(dateDebut);
    // MODIFICATION : Utiliser les jours calendaires au lieu des jours ouvrables
    const endDate = this.calculateEndDateFromCalendarDays(startDate, nombreJours);
    
    // Calculer les informations détaillées (weekends et fériés inclus)
    this.congeMaterniteInfo = this.calculateCalendarDays(startDate, endDate);
    
    // Mettre à jour la date de fin dans le formulaire
    this.f['dateFinConge'].setValue(endDate.toISOString().split('T')[0]);
  }

  /**
   * Getter pour accéder au FormArray des postes occupés
   */
  get postesOccupes(): FormArray {
    return this.form.get('postesOccupes') as FormArray;
  }

  /**
   * Créer un FormGroup pour un poste occupé avec validations personnalisées
   */
  createPosteFormGroup(poste?: PosteOccupe, isActuel: boolean = false): FormGroup {
    const group = this.formBuilder.group({
      uuid: [null],
      intitule: [poste?.intitule || '', [Validators.required]],
      dateDebut: [poste?.dateDebut || '', [Validators.required]],
      dateFin: [poste?.dateFin || ''],
      estActuel: [isActuel]
    });

    // Définir les validateurs selon le type de poste
    if (isActuel) {
      group.get('dateFin')?.clearValidators();
      group.get('dateFin')?.disable();
      group.get('dateFin')?.setValue('');
    } else {
      group.get('dateFin')?.setValidators([Validators.required]);
      group.get('dateFin')?.enable();
    }

    group.setValidators(this.dateRangeValidator.bind(this));
    
    return group;
  }

  /**
   * Validateur personnalisé pour les dates du poste - validation allégée
   */
  private dateRangeValidator(group: FormGroup) {
    const dateDebut = group.get('dateDebut')?.value;
    const dateFin = group.get('dateFin')?.value;
    const estActuel = group.get('estActuel')?.value;
    const datePriseService = this.form?.get('datePriseService')?.value;

    if (!dateDebut) return null;

    const errors: any = {};

    // Validation pour la date de prise de service - seulement pour les postes actuels
    if (estActuel && datePriseService && new Date(dateDebut) < new Date(datePriseService)) {
      errors['dateDebutTooEarly'] = true;
    }

    // Validation standard pour date de fin vs date de début (la date de fin doit être postérieure à la date de début)
    if (!estActuel && dateFin && new Date(dateFin) <= new Date(dateDebut)) {
      errors['dateFinTooEarly'] = true;
    }

    // Validation pour le poste actuel
    if (estActuel) {
      if (dateFin && dateFin.trim() !== '') {
        errors['dateFinNotAllowedForCurrent'] = true;
      }
    } else {
      if (!dateFin || dateFin.trim() === '') {
        errors['dateFinRequiredForPrevious'] = true;
      }
    }

    // Validation pour les dates futures - seulement pour le poste actuel
    if (estActuel) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (new Date(dateDebut) > today) {
        errors['dateDebutFuture'] = true;
      }
    }

    return Object.keys(errors).length > 0 ? errors : null;
  }

  /**
   * Ajouter un nouveau poste
   */
  ajouterPoste(): void {
    const isActuel = this.postesOccupes.length === 0;
    const posteFormGroup = this.createPosteFormGroup(undefined, isActuel);
    this.postesOccupes.push(posteFormGroup);
    this.updatePostesValidations();
  }

  /**
   * Supprimer un poste
   */
  supprimerPoste(index: number): void {
    if (this.postesOccupes.length > 1) {
      Swal.fire({
        title: 'Confirmation',
        text: `Voulez-vous vraiment supprimer ce ${index === 0 ? 'poste actuel' : 'poste antérieur'} ?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Oui, supprimer',
        cancelButtonText: 'Annuler'
      }).then((result) => {
        if (result.isConfirmed) {
          this.postesOccupes.removeAt(index);
          if (index === 0 && this.postesOccupes.length > 0) {
            this.reconfigurerPremierPosteCommeActuel();
          }
          this.updatePostesValidations();
        }
      });
    } else {
      Swal.fire('Attention!', 'Au moins un poste doit être conservé.', 'warning');
    }
  }

  /**
   * Déplacer un poste vers le haut
   */
  deplacerPosteVersHaut(index: number): void {
    if (index > 1) {
      const posteFormGroup = this.postesOccupes.at(index);
      this.postesOccupes.removeAt(index);
      this.postesOccupes.insert(index - 1, posteFormGroup);
      this.updatePostesValidations();
    }
  }

  /**
   * Déplacer un poste vers le bas
   */
  deplacerPosteVersBas(index: number): void {
    if (index > 0 && index < this.postesOccupes.length - 1) {
      const posteFormGroup = this.postesOccupes.at(index);
      this.postesOccupes.removeAt(index);
      this.postesOccupes.insert(index + 1, posteFormGroup);
      this.updatePostesValidations();
    }
  }

  /**
   * Reconfigurer le premier poste comme poste actuel
   */
  private reconfigurerPremierPosteCommeActuel(): void {
    if (this.postesOccupes.length > 0) {
      const premierPoste = this.postesOccupes.at(0);
      
      premierPoste.get('estActuel')?.setValue(true);
      premierPoste.get('dateFin')?.disable();
      premierPoste.get('dateFin')?.setValue('');
      premierPoste.get('dateFin')?.clearValidators();
      
      premierPoste.setValidators(this.dateRangeValidator.bind(this));
      premierPoste.updateValueAndValidity();
    }
  }

  /**
   * Obtenir la date maximum pour la date de début d'un poste antérieur (strictement antérieure au poste actuel)
   */
  getMaxDateDebutForAnterieurPoste(): string {
    if (this.postesOccupes.length > 0) {
      const posteActuel = this.postesOccupes.at(0);
      const dateDebutActuel = posteActuel?.get('dateDebut')?.value;
      
      if (dateDebutActuel) {
        // Pour être strictement antérieure, on retourne la veille de la date de début du poste actuel
        const dateMax = new Date(dateDebutActuel);
        dateMax.setDate(dateMax.getDate() - 1);
        return dateMax.toISOString().split('T')[0];
      }
    }
    return this.todayDate;
  }

  /**
   * Obtenir la date maximum de fin pour un poste antérieur (strictement antérieure au début du poste actuel)
   */
  getMaxDateFinForAnterieurPoste(): string {
    if (this.postesOccupes.length > 0) {
      const posteActuel = this.postesOccupes.at(0);
      const dateDebutActuel = posteActuel?.get('dateDebut')?.value;
      
      if (dateDebutActuel) {
        // Pour être strictement antérieure, on retourne la veille de la date de début du poste actuel
        const dateMax = new Date(dateDebutActuel);
        dateMax.setDate(dateMax.getDate() - 1);
        return dateMax.toISOString().split('T')[0];
      }
    }
    return this.todayDate;
  }

  /**
   * Mettre à jour les validations des postes après modification - validation simplifiée
   */
  updatePostesValidations(): void {
    this.postesOccupes.controls.forEach((control, index) => {
      const estActuel = index === 0;
      control.get('estActuel')?.setValue(estActuel);
      
      if (estActuel) {
        control.get('dateFin')?.clearValidators();
        control.get('dateFin')?.disable();
        control.get('dateFin')?.setValue('');
      } else {
        control.get('dateFin')?.setValidators([Validators.required]);
        control.get('dateFin')?.enable();
      }
      
      // Redéfinir le validateur personnalisé
      control.setValidators(this.dateRangeValidator.bind(this));
      control.updateValueAndValidity();
    });
    
    // Simple revalidation
    setTimeout(() => {
      this.postesOccupes.controls.forEach(control => {
        control.updateValueAndValidity();
      });
    }, 50);
  }

  /**
   * Gérer le changement de type d'attestation
   */
  onTypeAttestationChange(event: any): void {
    const typeAttestation = event.target.value;
    
    // Reset des validations pour tous les champs spécifiques
    this.f['datePriseService'].clearValidators();
    this.f['postesOccupes'].clearValidators();
    this.f['nombreJoursConge'].clearValidators();
    this.f['dateDebutConge'].clearValidators();
    this.f['dateFinConge'].clearValidators();

    // Reset des valeurs
    this.f['datePriseService'].setValue(null);
    this.f['nombreJoursConge'].setValue(null);
    this.f['dateDebutConge'].setValue(null);
    this.f['dateFinConge'].setValue(null);
    this.postesOccupes.clear();
    this.congeMaterniteInfo = {
      joursCalcules: 0,
      joursTotal: 0,
      weekendsExclus: 0,
      joursFerias: 0
    };

    if (typeAttestation === 'ATTESTATION DE PRISE DE SERVICE') {
      this.f['datePriseService'].setValidators([Validators.required]);
      this.f['postesOccupes'].setValidators([Validators.minLength(1)]);
      
      if (this.postesOccupes.length === 0) {
        this.ajouterPoste();
      }
    } else if (typeAttestation === 'ATTESTATION CONGE DE MATERNITE') {
      // Définir automatiquement 98 jours et désactiver le champ
      this.f['nombreJoursConge'].setValue(this.CONGE_MATERNITE_JOURS_DEFAULT);
      this.f['nombreJoursConge'].disable();
      
      // Les validateurs pour les dates
      this.f['dateDebutConge'].setValidators([Validators.required]);
      this.f['dateFinConge'].setValidators([Validators.required]);
    }
    
    // Mettre à jour les validations
    this.f['datePriseService'].updateValueAndValidity();
    this.f['postesOccupes'].updateValueAndValidity();
    this.f['nombreJoursConge'].updateValueAndValidity();
    this.f['dateDebutConge'].updateValueAndValidity();
    this.f['dateFinConge'].updateValueAndValidity();
  }

  /**
   * Gérer le changement de la date de prise de service avec validation simplifiée
   */
  onDatePriseServiceChange(): void {
    const datePriseService = this.f['datePriseService'].value;
    
    // Vérifier et corriger seulement le poste actuel si nécessaire
    if (this.postesOccupes.length > 0) {
      const posteActuel = this.postesOccupes.at(0);
      const dateDebutActuel = posteActuel?.get('dateDebut')?.value;
      
      if (dateDebutActuel && datePriseService && new Date(dateDebutActuel) < new Date(datePriseService)) {
        // Réinitialiser la date de début du poste actuel
        posteActuel.get('dateDebut')?.setValue('');
        
        Swal.fire({
          title: 'Date réinitialisée',
          text: 'La date de début du poste actuel a été réinitialisée car elle était antérieure à la nouvelle date de prise de service.',
          icon: 'info',
          timer: 3000,
          timerProgressBar: true
        });
      }
    }
    
    // Mettre à jour les validations
    this.updatePostesValidations();
  }

  /**
   * Vérification stricte des chevauchements de dates entre les postes
   */
  private checkPostesOverlap(): string | null {
    const postes = this.postesOccupes.value;
    
    if (postes.length === 0) return null;
    
    const posteActuel = postes[0];
    const postesAnterieurs = postes.slice(1);
    
    // Vérification des chevauchements entre postes antérieurs
    for (let i = 0; i < postesAnterieurs.length; i++) {
      for (let j = i + 1; j < postesAnterieurs.length; j++) {
        const poste1 = postesAnterieurs[i];
        const poste2 = postesAnterieurs[j];
        
        if (!poste1.dateDebut || !poste1.dateFin || !poste2.dateDebut || !poste2.dateFin) continue;
        
        const debut1 = new Date(poste1.dateDebut);
        const fin1 = new Date(poste1.dateFin);
        const debut2 = new Date(poste2.dateDebut);
        const fin2 = new Date(poste2.dateFin);
        
        // Vérification du chevauchement : deux périodes se chevauchent si l'une commence avant que l'autre ne finisse
        if ((debut1 <= fin2) && (debut2 <= fin1)) {
          return `Chevauchement détecté entre les postes antérieurs "${poste1.intitule}" (${this.formatDate(poste1.dateDebut)} - ${this.formatDate(poste1.dateFin)}) et "${poste2.intitule}" (${this.formatDate(poste2.dateDebut)} - ${this.formatDate(poste2.dateFin)})`;
        }
      }
    }
    
    // Vérification STRICTE entre postes antérieurs et poste actuel
    if (posteActuel && posteActuel.dateDebut) {
      const debutActuel = new Date(posteActuel.dateDebut);
      
      for (const posteAnterieur of postesAnterieurs) {
        if (posteAnterieur.dateDebut && posteAnterieur.dateFin) {
          const debutAnterieur = new Date(posteAnterieur.dateDebut);
          const finAnterieur = new Date(posteAnterieur.dateFin);
          
          // CONTRAINTE STRICTE : Le poste antérieur doit se terminer AVANT le début du poste actuel (pas le même jour)
          if (finAnterieur >= debutActuel) {
            return `Le poste antérieur "${posteAnterieur.intitule}" se termine le ${this.formatDate(posteAnterieur.dateFin)} mais doit se terminer AVANT le début du poste actuel (${this.formatDate(posteActuel.dateDebut)}). Il doit y avoir au moins un jour d'écart.`;
          }
          
          // CONTRAINTE STRICTE : Le poste antérieur ne peut pas commencer à partir de la date du poste actuel
          if (debutAnterieur >= debutActuel) {
            return `Le poste antérieur "${posteAnterieur.intitule}" ne peut pas commencer le ${this.formatDate(posteAnterieur.dateDebut)} car c'est à partir de la date du poste actuel (${this.formatDate(posteActuel.dateDebut)}). Les dates du poste antérieur doivent être strictement antérieures.`;
          }
        }
      }
    }
    
    return null;
  }

  /**
   * Vider le formulaire
   */
  viderFormulaire(): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Voulez-vous vraiment vider le formulaire ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, vider',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.form.reset();
        this.postesOccupes.clear();
        this.congeMaterniteInfo = {
          joursCalcules: 0,
          joursTotal: 0,
          weekendsExclus: 0,
          joursFerias: 0
        };
        this.submitted = false;
        this.agentSelected = null;
        this.f['agent'].setValue(this.user.agent);
      }
    });
  }

  editForm() {
    const data = { ...this.attestation };
    
    console.log('data', data);
    this.agentSelected = data.agent;
    this.form.patchValue(data);

    this.f['motif'].setValue(data.list?.motif);
    this.f['agent'].setValue(data.agent?.uuid);

    // Charger les données spécifiques selon le type d'attestation
    if (data.type === 'ATTESTATION CONGE DE MATERNITE') {
      // Toujours définir 98 jours et désactiver le champ
      this.f['nombreJoursConge'].setValue(this.CONGE_MATERNITE_JOURS_DEFAULT);
      this.f['nombreJoursConge'].disable();
      
      if (data.dateDebutConge) {
        const dateFormatted = new Date(data.dateDebutConge).toISOString().split('T')[0];
        this.f['dateDebutConge'].setValue(dateFormatted);
      }
      if (data.dateFinConge) {
        this.f['dateFinConge'].setValue(data.dateFinConge);
      }
      
      // Définir les validateurs appropriés
      this.f['dateDebutConge'].setValidators([Validators.required]);
      this.f['dateFinConge'].setValidators([Validators.required]);
      
      // Recalculer les informations
      setTimeout(() => {
        this.calculateCongeMaternite();
      }, 100);
    }

    // Code pour ATTESTATION DE PRISE DE SERVICE
    if (data.type === 'ATTESTATION DE PRISE DE SERVICE') {
      // Définir les validateurs appropriés
      this.f['postesOccupes'].setValidators([Validators.minLength(1)]);

      // Charger les postes occupés s'ils existent
      if (data.postesOccupes && data.postesOccupes.length > 0) {
        // Vider le FormArray existant
        this.postesOccupes.clear();

        // Trier les postes : poste actuel en premier, puis les postes antérieurs
        const postesTriés = data.postesOccupes.sort((a: any, b: any) => {
          // Mettre le poste actuel en premier
          if (a.estActuel || a.type === 'ACTUEL') return -1;
          if (b.estActuel || b.type === 'ACTUEL') return 1;
          
          // Trier les postes antérieurs par date de début décroissante (plus récent en premier)
          return new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime();
        });

        // Ajouter chaque poste au FormArray
        postesTriés.forEach((poste: any, index: number) => {
          const isActuel = index === 0 || poste.estActuel || poste.type === 'ACTUEL';

           const dateFormatted = new Date(poste.dateDebut).toISOString().split('T')[0];
           this.f['datePriseService'].setValue(dateFormatted);
          
          // Formater les dates
          const dateDebut = poste.dateDebut ? new Date(poste.dateDebut).toISOString().split('T')[0] : '';
          const dateFin = poste.dateFin ? new Date(poste.dateFin).toISOString().split('T')[0] : '';

          // Créer le FormGroup pour ce poste
          const posteFormGroup = this.createPosteFormGroup({
            intitule: poste.intitule || '',
            dateDebut: dateDebut,
            dateFin: isActuel ? '' : dateFin,
            estActuel: isActuel
          }, isActuel);

          // Ajouter l'UUID si disponible pour la modification
          if (poste.uuid) {
            posteFormGroup.get('uuid')?.setValue(poste.uuid);
          }

          this.postesOccupes.push(posteFormGroup);
        });

        // Mettre à jour les validations après ajout de tous les postes
        this.updatePostesValidations();
      } else {
        // Si aucun poste n'existe, créer un poste actuel par défaut
        this.ajouterPoste();
      }

      // Mettre à jour les validations du formulaire
      this.f['datePriseService'].updateValueAndValidity();
      this.f['postesOccupes'].updateValueAndValidity();

      console.log('Postes occupés chargés:', this.postesOccupes.value);
    }
  }

  getAbsenceMotifs() {
    this.absenceMotifService.index().subscribe(res => {
      console.log('res', res);
      if (res) { this.motifs = res; }      
    }, error => { });
  }

  /**
   * Fonction pour lister tous les champs obligatoires non renseignés
   */
  getMissingRequiredFields(): MissingField[] {
    const missingFields: MissingField[] = [];

    const checkFormGroup = (formGroup: FormGroup, path: string = '') => {
      Object.keys(formGroup.controls).forEach(key => {
        const control = formGroup.get(key);
        const fullPath = path ? `${path}.${key}` : key;

        if (control instanceof FormGroup) {
          checkFormGroup(control, fullPath);
          
          if (control.errors) {
            Object.keys(control.errors).forEach(errorKey => {
              let errorMessage = this.getCustomErrorMessage(errorKey, control);
              if (errorMessage) {
                missingFields.push({
                  fieldName: key,
                  displayName: errorMessage,
                  formGroupPath: fullPath
                });
              }
            });
          }
        } else if (control instanceof FormArray) {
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
          
          if (control.hasError('minLength')) {
            missingFields.push({
              fieldName: key,
              displayName: this.getFieldDisplayName(key),
              formGroupPath: fullPath
            });
          }
        } else if (control?.errors) {
          Object.keys(control.errors).forEach(errorKey => {
            missingFields.push({
              fieldName: key,
              displayName: this.getFieldErrorMessage(key, errorKey, control),
              formGroupPath: fullPath
            });
          });
        }
      });
    };

    checkFormGroup(this.form);
    return missingFields;
  }

  /**
   * Obtenir le message d'erreur personnalisé
   */
  private getCustomErrorMessage(errorKey: string, control: FormGroup): string | null {
    switch (errorKey) {
      case 'dateDebutTooEarly':
        return 'Date de début antérieure à la date de prise de service';
      case 'dateDebutTooLate':
        return 'Date de début du poste antérieur doit être strictement antérieure au poste actuel';
      case 'dateFinTooEarly':
        return 'Date de fin antérieure ou égale à la date de début';
      case 'dateFinTooLate':
        return 'Date de fin du poste antérieur doit être strictement antérieure au début du poste actuel';
      case 'dateDebutFuture':
        return 'Date de début dans le futur';
      case 'dateFinRequiredForPrevious':
        return 'Date de fin obligatoire pour les postes antérieurs';
      case 'dateFinNotAllowedForCurrent':
        return 'Date de fin non permise pour le poste actuel';
      default:
        return null;
    }
  }

  /**
   * Obtenir le message d'erreur pour un champ
   */
  private getFieldErrorMessage(fieldName: string, errorKey: string, control: any): string {
    const displayName = this.getFieldDisplayName(fieldName);
    
    switch (errorKey) {
      case 'required':
        return `${displayName} est obligatoire`;
      case 'minlength':
        const requiredLength = control.errors['minlength'].requiredLength;
        return `${displayName} doit contenir au moins ${requiredLength} caractères`;
      case 'min':
        const minValue = control.errors['min'].min;
        return `${displayName} doit être au minimum ${minValue}`;
      case 'max':
        const maxValue = control.errors['max'].max;
        return `${displayName} ne peut pas dépasser ${maxValue}`;
      default:
        return `${displayName} contient une erreur`;
    }
  }

  /**
   * Obtenir le nom d'affichage d'un champ
   */
  private getFieldDisplayName(fieldName: string, index?: number): string {
    let displayName = this.fieldDisplayNames[fieldName] || fieldName;
    
    if (index !== undefined) {
      if (index === 0) {
        displayName += ` (poste actuel)`;
      } else {
        displayName += ` (poste antérieur ${index})`;
      }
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
    this.form.markAllAsTouched();

    console.log('Form validity:', this.form.valid);
    console.log('Form errors:', this.form.errors);

    if (this.form.invalid) {
      this.showMissingFieldsAlert();
      return false;
    }
    
    // Vérifications spécifiques selon le type d'attestation
    if (this.f['type'].value === 'ATTESTATION DE PRISE DE SERVICE') {
      const overlapError = this.checkPostesOverlap();
      if (overlapError) {
        Swal.fire('Erreur de dates!', overlapError, 'error');
        return false;
      }
    } else if (this.f['type'].value === 'ATTESTATION CONGE DE MATERNITE') {
      // Validation supplémentaire pour le congé de maternité
      const dateDebut = this.f['dateDebutConge'].value;
      const dateFin = this.f['dateFinConge'].value;

      if (!dateDebut) {
        Swal.fire('Erreur!', 'La date de début de congé est obligatoire.', 'error');
        return false;
      }

      if (!dateFin) {
        Swal.fire('Erreur!', 'La date de fin de congé doit être calculée automatiquement.', 'error');
        return false;
      }
    }
    
    return true;
  }

  getAgent() {
    this.agentService.show(this.user.agent).subscribe(res => {
      if (res) { this.agent = res; }
    });
  }

  onSelectDemandeur($event: any) {
    const value = $event.target.value;

    console.log('value', value);
    console.log('user', this.user);
    
    if (value === 'LUI-MEME') {
      this.f['agent'].setValue(this.user.agent);
      this.getAgent();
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
      this.agentSelected = null;
    }
  }

  onLoadAgent(uuid: string) {
    this.agentService.show(uuid).subscribe((res: any) => {
      if (res) {
        if (res.contrat) {
          this.f['agent'].setValue(uuid);
          this.agentSelected = res;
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
    }, error => {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    });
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
      totalDistanceWithMajoration,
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
      }
    });
  }

  onSubmit() {
    this.submitted = true;    
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    // Utiliser getRawValue() pour inclure les champs désactivés
    const form = this.form.getRawValue();
    const formData = { ...form };
    
    try {
      // Traitement spécifique pour l'attestation de prise de service
      if (formData.type === 'ATTESTATION DE PRISE DE SERVICE') {
        if (!formData.postesOccupes || formData.postesOccupes.length === 0) {
          throw new Error('Au moins un poste doit être renseigné pour une attestation de prise de service.');
        }

        const datePriseService = new Date(formData.datePriseService);
        const posteActuel = formData.postesOccupes[0];
        const postesAnterieurs = formData.postesOccupes.slice(1);

        // Validation stricte du poste actuel
        if (posteActuel) {
          const dateDebutActuel = new Date(posteActuel.dateDebut);
          if (dateDebutActuel < datePriseService) {
            throw new Error(`La date de début du poste actuel ne peut pas être antérieure à la date de prise de service.`);
          }
          
          if (posteActuel.dateFin && posteActuel.dateFin.trim() !== '') {
            throw new Error(`Le poste actuel ne doit pas avoir de date de fin.`);
          }
        }

        // Validation simplifiée des postes antérieurs
        for (const poste of postesAnterieurs) {
          const dateDebut = new Date(poste.dateDebut);
          
          // Date de fin obligatoire pour les postes antérieurs
          if (!poste.dateFin || poste.dateFin.trim() === '') {
            throw new Error(`La date de fin est obligatoire pour le poste antérieur "${poste.intitule}".`);
          }
          
          const dateFin = new Date(poste.dateFin);
          
          // La date de fin doit être postérieure à la date de début
          if (dateFin <= dateDebut) {
            throw new Error(`La date de fin du poste "${poste.intitule}" doit être postérieure à la date de début.`);
          }
        }

        // Vérification simplifiée des chevauchements - optionnelle
        const overlapError = this.checkPostesOverlap();
        if (overlapError) {
          console.warn('Avertissement de chevauchement:', overlapError);
          // Ne pas bloquer l'enregistrement, juste un avertissement
        }

        // Marquer les postes avec leur type
        formData.postesOccupes = formData.postesOccupes.map((poste: any, index: number) => ({
          ...poste,
          estActuel: index === 0,
          type: index === 0 ? 'ACTUEL' : 'ANTERIEUR'
        }));
      }

      // Traitement spécifique pour l'attestation de congé de maternité
      if (formData.type === 'ATTESTATION CONGE DE MATERNITE') {
        // Vérifier que le nombre de jours est bien 98
        const nombreJours = formData.nombreJoursConge || this.CONGE_MATERNITE_JOURS_DEFAULT;
        if (nombreJours !== this.CONGE_MATERNITE_JOURS_DEFAULT) {
          formData.nombreJoursConge = this.CONGE_MATERNITE_JOURS_DEFAULT;
        }

        if (!formData.dateDebutConge) {
          throw new Error('La date de début de congé est obligatoire.');
        }

        if (!formData.dateFinConge) {
          throw new Error('La date de fin de congé doit être calculée.');
        }

        // Validation des dates
        const dateDebut = new Date(formData.dateDebutConge);
        const dateFin = new Date(formData.dateFinConge);

        if (dateFin <= dateDebut) {
          throw new Error('La date de fin doit être postérieure à la date de début.');
        }

        // Ajouter les informations de calcul au formData
        formData.congeMaterniteInfo = {
          joursCalendaires: this.congeMaterniteInfo.joursCalcules,
          joursTotal: this.congeMaterniteInfo.joursTotal,
          weekendsInclus: this.congeMaterniteInfo.weekendsExclus,
          joursFerias: this.congeMaterniteInfo.joursFerias
        };

        // Validation cohérence entre les jours demandés et calculés
        if (this.congeMaterniteInfo.joursCalcules !== formData.nombreJoursConge) {
          console.warn('Incohérence détectée entre les jours demandés et calculés, recalcul automatique...');
          this.calculateCongeMaternite();
          formData.dateFinConge = this.f['dateFinConge'].value;
          formData.congeMaterniteInfo.joursCalendaires = this.congeMaterniteInfo.joursCalcules;
        }
      }
      
      console.log("formData final:", formData);
     
      const data = this.uploadService.onSaveFormData(formData);
      this.attestationService.add(data).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.status === 'success') {      
            this.modal.close('new');
            Swal.fire('Succès!', 'Demande d\'attestation enregistrée avec succès', 'success');
          } else {
            Swal.fire('Attention!', res.message || 'Erreur lors de l\'enregistrement', 'warning');
          }
          this.emitter.stopLoading();
        },
        error: (error) => {
          this.loading = false;
          this.submitted = false;
          this.emitter.stopLoading();
          console.error('Erreur lors de l\'enregistrement:', error);
          Swal.fire(
            'Erreur!', 
            error.error?.message || 'Une erreur est survenue lors de l\'enregistrement', 
            'error'
          );
        }
      });
    } catch (error: any) {
      this.loading = false;
      this.submitted = false;
      Swal.fire('Erreur de validation!', error.message, 'error');
    }
  }

  get f() { return this.form.controls; }
}