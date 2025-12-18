import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlerteZone } from '@core/models/alerte-zone/alerte-zone';
import { Agent } from '@core/models/rh/agent';
import { RapportTraitementService } from '@core/services/alerte-zone/rapport-traitement.service';
import { RapportTraitementPayload } from '@core/models/alerte-zone/rapport-traitement';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { EmitterService } from '@core/services/extra/emitter.service';

@Component({
  selector: 'app-rapport-traitement-add',
  templateUrl: './rapport-traitement-add.component.html',
  styleUrls: ['./rapport-traitement-add.component.scss']
})
export class RapportTraitementAddComponent implements OnInit {

  form: FormGroup;
  loading = false;
  submit = false;
  edit = false;
  title = '';
  modalRefData: any;

  // File upload properties
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  alerteSelected: AlerteZone | null = null;
  agentSelected: Agent | null = null;

  // Documents recommandés pour les rapports
  piecesJustificatives = [
    { label: 'Photos avant/après traitement' },
    { label: 'Rapport d\'intervention détaillé' },
    { label: 'Factures et reçus des réparations' },
    { label: 'Certificats de conformité' },
    { label: 'Analyses et tests effectués' },
    { label: 'Documents techniques utilisés' },
    { label: 'Procès-verbaux de vérification' },
    { label: 'Attestations de réparation' }
  ];

  constructor(
    public activeModal: NgbActiveModal,
    private fb: FormBuilder,
    private rapportService: RapportTraitementService,
    private uploadService: FolderUploadService,
    private emitter: EmitterService
  ) {
    this.edit = this.rapportService.edit || false;
    this.title = (!this.edit) 
      ? 'Créer un nouveau rapport de traitement' 
      : 'Modifier le rapport';
    this.newForm();
  }

  ngOnInit(): void {
    if (this.modalRefData?.alerte) {
      // Pre-fill from AlerteZoneListComponent
      setTimeout(() => {
        this.setAlerteUuid(this.modalRefData.alerte.uuid);
        if (this.modalRefData.alerte.agentAssigne) {
          this.setAgentUuid(this.modalRefData.alerte.agentAssigne.uuid);
        }
      }, 100);
    }
    this.editForm();
  }

