import { Component } from '@angular/core';
import { environment } from '@env/environment';
import { Devis } from '@core/models/parc-auto/devis';
import { NgSelectConfig } from '@ng-select/ng-select';
import { BsLocaleService } from 'ngx-bootstrap/datepicker';
import { GlobalComponent } from 'src/app/global-component';
import { Ressource } from '@core/models/ressource/ressoure';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DevisService } from '@core/services/parc-auto/devis.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FormArray, FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-devis-add',
  templateUrl: './devis-add.component.html',
  styleUrl: './devis-add.component.scss'
})
export class DevisAddComponent {
  loading: boolean = false;
  title: string = '';
  step: number = 1; 
  
  form!: UntypedFormGroup;
  ressourceForm: FormGroup;
  ressourceFournisForm: FormGroup;
  tacheForm: FormGroup;
  
  tiers: Array<Fournisseur> = [];
  tiersList: Array<Fournisseur> = [];
  ressources: Ressource[] = [];
  devis: Devis;
  
  edit: boolean = false;
  submit: boolean = false;
  uniteSelected: string = '';
  ressourceSelected: any;
  garageSelected: any;
  
  files: any[] = [];
  inFiles: any[] = [];
  imageTacheName: any;
  selectTacheImage: any = "";
  
  total = 0;
  totalTtc = 0;
  indexA: number = 0;
  
  validation = GlobalComponent.validation;
  publicUrl = environment.publicUrl;

  constructor(
    public activeModal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private devisService: DevisService,
    private config: NgSelectConfig,
    private uploadService: FolderUploadService,
    private ressourceService: RessourceService,
    private fournisseurService: FournisseurService,
    private localeService: BsLocaleService
  ) {
    this.localeService.use('fr');
    this.edit = this.devisService.edit;
    this.title = (!this.edit) ? 'Ajouter un diagnostique' : 'Modifier le diagnostique';
    this.newForm();
    this.config.notFoundText = 'Aucun résultat';
    this.config.clearAllText = 'Effacer';
    this.config.addTagText = 'Ajouter';
    this.getRessources();
    this.getFournisseurs();
  }

  ngOnInit(): void {
    this.step = 1;
  }

  getRessources() {
    this.ressourceService.index(null, null, null, null, null, "budget").subscribe(res => {
      if (res) {
        this.ressources = res;
      }
    });
  }

