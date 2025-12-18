import moment from 'moment';
import { Subscription } from 'rxjs';
import { Conge } from '@core/models/rh/conge';
import { Agent } from '@core/models/rh/agent';
import { FormBuilder, UntypedFormBuilder, Validators } from '@angular/forms';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormGroup, UntypedFormGroup, FormArray } from '@angular/forms';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { CongeService } from '@core/services/rh/conge.service';
import { AgentService } from '@core/services/rh/agent.service';
import { AnneeService } from '@core/services/setting/annee.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { JourFerieService } from '@core/services/setting/jour-ferie.service copy';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-conges-validate',
  templateUrl: './conges-validate.component.html',
  styleUrl: './conges-validate.component.scss'
})
export class CongesValidateComponent implements OnInit, OnDestroy {
  user: any;
  agent: Agent;
  conge!: Conge;
  modalRefData: any;
  edit: boolean = false;
  programmeSelected: any;
  form!: UntypedFormGroup;
  loading: boolean = false;
  agentSelected: any = null;
  submitted: boolean = false;
  toast = GlobalComponent.Toast;
  unsubscribe: Subscription[] = [];
  title: string = "Valider un congé";
  isLoading: boolean = false;
  files: any[] = [];
  inFiles: any[] = [];
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  congesStock: any = null;
  nbrJourTotal: number = 0;

  // Jours fériés - récupérés depuis le service
  joursFeries: string[] = [];

  // Données originales pour comparer les modifications
  originalData: any = null;

  // ✅ NOUVEAU: Valeurs originales pour l'affichage au validateur
  originalNombreJours: number | null = null;
  originalDateDebut: string | null = null;
  originalDateFin: string | null = null;

  demandeurRow = [
    { label: 'Moi-même', value: 'LUI-MEME' },
    { label: 'Autre agent', value: 'AUTRE' },
  ];
  planifierRow = [
    { label: 'OUI', value: 'OUI' },
    { label: 'NON', value: 'NON' },
  ];
  typeRow = [
    { label: 'Non planifié', value: 'SPONTANEE' },
  ];
  structureRow = [
    { label: 'Direction', value: 'DIRECTION' },
    { label: 'Département', value: 'DEPARTEMENT' },
    { label: 'Unité de coordination', value: 'UNITE_COORDINATION' }
  ];
  agentRow = [
    { label: 'Sélectionner un agent', value: null },
  ];
  
  constructor(
    private emitter: EmitterService,
    private congeService: CongeService,
    private anneeService: AnneeService,
    private agentService: AgentService,
    private activeModal: NgbActiveModal,
    private formBuilder: UntypedFormBuilder,
    private formBuild: FormBuilder,
    private uploadService: FolderUploadService,
    private dateHelperService: DateHelperService,
    private jourFerieService: JourFerieService,
  ) {
    this.initForm();
    
    // Charger les jours fériés
    this.jourFerieService.index().subscribe(res => { 
      if (res) { 
        this.joursFeries = res.map(jour => {
          const date = new Date(jour.date);
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, '0');
          const day = String(date.getDate()).padStart(2, '0');
          return `${year}-${month}-${day}`;
        });
      }
    });
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.conge = this.modalRefData?.conge;        
    if (this.edit) {
      this.title = `Valider le congé: ${this.conge.code}`;
      this.editForm();
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }

  initForm() {
    this.form = this.formBuilder.group({
      uuid: [null],
      id: [null],
      type: ['SPONTANEE', [Validators.required]],
      planification: [null],
      demandeur: ['LUI-MEME', [Validators.required]],
      structure: ['DIRECTION'],
      prelevement: [null],
      agent: [null, [Validators.required]],
      conges: this.formBuilder.array(this.itemPlans()),
      description: [null] // Motif de modification
    });
  }

  editForm() {
    if (this.edit) {
      const uuid = this.conge?.uuid;
      this.congeService.show(uuid).subscribe(res => {
        if (res) {
          const data = res.data;
          
          // Copie profonde des données originales avec format normalisé
          this.originalData = {
            ...data,
            debut: moment(data.debut).format('YYYY-MM-DD'),
            fin: moment(data.fin).format('YYYY-MM-DD')
          };
          
          // ✅ NOUVEAU: Sauvegarder les valeurs originales pour l'affichage
          const joursCalendaires = this.onCalculNbreJour(data.debut, data.fin);
          this.originalNombreJours = joursCalendaires;
          this.originalDateDebut = moment(data.debut).format('YYYY-MM-DD');
          this.originalDateFin = moment(data.fin).format('YYYY-MM-DD');
          
          console.log("Valeurs originales sauvegardées:", {
            jours: this.originalNombreJours,
            debut: this.originalDateDebut,
            fin: this.originalDateFin
          });
          
          console.log("originalData sauvegardé:", this.originalData);
          
          this.agentSelected = data.agent;
          this.congesStock = data?.agent?.congesStock;
          this.form.patchValue(data);
          this.f['agent'].setValue(data.agent.uuid);
          this.conges.controls = [];
          
          // Créer le FormGroup avec les données existantes (jours calendaires)
          this.conges.push(
            this.formBuild.group({
              uuid: [data.uuid],
              id: [data.id],
              jour: [joursCalendaires, [Validators.required, Validators.min(1)]],
              debut: [moment(data.debut).format('YYYY-MM-DD'), [Validators.required]],
              fin: [moment(data.fin).format('YYYY-MM-DD'), [Validators.required]]
            })
          );
          
          // Mettre à jour le total des jours
          this.updateTotalJours();
        }
      });
    }
  }

