import Swal from 'sweetalert2';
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
import { JourFerie } from '@core/models/setting/jour-ferie';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-conges-add',
  templateUrl: './conges-add.component.html',
  styleUrl: './conges-add.component.scss'
})
export class CongesAddComponent implements OnInit, OnDestroy {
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
  title: string = "Ajouter un congé";
  isLoading: boolean = false;
  files: any[] = [];
  inFiles: any[] = [];
  validation = GlobalComponent.validation;
  flatpickr = GlobalComponent.flatpickrOptions;
  congesStock: any = null;
  nbrJourTotal: number = 0;

  // Jours fériés - À adapter selon votre pays/région
  joursFeries: string[] = [];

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
  agents: Agent[];
  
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
    private tokenService: TokenStorageService
  ) {
    this.user = this.tokenService.getDataToken();
    this.initForm();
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
    this.agentService.index().subscribe(res => { 
        if (res) { 
          this.agents = res;
        }
      });
  }

  ngOnInit(): void {
    this.edit = this.modalRefData?.edit;
    this.conge = this.modalRefData?.conge;        
    if (this.edit) {
      this.title = this.conge ? `Modifier le congé: ${this.conge.code}` : "Faire une demande de congés";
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
      prelevement:[null],
      agent: [this.user?.agent, [Validators.required]],
      conges: this.formBuilder.array(this.itemPlans()),
    });
  }

  editForm() {
    if (this.edit) {
      let data;
      const uuid = this.conge?.uuid;
      this.congeService.show(uuid).subscribe(res => {
        if (res) {
          data = res.data;
          this.agentSelected = data.agent;
          this.programmeSelected = data.planification;
          this.form.patchValue(data);
          if (data.planification) {
            this.f['planification'].setValue(data.planification.uuid);
          }
          this.f['agent'].setValue(data.agent.uuid);
          this.conges.controls = [];
          this.conges.push(
            this.formBuild.group({
              uuid: [data.uuid],
              id: [data.id],
              jour: [this.onCalculNbreJour(data.debut, data.fin), [Validators.required, Validators.min(1)]],
              debut: [moment(data.debut).format('YYYY-MM-DD'), [Validators.required]],
              fin: [moment(data.fin).format('YYYY-MM-DD'), [Validators.required]]
            })
          );
        }
      });
    }
  }

  onDemandeur() {
    if (this.form.value.demandeur == 'LUI-MEME') {
      console.log('ddd',this.user.agent)
      this.f['agent'].setValue(this.user.agent);
      this.agentService.show(this.user.agent).subscribe(res => { 
        if (res) { 
          this.agent = res;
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

  onConfirm() {
    this.submitted = true;
    if (this.form.invalid) {
      return;
    }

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
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  // Méthode pour vérifier si une date est un jour férié
  private isJourFerie(date: moment.Moment): boolean {
    const dateStr = date.format('YYYY-MM-DD');
    return this.joursFeries.includes(dateStr);
  }

  // Méthode pour vérifier si une date est un weekend (samedi ou dimanche)
  private isWeekend(date: moment.Moment): boolean {
    const dayOfWeek = date.day(); // 0 = dimanche, 6 = samedi
    return dayOfWeek === 0 || dayOfWeek === 6;
  }

  // MÉTHODE MODIFIÉE: Calculer tous les jours calendaires (incluant weekends et jours fériés)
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

    // Calculer la différence en jours calendaires (incluant tous les jours)
    const totalJours = fin.diff(debut, 'days') + 1; // +1 pour inclure le jour de fin

    console.log(`Période: ${debut.format('DD/MM/YYYY')} - ${fin.format('DD/MM/YYYY')}`);
    console.log(`Total jours calculés (weekends et jours fériés inclus): ${totalJours}`);

    return totalJours;
  }

  /**
   * MÉTHODE MODIFIÉE: Calculer la date de fin à partir de la date de début et du nombre de jours calendaires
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
   * MÉTHODE MODIFIÉE: Gestion du changement du nombre de jours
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
   * MÉTHODE MODIFIÉE: Gestion du changement de date de début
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
   * MÉTHODE MODIFIÉE: pour la rétrocompatibilité (calcul fin vers début)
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
        // Calculer le nombre de jours calendaires (incluant weekends et jours fériés)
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
   * MÉTHODE MODIFIÉE: Obtenir des détails sur une période (incluant weekends et jours fériés)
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
    
  onSubmit() {
    this.loading = true;

    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(form, files);
      
      const submittion = this.congeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.loading = false;
            this.activeModal.close('Success');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'CONGE_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'CONGE_ADD', payload: res.data});
            }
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

  /**
   * Méthode utilitaire pour réinitialiser le formulaire
   */
  resetForm() {
    this.form.reset();
    this.nbrJourTotal = 0;
    this.agentSelected = null;
    this.agent = null;
    this.congesStock = null;
    this.submitted = false;
    
    // Réinitialiser les valeurs par défaut
    this.form.patchValue({
      type: 'SPONTANEE',
      demandeur: 'LUI-MEME',
      structure: 'DIRECTION'
    });

    // Réinitialiser le FormArray
    while (this.conges.length !== 0) {
      this.conges.removeAt(0);
    }
    this.addPlans(); // Ajouter une période par défaut
  }

  get f() { return this.form.controls; }
  get conges() { return this.form.get('conges') as FormArray; }
}