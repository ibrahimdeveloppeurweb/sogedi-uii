import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { Decompte } from '@core/models/projet/decompte';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { DecompteService } from '@core/services/projet/decompte.service';
import { environment } from '@env/environment';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-decompte-add',
  templateUrl: './decompte-add.component.html',
  styleUrl: './decompte-add.component.scss'
})
export class DecompteAddComponent implements OnInit {
  publicUrl = environment.publicUrl;
  title: string = "";
  montantC: any = 0;
  montantR: any = 0;
  montantP: any = 0;
  totalTva: any = 0;
  totalTTC: any = 0;
  totalHT: any = 0;
  decompte: Decompte;
  form: FormGroup;
  ordonnancementForm: FormGroup;
  theming = GlobalComponent.theming;
  edit: boolean = false;
  submit: boolean = false;
  required = Globals.required;
  detailsAv: string = "Montant HT généré lors de l'attachement * Avance de démarrage %";
  detailsR: string = "Montant HT généré lors de l'attachement * Retenue de garantie %";
  detailsPe: string = "Montant HT généré lors de l'attachement * Pénalité %";
  detailsTo: string = "Montant HT généré lors de l'attachement - Montant Retenu de garantie HT - Montant Pénalité";
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;

  constructor(
    public modal: NgbActiveModal,
    public router: Router,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private decompteService: DecompteService,
    private uploadService: FolderUploadService
  ) {
    this.edit = this.decompteService.edit;
    this.decompte = this.decompteService.getDecompte();
    
    console.log('Decompte récupéré:', this.decompte);
    
    // Vérifier si le décompte existe et initialiser le titre
    if (this.decompte && this.decompte.numero) {
      this.title = `Ajouter les pièces justificatives pour le décompte N : ${this.decompte.numero}`;
    } else {
      this.title = "Ajouter les pièces justificatives pour le décompte";
    }
    
    this.newForm();
  }

  ngOnInit(): void {
    this.editForm();
    this.calculMontant();
  }