  getFournisseurs() {
    this.fournisseurService.index().subscribe((res) => {
      this.tiers = res;
      this.tiersList = res;
    }, error => {});
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      fournisseur: [null, Validators.required],
      description: [null, Validators.required],
      montant: [null, Validators.required], 
      reparation: [this.devisService.reparation?.uuid],
      date: [null, Validators.required],
      datedevis: [null, Validators.required],
      ressourcesForm: this.formBuild.array([]),
      ressourcesFournis: this.formBuild.array([]),
      taches: this.formBuild.array([]),
    });

    this.ressourceForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      ressource: [null],
      designation: [null, Validators.required],
      unite: [null],
      pu: [null, Validators.required],
      quantite: [null, Validators.required],
      tva: [0], 
      montant: [null],
      provenance: ['GARAGE']
    });

    this.ressourceFournisForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      ressource: [null, Validators.required],
      libelle: [null],
      quantite: [null, Validators.required],
      designation: [null],
      unite: [null],
      provenance: ['SOGEDI']
    });

    this.tacheForm = this.formBuild.group({
      uuid: [null],
      id: [null],
      descriptionTache: [null, Validators.required],
      imageTache: [null], 
    });
  }

  goToNextStep() {
    if (this.step < 4) {
      this.step++;
    }
  }

  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  addItemTache() {
    if (this.tacheForm.valid) {
      this.taches.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          descriptionTache: [this.tacheForm.value.descriptionTache],
          imageTache: [this.tacheForm.value.imageTache],
          imageBase64: [this.selectTacheImage]
        })
      );
      this.tacheForm.reset();
      this.selectTacheImage = "";
    }
  }

  onDeleteTache(i: number) {
    this.taches.removeAt(i);
  }

  handleUpload(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        this.selectTacheImage = reader.result;
        this.tacheForm.patchValue({ imageTache: file.name });
      };
      this.imageTacheName = file;
    }
  }

  addRessource() {
    if (this.ressourceForm.valid) {
      const formValue = this.ressourceForm.value;
      const montantHT = formValue.pu * formValue.quantite;
      const montantTVA = montantHT * (formValue.tva / 100);
      const montantTTC = montantHT + montantTVA;
      this.r.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.indexA++],
          ressource: [formValue.ressource],
          designation: [formValue.designation],
          pu: [formValue.pu],
          tva: [formValue.tva],
          unite: [formValue.unite],
          quantite: [formValue.quantite],
          montantTTC: [montantTTC]
        })
      );

      this.updateTotals();
      this.ressourceForm.reset();
      this.ressourceForm.patchValue({ tva: 0 }); 
      this.ressourceSelected = null;
    }
  }

  onDeleteArticle(i: number) {
    this.r.removeAt(i);
    this.updateTotals();
  }

  onSelectRessource(event: any) {
    const selectedUuid = this.ressourceForm.get('ressource')?.value;
    if (!selectedUuid) {
      this.resetRessourceForm();
      return;
    }

    const ressource = this.ressources.find(item => item.uuid === selectedUuid);
    if (ressource) {
      this.ressourceForm.patchValue({
        designation: ressource.libelle || '',
        unite: ressource.unite || '',
        pu: ressource.prix || 0
      });
      this.ressourceSelected = ressource;
    } else {
      this.resetRessourceForm();
    }
  }

  resetRessourceForm() {
    this.ressourceForm.patchValue({
      designation: '',
      unite: '',
      pu: 0
    });
    this.ressourceSelected = null;
  }

  addRessourceFournis() {
    if (this.ressourceFournisForm.valid) {
      const formValue = this.ressourceFournisForm.value;
      
      this.ressourcesFournis.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.indexA++],
          ressource: [formValue.ressource],
          libelle: [this.getSelectedRessourceLibelle()],
          quantite: [formValue.quantite],
          designation: [formValue.designation]
        })
      );

      this.ressourceFournisForm.reset();
      this.ressourceSelected = null;
    }
  }

  onDeleteArticleFournir(i: number) {
    this.ressourcesFournis.removeAt(i);
  }

  onSelectRessourceFournis(event: any) {
    if (event) {
      this.ressourceFournisForm.patchValue({
        ressource: event.uuid,
        libelle: event.libelle,
        unite: event.unite
      });
      this.ressourceSelected = event;
      this.uniteSelected = event.unite;
    } else {
      this.ressourceFournisForm.patchValue({
        ressource: null,
        libelle: null,
        unite: null
      });
      this.ressourceSelected = null;
      this.uniteSelected = '';
    }
  }

  getSelectedRessourceLibelle(): string {
    if (this.ressourceSelected) {
      return this.ressourceSelected.libelle;
    }
    return this.ressourceFournisForm.value.designation || '';
  }
  updateTotals() {
    let totalHT = 0;
    let totalTTC = 0;

    this.r.value.forEach((item: any) => {
      const montantHT = item.pu * item.quantite;
      const montantTVA = montantHT * (item.tva / 100);
      totalHT += montantHT;
      totalTTC += (montantHT + montantTVA);
    });

    this.total = totalHT;
    this.totalTtc = totalTTC;
  }

  getTotalHT(): number {
    return this.total;
  }

  getTotalTTC(): number {
    return this.totalTtc;
  }

  getTotalTVA(): number {
    return this.totalTtc - this.total;
  }

  setGarageUuid(uuid: string) {
    if (uuid) {
      this.f['fournisseur'].setValue(uuid);
      this.garageSelected = this.tiers.find(t => t.uuid === uuid);
    } else {
      this.f['fournisseur'].setValue(null);
      this.garageSelected = null;
    }
  }

  isStepValid(stepNumber: number): boolean {
    switch (stepNumber) {
      case 1:
        return !!(this.f['fournisseur'].value && this.f['date'].value && this.f['description'].value);
      case 2:
        return !!(this.f['montant'].value && this.f['datedevis'].value);
      case 3:
        return true; 
      case 4:
        return true;
      default:
        return false;
    }
  }

  onSubmit() {
    this.submit = true;
    
    if (this.form.valid) {
      const formData = this.prepareFormData();
      const files = this.uploadService.getDataFolderUpload();
      const data = this.uploadService.onSaveFormData(formData, files);
      
      this.devisService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.activeModal.close('new');
            this.emitter.emit({
              action: this.edit ? 'DEVIS_UPDATED' : 'DEVIS_ADD', 
              payload: res.data
            });
          }
          this.emitter.stopLoading();
        },
        error => {
          console.error('Erreur lors de la sauvegarde:', error);
          this.emitter.stopLoading();
        }
      );
    } else {
      console.log('Formulaire invalide:', this.getFormErrors());
    }
  }

  prepareFormData(): any {
    const formData = { ...this.form.value };
    
    formData.totalHT = this.total;
    formData.totalTTC = this.totalTtc;
    formData.totalTVA = this.getTotalTVA();
    
    return formData;
  }

  getFormErrors(): any {
    const errors: any = {};
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      if (control && control.errors) {
        errors[key] = control.errors;
      }
    });
    return errors;
  }

  close() {
    this.form.reset();
    this.activeModal.dismiss('Cancel');
  }

  resetForm() {
    this.form.reset();
    this.step = 1;
    this.total = 0;
    this.totalTtc = 0;
    this.indexA = 0;
    this.selectTacheImage = "";
    this.ressourceSelected = null;
  }

get f() { return this.form.controls; }
get taches() { return this.form.get('taches') as FormArray; }
get c() { return this.tacheForm.controls; } 

get ressourcesForm() { return this.form.get('ressourcesForm') as FormArray; }
get r() { return this.ressourcesForm; }
get a() { return this.ressourceForm.controls; } 

get ressourcesFournis() { return this.form.get('ressourcesFournis') as FormArray; }
get b() { return this.ressourceFournisForm.controls; } 
}