  newForm(): void {
    this.form = this.fb.group({
      uuid: [null],
      id: [null],
      alerteZone: [null, Validators.required],
      agent: [null, Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      actions_entreprises: [''],
      recommandations: [''],
      duree_traitement: [''],
      ressources_utilisees: [''],
      cout_traitement: [null, [Validators.min(0)]],
      date_debut_traitement: [null],
      date_fin_traitement: [null],
      observations: [''],
      suivi_requis: [false],
      date_prochaine_verification: [null],
      note_satisfaction: [null, [Validators.min(0), Validators.max(5)]],
      probleme_resolu: [true]
    });

    // Watch for suivi_requis changes to conditionally validate date_prochaine_verification
    this.form.get('suivi_requis')?.valueChanges.subscribe(value => {
      const dateField = this.form.get('date_prochaine_verification');
      if (value) {
        dateField?.setValidators([Validators.required]);
      } else {
        dateField?.clearValidators();
        dateField?.setValue(null);
      }
      dateField?.updateValueAndValidity();
    });
  }

  editForm(): void {
    if (this.edit) {
      const data = { ...this.rapportService.getRapportTraitement() };
      
      // Convert dates to proper format for datetime-local inputs
      const formatDateForInput = (date: string | Date | null): string | null => {
        if (!date) return null;
        const d = new Date(date);
        if (isNaN(d.getTime())) return null;
        return d.toISOString().slice(0, 16);
      };

      const formatDateForDateInput = (date: string | Date | null): string | null => {
        if (!date) return null;
        const d = new Date(date);
        if (isNaN(d.getTime())) return null;
        return d.toISOString().slice(0, 10);
      };

      this.alerteSelected = data.alerteZone || null;
      this.agentSelected = data.agent || null;

      this.form.patchValue({
        uuid: data.uuid,
        id: data.id,
        description: data.description || '',
        actions_entreprises: data.actions_entreprises || '',
        recommandations: data.recommandations || '',
        duree_traitement: data.duree_traitement || '',
        ressources_utilisees: data.ressources_utilisees || '',
        cout_traitement: data.cout_traitement || null,
        date_debut_traitement: formatDateForInput(data.date_debut_traitement),
        date_fin_traitement: formatDateForInput(data.date_fin_traitement),
        observations: data.observations || '',
        suivi_requis: data.suivi_requis || false,
        date_prochaine_verification: formatDateForDateInput(data.date_prochaine_verification),
        note_satisfaction: data.note_satisfaction || null,
        probleme_resolu: data.probleme_resolu !== undefined ? data.probleme_resolu : true
      });

      this.f['alerteZone'].setValue(data.alerteZone?.uuid);
      this.f['agent'].setValue(data.agent?.uuid);

      // Load existing files if in edit mode
      if (data.folder) {
        this.filesContent = this.uploadService.onLoadFiles(data.folder);
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;
      }
    }
  }

  setAlerteUuid(uuid: string): void {
    if (uuid) {
      this.f['alerteZone'].setValue(uuid);
    } else {
      this.f['alerteZone'].setValue(null);
    }
  }

  setAgentUuid(uuid: string): void {
    if (uuid) {
      this.f['agent'].setValue(uuid);
    } else {
      this.f['agent'].setValue(null);
    }
  }

  onSubmit(): void {
    this.submit = true;
    
    if (this.form.valid) {
      const formValue = this.form.value;
      
      // Prepare payload according to backend expectations
      const rapportData = {
        ...formValue,
        alerte_uuid: formValue.alerteZone,
        agent_uuid: formValue.agent,
        statut: formValue.probleme_resolu ? 'RESOLU' : 'EN_COURS'
      };

      // Remove the UI-specific fields that shouldn't be sent to backend
      delete rapportData.alerteZone;
      delete rapportData.agent;

      const files = this.uploadService.getDataFolderUpload();
      const form = this.uploadService.onSaveFormData(rapportData, files, null);

      this.loading = true;
      this.rapportService.create(form).subscribe(
        res => {
          if (res.status === 'success') {
            this.activeModal.close('ferme');
            
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'RAPPORT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'RAPPORT_CREATED', payload: res.data });
            }
          }
          this.loading = false;
          this.emitter.stopLoading();
        },
        error => {
          this.loading = false;
          console.error('Erreur lors de la création du rapport:', error);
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

  close(): void {
    this.form.reset();
    this.activeModal.dismiss('Cancel');
  }

  resetForm(): void {
    this.form.reset();
    this.newForm();
    this.files = [];
    this.inFiles = [];
    this.submit = false;
  }

  // Getter for form controls
  get f() { 
    return this.form.controls; 
  }

  // Helper method to check if a field has errors
  hasFieldError(fieldName: string): boolean {
    const field = this.form.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched || this.submit));
  }

  // Helper method to get field error message
  getFieldError(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (field && field.errors) {
      if (field.errors['required']) {
        return 'Ce champ est requis.';
      }
      if (field.errors['minlength']) {
        return `Ce champ doit contenir au moins ${field.errors['minlength'].requiredLength} caractères.`;
      }
      if (field.errors['min']) {
        return `La valeur doit être supérieure ou égale à ${field.errors['min'].min}.`;
      }
      if (field.errors['max']) {
        return `La valeur doit être inférieure ou égale à ${field.errors['max'].max}.`;
      }
    }
    return '';
  }

  // Helper methods for ui-switch
  onProblemeResoluChange(value: boolean): void {
    this.form.get('probleme_resolu')?.setValue(value);
    this.form.get('probleme_resolu')?.markAsTouched();
  }

  onSuiviRequisChange(value: boolean): void {
    this.form.get('suivi_requis')?.setValue(value);
    this.form.get('suivi_requis')?.markAsTouched();
  }

  get problemeResoluValue(): boolean {
    return this.form.get('probleme_resolu')?.value || false;
  }

  get suiviRequisValue(): boolean {
    return this.form.get('suivi_requis')?.value || false;
  }
}