  newForm() {
    console.log("this.decompte?.details", this.decompte?.details);

    // Vérifications de sécurité avec l'opérateur de navigation sécurisé
    let retenueGarantie = 0;
    let prcPenalite = 0;
    let prcAvanceDemarrage = 0;

    // Vérifier l'existence des propriétés avant de les utiliser
    if (this.decompte?.details?.contrat) {
      retenueGarantie = this.decompte.details.contrat.retenueGarantie || 0;
      prcPenalite = this.decompte.details.contrat.prcPenalite || 0;
      prcAvanceDemarrage = this.decompte.details.contrat.prcAvance || 0;
    }

    console.log("Valeurs extraites:", { retenueGarantie, prcPenalite, prcAvanceDemarrage });

    this.ordonnancementForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      libelle: ["", [Validators.required]],
      annee: ["", [Validators.required]],
      partTresor: [0, [Validators.required]],
      partDon: [0, [Validators.required]],
      partEmprunt: [0, [Validators.required]]
    });

    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      montant: [this.decompte?.montant || 0],
      prcRetenuGarantie: [retenueGarantie],
      prcPenalite: [prcPenalite],
      prcAvanceDemarrage: [prcAvanceDemarrage],
      numCompteC: [null],
      numCompteB: [null],
      domicileBancaire: [null],
      imputBudgetaire: [null],
      financeTresor: [0],
      financeDon: [0],
      financeEmprunt: [0],
      ordonnancements: this.formBuild.array([]),
      ordonnancementsDeleted: this.formBuild.array([])
    });

    // Calculer les montants seulement si le décompte existe
    if (this.decompte && this.decompte.montantG) {
      this.calculMontant();
    }

    console.log("Formulaire initialisé:", this.form.value);
  }

  editForm() {
    if (!this.decompte) {
      console.warn('Aucun décompte à éditer');
      return;
    }

    const data = { ...this.decompte };
    
    // Calculer montantC seulement si les données existent
    if (data.montantG && this.f['prcAvanceDemarrage']?.value) {
      this.montantC = (this.f['prcAvanceDemarrage'].value * data.montantG) / 100;
    }

    this.form.patchValue(data);
    this.f['montant'].setValue(data.montant || 0);

    // Vérifications de sécurité pour details.contrat
    if (data.details?.contrat) {
      this.f['prcPenalite'].setValue(
        data.prcPenalite == 0 ? data.details.contrat.prcPenalite || 0 : data.prcPenalite
      );
      this.f['prcRetenuGarantie'].setValue(
        data.prcRetenuGarantie == 0 ? data.details.contrat.retenueGarantie || 0 : data.prcRetenuGarantie
      );
      this.f['prcAvanceDemarrage'].setValue(
        data.prcAvanceDemarrage == 0 ? data.details.contrat.prcAvance || 0 : data.prcAvanceDemarrage
      );
    }

    // Gestion des fichiers
    if (data.folder) {
      this.filesContent = this.uploadService.onLoadFiles(data.folder);
      this.files = this.filesContent?.files || [];
      this.inFiles = this.filesContent?.inFiles || [];
    }

    console.log("Formulaire édité:", this.f);

    // Gestion des ordonnancements existants
    if (data.ordonnancements && data.ordonnancements.length > 0) {
      data.ordonnancements.forEach(item => {
        this.ordonnancements.push(
          this.formBuild.group({
            id: [null],
            uuid: [item.uuid],
            libelle: [item.libelle],
            annee: [item.annee],
            partTresor: [item.partTresor],
            partDon: [item.partDon],
            partEmprunt: [item.partEmprunt]
          })
        );
      });
    }

    this.calculMontant();
  }

  onMontant() {
    // Vérifications de sécurité
    if (!this.decompte?.attachementProjet?.devisQuantitatif?.resteAvance) {
      Swal.fire(
        "Attention !",
        "Veuillez renseigner le décompte zéro avant de renseigner un pourcentage d'avance.",
        "warning"
      );
      this.f['prcAvanceDemarrage'].setValue(0);
      this.montantC = 0;
      return;
    }

    if (this.montantC > this.decompte.attachementProjet.devisQuantitatif.resteAvance) {
      Swal.fire(
        "Attention !",
        "Le montant d'avance final est supérieur au montant d'avance restant. Veuillez renseigner un pourcentage d'avance de démarrage moins élevé!",
        "warning"
      );
      this.f['prcAvanceDemarrage'].setValue(0);
      this.f['prcRetenuGarantie'].setValue(0);
      this.f['prcPenalite'].setValue(0);
      this.montantC = 0;
      return;
    }
    
    this.calculMontant();
  }

  calculMontant() {
    // Vérifications de sécurité avant les calculs
    if (!this.decompte || !this.decompte.montantG) {
      console.warn('Impossible de calculer: données manquantes');
      return;
    }

    // Récupérer les valeurs avec des fallbacks sécurisés
    const prcPenalite = this.decompte.details?.contrat?.prcPenalite || 0;
    const retenueGarantie = this.decompte.details?.contrat?.retenueGarantie || 0;

    // Calculs sécurisés
    this.montantC = this.f['prcAvanceDemarrage']?.value > 0
      ? ((this.decompte.montantG * this.f['prcAvanceDemarrage'].value) / 100).toFixed(0)
      : 0;

    this.montantP = prcPenalite > 0
      ? ((this.decompte.montantG * prcPenalite) / 100).toFixed(0)
      : 0;

    this.montantR = retenueGarantie > 0
      ? ((this.decompte.montantG * retenueGarantie) / 100).toFixed(0)
      : 0;

    // Calculs des totaux
    const montantGNum = Number(this.decompte.montantG) || 0;
    const montantPNum = Number(this.montantP) || 0;
    const montantRNum = Number(this.montantR) || 0;

    const totalt = montantGNum - montantPNum - montantRNum;
    const totalTva = totalt * 0.18;
    const totalTtc = totalt + totalTva;

    this.totalHT = totalt.toFixed(0);
    this.totalTva = totalTva.toFixed(0);
    this.totalTTC = totalTtc.toFixed(0);

    console.log('Calculs effectués:', {
      montantC: this.montantC,
      montantP: this.montantP,
      montantR: this.montantR,
      totalHT: this.totalHT,
      totalTva: this.totalTva,
      totalTTC: this.totalTTC
    });
  }

  onChange() {
    if (!this.decompte || !this.decompte.montantG) {
      console.warn('Impossible de calculer: données manquantes');
      return;
    }

    // Recalcul avec les nouvelles valeurs du formulaire
    this.montantP = this.f['prcPenalite']?.value > 0
      ? ((this.decompte.montantG * this.f['prcPenalite'].value) / 100).toFixed(0)
      : 0;

    this.montantR = this.f['prcRetenuGarantie']?.value > 0
      ? ((this.decompte.montantG * this.f['prcRetenuGarantie'].value) / 100).toFixed(0)
      : 0;

    this.montantC = this.f['prcAvanceDemarrage']?.value > 0
      ? ((this.decompte.montantG * this.f['prcAvanceDemarrage'].value) / 100).toFixed(0)
      : 0;

    // Recalcul des totaux
    const montantGNum = Number(this.decompte.montantG) || 0;
    const montantPNum = Number(this.montantP) || 0;
    const montantRNum = Number(this.montantR) || 0;

    const totalt = montantGNum - montantPNum - montantRNum;
    const totalTva = totalt * 0.18;
    const totalTtc = totalt + totalTva;

    this.totalHT = totalt.toFixed(0);
    this.totalTva = totalTva.toFixed(0);
    this.totalTTC = totalTtc.toFixed(0);

    console.log('Recalcul onChange:', {
      montantR: this.montantR,
      montantP: this.montantP,
      montantC: this.montantC
    });
  }

  onSubmit() {
    this.submit = true;
    
    if (this.form.valid) {
      // Vérifications de sécurité avant soumission
      if (!this.decompte?.attachementProjet?.devisQuantitatif?.resteAvance) {
        Swal.fire(
          "Erreur !",
          "Données du décompte incomplètes. Impossible de soumettre.",
          "error"
        );
        this.submit = false;
        return;
      }

      if (this.montantC > this.decompte.attachementProjet.devisQuantitatif.resteAvance) {
        Swal.fire(
          "Attention !",
          "Le montant d'avance final est supérieur au montant d'avance restant. Veuillez renseigner un pourcentage d'avance de démarrage moins élevé!",
          "warning"
        );
        this.f['prcAvanceDemarrage'].setValue(0);
        this.submit = false;
        return;
      }

      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload();
      const file = this.uploadService.getDataFileUpload();
      const data = this.uploadService.onSaveFormData(form, files, file);
      
      this.decompteService.justificatif(data).subscribe({
        next: (res) => {
          if (res.status === "success") {
            this.uploadService.setDataForFolderUpload(null);
            this.modal.close("new");
            this.emitter.emit({
              action: "DECOMPTE_JUSTIFICATIF",
              payload: res.data
            });
          }
          this.emitter.stopLoading();
          this.submit = false;
        },
        error: (error) => {
          console.error('Erreur lors de la soumission:', error);
          this.emitter.stopLoading();
          this.submit = false;
        }
      });
    } else {
      this.submit = false;
      Swal.fire(
        "Erreur de validation",
        "Veuillez corriger les erreurs dans le formulaire.",
        "error"
      );
    }
  }

  addOrdonnancement() {
    if (this.ordonnancementForm.valid) {
      this.ordonnancements.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          libelle: [this.ordonnancementF['libelle'].value],
          annee: [this.ordonnancementF['annee'].value],
          partTresor: [this.ordonnancementF['partTresor'].value],
          partDon: [this.ordonnancementF['partDon'].value],
          partEmprunt: [this.ordonnancementF['partEmprunt'].value]
        })
      );
      
      // Réinitialiser le formulaire d'ordonnancement
      this.ordonnancementForm.reset({
        id: null,
        uuid: null,
        libelle: "",
        annee: "",
        partTresor: 0,
        partDon: 0,
        partEmprunt: 0
      });
    }
  }

  onDeleteOrdonnancement(item: any, i: number) {
    this.ordonnancements.removeAt(i);
    
    // Ajouter à la liste des supprimés seulement si l'item a un UUID
    if (item.value?.uuid) {
      this.ordonnancementsDeleted.push(
        this.formBuild.group({
          uuid: [item.value.uuid]
        })
      );
    }
  }

  onLoad() {
    this.modalService.dismissAll();
    this.decompteService
      .index(this.route.snapshot.params['id'])
      .subscribe(res => {
        // this.decompte = res;
      });
  }

  onClose() {
    this.form.reset();
    this.modal.close("ferme");
  }

  // Getters sécurisés
  get f() {
    return this.form.controls;
  }

  get ordonnancementF() {
    return this.ordonnancementForm.controls;
  }

  get ordonnancements() {
    return this.form.get("ordonnancements") as FormArray;
  }

  get ordonnancementsDeleted() {
    return this.form.get("ordonnancementsDeleted") as FormArray;
  }

  // Méthodes utilitaires pour le template
  get isDecompteValid(): boolean {
    return !!(this.decompte && this.decompte.montantG);
  }

  get canCalculate(): boolean {
    return this.isDecompteValid && !!(this.decompte.details);
  }

  // Formatage sécurisé des montants
  formatMontant(montant: any): string {
    const num = Number(montant) || 0;
    return num.toLocaleString('fr-FR');
  }
}