  onDemandeur() {
    if (this.form.value.demandeur == 'LUI-MEME') {
      this.f['agent'].setValue(this.user.agent);
      this.agentService.show(this.user.agent).subscribe(res => { 
        if (res) { 
          this.agent = res;
          this.congesStock = res?.congesStock;
        }
      });
    } else {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    }
  }

  setProgrammeUuid(uuid) {
    if (uuid) {
      this.f['planification'].setValue(uuid);
    } else {
      this.f['planification'].setValue(null);
    }
  }

  itemPlans(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuilder.group({
          uuid: [null],
          id: [null],
          jour: [null, [Validators.required, Validators.min(1)]],
          debut: [null, [Validators.required]],
          fin: [null, [Validators.required]]
        })
      );
    }
    return arr;
  }

  onSetAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadAgent(uuid);
    } else {
      this.f['agent'].setValue(null);
      this.agent = null;
      this.congesStock = null;
      this.nbrJourTotal = 0;
    }
  }

  onLoadAgent(uuid) {
    if (!this.agent) {
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          const result = res;
          this.conges.controls.forEach(conge => conge.reset());
          this.congesStock = res?.congesStock;
          if (result && result.contrat != null) {
            return this.agent = res;
          } else {
            this.agentSelected = null;
            this.f['agent'].setValue(null);
            Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
            );
            this.agentSelected = null;
          }
        }
      });
    }
  }

  /**
   * Méthode pour vérifier si une date est un jour férié
   */
  private isJourFerie(date: moment.Moment): boolean {
    const dateStr = date.format('YYYY-MM-DD');
    return this.joursFeries.includes(dateStr);
  }

  /**
   * Méthode pour vérifier si une date est un weekend (samedi ou dimanche)
   */
  private isWeekend(date: moment.Moment): boolean {
    const dayOfWeek = date.day(); // 0 = dimanche, 6 = samedi
    return dayOfWeek === 0 || dayOfWeek === 6;
  }

  /**
   * Calcul des jours calendaires (incluant weekends et jours fériés)
   */
  onCalculNbreJour(startDate: any, endDate: any): number {
    if (!startDate || !endDate) {
      return 0;
    }

    const debut = moment(startDate);
    const fin = moment(endDate);
    
    // Vérifier que la date de début n'est pas après la date de fin
    if (debut.isAfter(fin)) {
      return 0;
    }

    // Calculer simplement la différence en jours calendaires
    const joursCalendaires = fin.diff(debut, 'days') + 1; // +1 pour inclure le jour de fin

    console.log(`Période: ${debut.format('DD/MM/YYYY')} - ${fin.format('DD/MM/YYYY')}`);
    console.log(`Jours calendaires calculés (weekends et jours fériés inclus): ${joursCalendaires}`);

    return joursCalendaires;
  }

  /**
   * Calcul de la date de fin à partir de la date de début et du nombre de jours calendaires
   */
  calculateEndDateFromWorkingDays(startDate: any, numberOfDays: number): moment.Moment | null {
    if (!startDate || !numberOfDays || numberOfDays <= 0) {
      return null;
    }

    const debut = moment(startDate);
    
    // Simplement ajouter le nombre de jours calendaires moins 1 (car on inclut le jour de début)
    const dateFin = debut.clone().add(numberOfDays - 1, 'days');

    console.log(`Date début: ${debut.format('DD/MM/YYYY')}, Nombre de jours: ${numberOfDays}, Date fin calculée: ${dateFin.format('DD/MM/YYYY')}`);

    return dateFin;
  }

  /**
   * Gestion du changement du nombre de jours (jours calendaires)
   */
  onChangeNombreJours(index: number) {
    const control = this.conges.at(index);
    const nombreJours = control.get('jour')?.value;
    const dateDebut = control.get('debut')?.value;

    if (nombreJours && dateDebut && nombreJours > 0) {
      // Calculer la date de fin automatiquement
      const dateFin = this.calculateEndDateFromWorkingDays(dateDebut, nombreJours);
      
      if (dateFin) {
        control.get('fin')?.setValue(dateFin.format('YYYY-MM-DD'));
        
        // Mettre à jour le total
        this.updateTotalJours();
        
        // Vérifier le solde disponible
        this.checkSoldeDisponible(index);
        
        // Afficher un message informatif
        this.showPeriodInfo(dateDebut, dateFin.format('YYYY-MM-DD'), nombreJours);
      }
    } else if (!nombreJours || nombreJours <= 0) {
      // Réinitialiser la date de fin si le nombre de jours est invalide
      control.get('fin')?.setValue(null);
      this.updateTotalJours();
    }
  }

  /**
   * Gestion du changement de date de début
   */
  onChangeDateDebut(index: number) {
    const control = this.conges.at(index);
    const nombreJours = control.get('jour')?.value;
    const dateDebut = control.get('debut')?.value;

    if (nombreJours && dateDebut && nombreJours > 0) {
      // Recalculer la date de fin avec la nouvelle date de début
      const dateFin = this.calculateEndDateFromWorkingDays(dateDebut, nombreJours);
      
      if (dateFin) {
        control.get('fin')?.setValue(dateFin.format('YYYY-MM-DD'));
        this.updateTotalJours();
        this.checkSoldeDisponible(index);
        this.showPeriodInfo(dateDebut, dateFin.format('YYYY-MM-DD'), nombreJours);
      }
    }
  }

  /**
   * Ancienne méthode pour la rétrocompatibilité (calcul fin vers début) - Mode manuel
   */
  onChangeDate(index: number) {
    const control = this.conges.at(index);
    const dateDebut = control.get('debut')?.value;
    const dateFin = control.get('fin')?.value;

    if (dateDebut && dateFin) {
      const compare = DateHelperService.compareFlatpickrDate(dateDebut, dateFin);
        
      if (!compare && dateDebut && dateFin) {
        Swal.fire(
          'Attention !',
          'La date de début ne peut être supérieure à la date de fin !',
          'warning'
        );
        control.get('fin')?.reset();
      } else {
        // Calculer le nombre de jours calendaires
        const nbrJour = this.onCalculNbreJour(dateDebut, dateFin);
        control.get('jour')?.setValue(nbrJour);
        
        this.updateTotalJours();
        this.checkSoldeDisponible(index);
        
        if (nbrJour > 0) {
          this.showPeriodInfo(dateDebut, dateFin, nbrJour);
        }
      }
    }
  }

  /**
   * Vérifier le solde disponible
   */
  private checkSoldeDisponible(index: number) {
    if (this.congesStock && this.nbrJourTotal > this.congesStock.soldeDisponible) {
      const depassement = this.nbrJourTotal - this.congesStock.soldeDisponible;
      
      Swal.fire({
        title: 'Attention !',
        html: `
          <div class="text-start">
            <p><strong>Total demandé :</strong> ${this.nbrJourTotal} jour(s) calendaire(s)</p>
            <p><strong>Solde disponible :</strong> ${this.congesStock.soldeDisponible} jour(s)</p>
            <hr>
            <p class="text-danger"><strong>Dépassement :</strong> ${depassement} jour(s)</p>
            <p><small>Veuillez ajuster le nombre de jours demandés.</small></p>
          </div>
        `,
        icon: 'warning',
        confirmButtonText: 'Compris'
      });
    }
  }

  /**
   * Mettre à jour le total des jours
   */
  private updateTotalJours() {
    this.nbrJourTotal = 0;
    this.conges.controls.forEach(control => {
      const jours = control.get('jour')?.value || 0;
      if (jours > 0) {
        this.nbrJourTotal += jours;
      }
    });
  }

  /**
   * Afficher les informations de la période
   */
  private showPeriodInfo(dateDebut: string, dateFin: string, nombreJours: number) {
    const details = this.getPeriodDetails(dateDebut, dateFin);
    
    if (details && nombreJours > 0) {
      console.log('Informations de la période:', {
        periode: `${moment(dateDebut).format('DD/MM/YYYY')} - ${moment(dateFin).format('DD/MM/YYYY')}`,
        joursCalendaires: nombreJours,
        details: details
      });
    }
  }

  /**
   * Obtenir des détails sur une période (incluant weekends et jours fériés)
   */
  private getPeriodDetails(startDate: any, endDate: any): any {
    if (!startDate || !endDate) {
      return null;
    }

    const debut = moment(startDate);
    const fin = moment(endDate);
    
    if (debut.isAfter(fin)) {
      return null;
    }

    let totalDays = 0;
    let weekendDays = 0;
    let holidayDays = 0;
    let workingDays = 0;
    const currentDate = debut.clone();

    while (currentDate.isSameOrBefore(fin)) {
      totalDays++;
      
      if (this.isWeekend(currentDate)) {
        weekendDays++;
      } else if (this.isJourFerie(currentDate)) {
        holidayDays++;
      } else {
        workingDays++;
      }
      
      currentDate.add(1, 'day');
    }

    return {
      totalDays,
      weekendDays,
      holidayDays,
      workingDays,
      period: `${debut.format('DD/MM/YYYY')} - ${fin.format('DD/MM/YYYY')}`
    };
  }

  /**
   * Vérifier si des modifications ont été apportées
   */
  hasModifications(): boolean {
    if (!this.originalData) return false;
    
    const currentData = this.conges.at(0);
    if (!currentData) return false;
    
    const originalDebut = this.originalData.debut;
    const originalFin = this.originalData.fin;
    const currentDebut = currentData.get('debut')?.value;
    const currentFin = currentData.get('fin')?.value;
    
    return originalDebut !== currentDebut || originalFin !== currentFin;
  }

  addPlans() {
    return this.conges.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        jour: [null, [Validators.required, Validators.min(1)]],
        debut: [null, [Validators.required]],
        fin: [null, [Validators.required]]
      })
    );
  }

  onDeleteplan(i: number) {
    // Soustraire les jours de ce plan du total avant suppression
    const jourASupprimer = this.conges.at(i).get('jour')?.value || 0;
    this.nbrJourTotal -= jourASupprimer;
    this.conges.removeAt(i);
  }

  onConfirm() {
    this.submitted = true;
    
    if (this.form.invalid) {
      return;
    }
    
    // Vérification du motif en cas de modification
    const hasModifications = this.hasModifications();
    const description = this.form.value.description;
    
    if (hasModifications) {
      if (!description || 
          typeof description !== 'string' || 
          description.trim().length === 0) {
        Swal.fire(
          'Motif requis !',
          'Vous avez modifié les dates du congé. Veuillez saisir un motif de modification.',
          'warning'
        );
        return;
      }
    }

    // Continuer avec la soumission
    this.proceedWithSubmission();
  }

  private proceedWithSubmission() {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { 
        confirmButton: "btn btn-primary ms-2", 
        cancelButton: "btn btn-danger" 
      },
      buttonsStyling: false
    });
    
    let messageModification = '';
    
    // ✅ NOUVEAU: Afficher un comparatif en cas de modification
    if (this.hasModifications() && this.originalNombreJours) {
      const currentData = this.conges.at(0);
      const nouveauJours = currentData.get('jour')?.value;
      const nouvelleDebut = currentData.get('debut')?.value;
      const nouvelleFin = currentData.get('fin')?.value;
      
      messageModification = `
        <div class="mt-3 p-3 bg-light rounded text-start">
          <h6 class="text-warning"><i class="ri-alert-line"></i> Modifications détectées</h6>
          <table class="table table-sm table-borderless mb-0">
            <tr>
              <td class="text-muted" style="width: 120px;">Jours :</td>
              <td><del class="text-muted">${this.originalNombreJours}</del> → <strong class="text-primary">${nouveauJours}</strong></td>
            </tr>
            <tr>
              <td class="text-muted">Date début :</td>
              <td><del class="text-muted">${moment(this.originalDateDebut).format('DD/MM/YYYY')}</del> → <strong class="text-primary">${moment(nouvelleDebut).format('DD/MM/YYYY')}</strong></td>
            </tr>
            <tr>
              <td class="text-muted">Date fin :</td>
              <td><del class="text-muted">${moment(this.originalDateFin).format('DD/MM/YYYY')}</del> → <strong class="text-primary">${moment(nouvelleFin).format('DD/MM/YYYY')}</strong></td>
            </tr>
          </table>
        </div>
      `;
    }
    
    swalWithBootstrapButtons.fire({
      title: "Confirmer la validation",
      html: `Êtes-vous sûr de vouloir valider cette demande de congé ?${messageModification}`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui, valider`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Annuler`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.onSubmit();
      }
    });
  }
    
  onSubmit() {
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const data = this.uploadService.onSaveFormData(form);
      
      const submittion = this.congeService.validate(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            this.emitter.emit({action: 'CONGE_VALIDE', payload: res.data});
          }
          this.emitter.stopLoading();
        }, 
        error => { 
          this.submitted = false;
          this.loading = false;
        }
      );

      this.unsubscribe.push(submittion);
    } else {
      this.loading = false;
      return;
    }
  }

  close() {
    this.activeModal.dismiss('Cancel');
  }

  resetForm() {
    this.form.reset();
    this.conges.clear();
    this.agentSelected = null;
    this.congesStock = null;
    this.nbrJourTotal = 0;
  }

  get f() { return this.form.controls; }
  get conges() { return this.form.get('conges') as FormArray; }
}