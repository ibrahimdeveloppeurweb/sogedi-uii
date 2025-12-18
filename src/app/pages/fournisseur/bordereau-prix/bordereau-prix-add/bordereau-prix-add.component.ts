import { ActivatedRoute } from '@angular/router';
import { GlobalComponent } from 'src/app/global-component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Ressource } from '@core/models/ressource/ressoure';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Component, Input, input, OnInit } from '@angular/core';
import { BordereauPrix } from '@core/models/tiers/bordereau-prix';
import { EmitterService } from '@core/services/extra/emitter.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { FormBuilder, FormGroup, FormArray,Validators } from '@angular/forms';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { BordereauPrixService } from '@core/services/tiers/bordereau-prix.service';
import { TypeRessourceService } from '@core/services/ressource/type-ressource.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-bordereau-prix-add',
  templateUrl: './bordereau-prix-add.component.html',
  styleUrls: ['./bordereau-prix-add.component.scss']
})
export class BordereauPrixAddComponent implements OnInit {

  ressourceSelected: any;
  title: string = '';
  selectedType: any;
  prix: BordereauPrix;
  edit: boolean = false;
  
  form: FormGroup; 
  prixForm: FormGroup;
  
  submit: boolean = false;
  submitPrix: boolean = false; 
  loading: boolean = false;
  ressources: Ressource[] = [];
  @Input() tiers: Fournisseur;
  selectedRessource: Ressource[] = [];
  validation = GlobalComponent.validation;

  codeGestionSelected: string = '';
  uniteSelected: string = '';

  constructor(
    public activeModal: NgbActiveModal,
    private route: ActivatedRoute,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private typeService: TypeRessourceService,
    private ressourceService: RessourceService,
    private uploadService: FolderUploadService,
    private fournisseurService: FournisseurService,
    private bordereauPrixService: BordereauPrixService,
  ) {
    const tiersUuid = this.route.snapshot.params['id'] || this.fournisseurService.uuid;
    this.fournisseurService.uuid = tiersUuid;
    this.tiers = this.fournisseurService.uuid;
    
    this.edit = this.bordereauPrixService.edit;
    this.title = (!this.edit) ? 'Ajouter un nouveau prix' : 'Modifier le bordereaux de prix';
    this.newForm();
    this.getRessources();
  }
  
  ngOnInit() {
    this.editForm()
  }

  getRessources() {
    this.ressourceService.index(null, null, null, null).subscribe(
      (res: any) => {
        this.ressources = res;
        console.log('Ressources chargées:', this.ressources);
        this.ressources.forEach(r => {
          if (!r.codeGestion) {
            console.warn('Ressource sans code de gestion:', r);
          }
        });
      },
      error => {
        this.ressources = [];
      }
    );
  }

  editForm() {
    if (this.edit) {
      const data = {...this.bordereauPrixService.getBordereauPrix()};
      if (data) {
        const prixExistant = {
          type: data.type?.value || data.type,
          ressource: data.ressource?.[0]?.uuid || data.ressource,
          ressourceLibelle: data.ressource?.[0]?.libelle || '',
          codeGestion: data.codeGestion,
          ancienPrix: data.ancienPrix || 0,
          prixAchat: data.prixAchat,
          unite: data.unite,
          uuid: data.uuid 
        };

        const prixFormGroup = this.formBuild.group(prixExistant);
        this.prixBordereaux.push(prixFormGroup);
      }

      this.selectedType = data.type;
      if(data.type) {
        this.typeService.show(data.type.uuid).subscribe((res: any) => {
          this.ressources = res.data.ressources;
        },
        error => {});
      }
    }
  }

  selectRessource($event: any) {
    const selectedUuid = this.prixForm.get('ressource')?.value;
    
    if (!selectedUuid) {
      this.resetRessourceFields();
      return;
    }
  
    const dataRecup = this.ressources.find(item => item.uuid === selectedUuid);
  
    if (dataRecup) {
      const codeGestion = dataRecup.codeGestion && dataRecup.codeGestion.trim() !== '' 
        ? dataRecup.codeGestion 
        : `AUTO_${dataRecup.libelle?.substring(0, 5).toUpperCase()}_${Date.now()}`;
      
      const unite = dataRecup.unite && dataRecup.unite.trim() !== '' 
        ? dataRecup.unite 
        : 'UNITE';
  
      this.codeGestionSelected = codeGestion;
      this.uniteSelected = unite;
      this.ressourceSelected = dataRecup;

      this.prixForm.patchValue({
        codeGestion: codeGestion,
        unite: unite
      });
  
    } else {
      console.warn('Ressource non trouvée pour UUID:', selectedUuid);
      this.resetRessourceFields();
    }
  }

  addPrixBordereau(): void {
    this.submitPrix = true;
    this.markFormGroupTouched(this.prixForm);
    
    if (this.prixForm.valid) {
      const formValue = this.prixForm.value;
      const ressource = this.ressources.find(r => r.uuid === formValue.ressource);
      const existe = this.prixBordereaux.value.find(item => 
        item.ressource === formValue.ressource
      );
      
      if (existe) {
        Swal.fire('Attention !', 'Cette ressource a déjà été ajoutée à la liste !', 'warning');
        this.submitPrix = false;
        return;
      }
      
      const nouveauPrix = {
        ressource: formValue.ressource,
        ressourceLibelle: ressource?.libelle || '',
        codeGestion: formValue.codeGestion,
        ancienPrix: parseFloat(formValue.ancienPrix) || 0,
        prixAchat: parseFloat(formValue.prixAchat),
        unite: formValue.unite,
        tiers: this.tiers
      };
      
      const prixFormGroup = this.formBuild.group(nouveauPrix);
      this.prixBordereaux.push(prixFormGroup);
      this.resetPrixForm();
      this.submitPrix = false;
    } else {
      Object.keys(this.prixForm.controls).forEach(key => {
        const control = this.prixForm.get(key);
        if (control && control.errors) {
        }
      });
      this.submitPrix = false;
    }
  }
  onDeletePrixBordereau(i) {this.prixBordereaux.removeAt(i); }

  resetRessourceFields(): void {
    this.prixForm.patchValue({
      ressource: null,
      codeGestion: '',
      unite: ''
    });
    this.codeGestionSelected = '';
    this.uniteSelected = '';
    this.ressourceSelected = null;
  }

  resetPrixForm(): void {
    this.prixForm.reset();
    this.resetRessourceFields();
    this.submitPrix = false;
  }

  resetAllForms(): void {
    if (this.prixBordereaux.length > 0) {
      if (confirm('Êtes-vous sûr de vouloir vider tous les prix ?')) {
        this.form.reset();
        this.prixBordereaux.clear();
        this.resetPrixForm();
      }
    } else {
      this.resetPrixForm();
    }
  }

  onClose() {
    this.form.reset()
    this.activeModal.close('ferme');
  }

  onSubmit() {
    this.submit = true;
    
    if (this.prixBordereaux.length === 0) {
      alert('Veuillez ajouter au moins un prix avant d\'enregistrer');
      return;
    }

    if (this.form.valid) {
      const prixData = this.prixBordereaux.value;
      if (this.edit && prixData.length === 1) {
        const data = {
          ...prixData[0],
          tiers: this.tiers
        };
        const form = this.uploadService.onSaveFileUpload(data, null);
        this.bordereauPrixService.add(form).subscribe(
          res => {
            if (res.status === 'success') {
              this.activeModal.close('new');
              this.activeModal.dismiss();
              this.emitter.emit({ action: 'BORDEREAU_UPDATED', payload: res.data });
            }
            this.emitter.stopLoading();
          },
          error => {
            console.error('Erreur lors de la sauvegarde:', error);
          }
        );
      } else {
        const promises = prixData.map((prix: any) => {
          const data = {
            ...prix,
            tiers: this.tiers
          };
          const form = this.uploadService.onSaveFileUpload(data, null);
          return this.bordereauPrixService.add(form).toPromise();
        });

        Promise.all(promises).then(
          responses => {
            this.activeModal.close('new');
            this.activeModal.dismiss();
            this.emitter.emit({ action: 'BORDEREAU_ADD_MULTIPLE', payload: responses });
            this.emitter.stopLoading();
          }
        ).catch(
          error => {
            console.error('Erreur lors de la sauvegarde multiple:', error);
            this.emitter.stopLoading();
          }
        );
      }
    } else {
      return;
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      prixBordereaux: this.formBuild.array([])
    });

    this.prixForm = this.formBuild.group({
      ressource: [null, [Validators.required]],
      codeGestion: [''],
      ancienPrix: [0],
      prixAchat: [null, [Validators.required, Validators.min(0)]],
      unite: ['', [Validators.required]],
      compositeItem: [null],
    });
  }

  get f() {
    return this.form.controls;
  }

  get pf() {
    return this.prixForm.controls;
  }

  get prixBordereaux(): FormArray {
    return this.form.get('prixBordereaux') as FormArray;
  }

  private getFormErrors(): any {
    const errors: any = {};
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      if (control && control.errors) {
        errors[key] = control.errors;
      }
    });
    return errors;
  }
  
  markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control) {
        control.markAsTouched();
        if (control instanceof FormGroup) {
          this.markFormGroupTouched(control);
        }
      }
    });
  }
}