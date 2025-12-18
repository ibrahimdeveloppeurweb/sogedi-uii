import { DevisRessourceService } from '@core/services/tiers/devis-ressource.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, UntypedFormGroup, Validators } from '@angular/forms';
import { DevisTiers } from '@core/models/tiers/devis';
import { SousFamille } from '@core/models/ressource/sousFamille';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { SousFamilleService } from '@core/services/ressource/sous-famille.service';
// import { DateHelperService } from '@theme/shared/utils/date-helper.service';
// import { Globals } from '@theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
import { ConditionPaiementService } from '@core/services/setting/condition-paiement.service';
import { ConditionPaiement } from '@core/models/setting/condition-paiement';
import { Router } from '@angular/router';
// import { WizardComponent } from 'angular-archwizard';
import { Ressource } from '@core/models/ressource/ressoure';
import { NgWizardComponent } from 'ng-wizard';
import { GlobalComponent } from 'src/app/global-component';
import { DateHelperService } from '@core/helpers/date-helper.service';
import { DemandePrix } from '@core/models/tiers/demande-prix';

@Component({
  selector: 'app-devis-add',
  templateUrl: './devis-add.component.html',
  styleUrls: ['./devis-add.component.scss']
})
export class DevisAddComponent implements OnInit {

  @ViewChild(NgWizardComponent, { static: false }) public wizard: NgWizardComponent;
  form!: UntypedFormGroup;
  // form: FormGroup;
  ressourcesForm: FormGroup;
  validation = GlobalComponent.validation;
  title: string = '';
  step: any;
  devis: DevisTiers;
  edit: boolean = false;
  submit: boolean = false;
  loading: boolean = false;
  ressourcesList: Ressource[] = [];
  ressource: Ressource
  sousFamilles: Array<SousFamille> = [];
  data: Ressource
  value: any
  fournisseur: Fournisseur;
  selectedSousFamille: SousFamille;
  totalRemise: number = 0;
  totalHt: number = 0;
  totalTtc: number = 0;
  totalTva: number = 0;
  total: number = 0;
  Total: number = 0
  Remise: number = 0
  TVA: number = 0
  nomTiers: string = ''
  codeTiers: string = ''
  Ressources: any[] =[]
  Devises = [
    { label: "XOF (XOF)", value: "XOF" },
    { label: "DOLLARS ($)", value: "DOLLARS" },
    { label: "EURO (€)", value: "EURO" },
  ];
  Conditions = [
    {value: 'PAIEMENT_COMMANDE', label: 'Paiement à la commande'},
    {value: 'PAIEMENT_LIVRAISON', label: 'Paiement à la livraison'},
    {value: 'PAIEMENT_FACTURE', label: 'Paiement à la réception de la facture'},
    {value: 'PAIEMENT_TERME', label: 'Paiement à terme'},
  ]
  Modes = [
    {value: 'ESPECE', label: 'Espèce'},
    {value: 'CAISSE', label: 'Caisse'},
    {value: 'CHEQUE', label: 'Chèque'},
    {value: 'VIREMENT', label: 'Virement'},
  ]

  // config: AngularEditorConfig = {
  //   editable: true,
  //   spellcheck: true,
  //   height: '15rem',
  //   minHeight: '5rem',
  //   placeholder: 'Entrer le text ici...',
  //   translate: 'no',
  //   defaultFontName: 'Arial',
  //   customClasses: [
  //     {
  //       name: "quote",
  //       class: "quote",
  //     },
  //     {
  //       name: 'redText',
  //       class: 'redText'
  //     },
  //     {
  //       name: "titleText",
  //       class: "titleText",
  //       tag: "h1",
  //     },
  //   ]
  // };
  
  quotations: any[] = [];
  selectedQuotation: any;
  selectedCondition: any;
  conditionsP: ConditionPaiement[] = []

  stepInformation: boolean = false;
  stepRessource: boolean = false;
  tiers: any;
  public filesList = [];
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  fileContent: any;
  currentDate: any = null;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private devisService: DevisTiersService,
    private ressourceService: RessourceService,
    private uploadService: FolderUploadService,
    private sousFamilleService: SousFamilleService,
    private fournisseurService: FournisseurService,
    private devisRessourceService: DevisRessourceService,
    private demandeQuotationService: DemandeCotationService,
    private conditionPaiementService: ConditionPaiementService,
    private router: Router
  ) {
    this.fournisseur = this.fournisseurService.getFournisseur();
    console.log("le fournisseur")
    console.log(this.fournisseur)
    this.edit = this.devisService.edit;
    this.title = (!this.edit) ? 'Ajouter un nouveau devis' : 'Modifier le devis '
    this.currentDate = new Date();

    this.getSousFamille();
    this.getFournisseur();
    this.getRessources();
    this.getQuotation();
    this.getConditionsP();
    this.newForm();

   }

  ngOnInit() {
    this.editForm()
    this.step = 1;
  }

  getConditionsP() {
    this.emitter.loading();
    this.conditionPaiementService.index().subscribe(res => {
      this.conditionsP = res;
    }, error => { });
  }
  getSousFamille() {
    this.emitter.loading();
    this.sousFamilleService.index().subscribe(res => {
      this.emitter.stopLoading();
      return this.sousFamilles = res;
    }, error => {});
  }

  getFournisseur() {
    this.emitter.loading();
    if(this.fournisseurService.uuid !== null && this.fournisseurService.uuid ! == ''){
      this.fournisseurService.show(this.fournisseurService.uuid).subscribe((res: any) => {
        this.emitter.stopLoading();
        this.nomTiers = res.title
        this.codeTiers = res.code
      })
    }
  }

  goToNextStep() {
    if (this.step === 2) {
      // this.stepInfo();
    } else {
      this.step++;
    }
  }

  goToPreviousStep() {
    if (this.step > 1) {
      this.step--;
    }
  }

  getRessources() {
    this.emitter.loading();
    this.ressourceService.index(null).subscribe(res => {
      this.emitter.stopLoading();
      this.Ressources = res;
    }, error => { });
  }

  // getQuotation() {
  //   this.emitter.loading();
  //   this.demandeQuotationService.index(this.fournisseurService.uuid, null).subscribe((res: any) => {
  //     this.emitter.stopLoading();
  //     res.forEach(elt => {
  //       elt.isExpired = (new Date(elt.dateEcheance) < this.currentDate)?true:false;
  //       if((elt.etat === 'VALIDE' || elt.etat === 'TRANSMIS') && !elt.isExpired) {
  //         this.quotations.push(elt)
  //       }
  //     });
  //     let quotationUuid = this.devisService.quotationUuid;
  //     if(quotationUuid !== null) this.onChangeCotation(quotationUuid)
  //   })
  // }

  // getQuotation() {
  //   this.emitter.loading();
  //   this.demandeQuotationService.index(this.fournisseurService.uuid, null).subscribe((res: any) => {
  //     this.emitter.stopLoading();
  //     res.forEach(elt => {
  //       elt.isExpired = (new Date(elt.dateEcheance) < this.currentDate)?true:false;
  //       if((elt.etat === 'VALIDE' || elt.etat === 'TRANSMIS') && !elt.isExpired) {
  //         this.quotations.push(elt)
  //       }
  //     });
  //     let quotationUuid = this.devisService.quotationUuid;
  //     if(quotationUuid !== null) this.onChangeCotation(quotationUuid)
  //   })
  // }

  getQuotation() {
    this.emitter.loading();
    this.quotations = [];
    this.demandeQuotationService.index(this.fournisseurService.uuid, null).subscribe((res: any) => {
      this.emitter.stopLoading();
      if (res && Array.isArray(res)) {
        // Retourner uniquement les quotations transmis
        this.quotations = res.filter(elt => elt.etat === 'TRANSMIS');
      }
    });
  }

  // getQuotation() {
  //   this.emitter.loading();
  //   this.quotations = [];
  //   this.demandeQuotationService.index(this.fournisseurService.uuid, null).subscribe(res => {
  //     if (res) {
  //       this.quotations = res;
  //     }
  //   });
  // }


  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      libelle: [null, [Validators.required]],
      condition: [null, [Validators.required]],
      modePaiement: [null, [Validators.required]],
      devise: ['XOF', [Validators.required]],
      delai: [null, [Validators.required]],
      date: [null],
      description: [null],
      tiers: [this.fournisseurService.uuid],
      remise: [0],
      montantRemise: [0],
      montantHT: [0],
      montantFinalHT: [0],
      montantTTC: [0],
      quotation: [null, [Validators.required]],
      etat: ['ATTENTE'],
      status: ['BROUILLON'],
      origine: 'SIG',
      options: this.formBuild.array([]),
      ressources: this.formBuild.array([]),
    })
    this.ressourcesForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      sousfamille: [null],//, [Validators.required]
      ressource: [null],//, [Validators.required]
      ressourceName: [null],
      prixUnitaire: [null],//, [Validators.required]
      quantite: [null],//, [Validators.required]
      unite: [null],
      tva: [null],
      remise: [null],
      total: [null],
    })
  }

  editForm() {
    if (this.edit) {
      const data = {...this.devisService.getDevis()};
      console.log(data);
      data.date = DateHelperService.getFormatFrenchDateTimeInverse(data.date);
      this.form.patchValue(data);
      this.f['quotation'].setValue(data.quotation ? data.quotation.uuid : null);
      this.f['condition'].setValue(data.condition ? data.condition.uuid : null);
      const ressources = data.ressources;
      ressources.forEach((item) => {
        this.ressources.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            sousfamille: [item.ressource.sousFamille, [Validators.required]],
            ressourceName: [item.ressource.libelle, [Validators.required]],
            ressource: [item.ressource, [Validators.required]],
            quantite: [item.quantite, [Validators.required]],
            prixUnitaire: [item.prixUnitaire, [Validators.required]],
            unite: [item.unite],
            tva: [item.tva],
            remise: [item.remise],
            total: [null]
          })
        )
      })
      if(data.folder){
        this.filesContent = this.uploadService.onLoadFiles(data.folder);
        this.files = this.filesContent.files;
        this.inFiles = this.filesContent.inFiles;
      }
    }
  }

  // addOptions() {
  //   this.options.push(
  //     this.formBuild.group({
  //       id: [null],
  //       uuid: [null],
  //       libelle: [null],
  //       prixUnitaire: [null],
  //       taxes: [null],
  //       montantTaxes: [null],
  //       reduction: [null],
  //       montantReduction: [null],
  //       montantHT: [null],
  //       montantFinalHT: [null],
  //       montantTTC: [null],
  //       observations: [null],
  //       optionQuotation: [null],
  //     })
  //   )
  // }

  // deleteTiersTaxe(i) {
  //   this.options.removeAt(i)
  // }

  onChangeCotation(uuid) {
    let quotation = this.quotations.find(elt => elt.uuid === uuid);
    if(quotation){
      this.f['quotation'].setValue(quotation.uuid);
      this.f['condition'].setValue(quotation.condition.uuid);
      this.f['delai'].setValue(quotation.delaiLivraison);
      this.f['modePaiement'].setValue(quotation.modePaiement);
    }
  }

  onStepInformation(data) {
    // this.stepInformation = false
    // if (this.form.value.libelle) {
    //   this.stepInformation = true
    //   this.wizard.next();
    // }
    // return this.stepInformation
  }

  onRessource(uuid){
    this.ressourceService.show(uuid).subscribe((res: any) => {
      this.r['tva'].setValue(res.data.tva)
      this.r['unite'].setValue(res.data.unite)
      this.r['type'].setValue(res.data.type)
      this.r['etat'].setValue(res.data.etat)
      this.r['serviceProduit'].setValue(res.data.serviceProduit)
      this.r['ressourceName'].setValue(res.data.libelle)
    })
  }

  onDeleteRessource(item, i){
    this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === item.uuid ))
  }

  addRessource() {
    const verif = this.ressources.value.filter(item => item.ressource === this.ressourcesForm.value.ressource)
    if(verif.length == 0) {
    this.ressources.push(
      this.formBuild.group({
        ressourceName: [this.ressourcesForm.value.ressourceName, [Validators.required]],
        ressource: [this.ressourcesForm.value.ressource, [Validators.required]],
        quantite: [this.ressourcesForm.value.quantite, [Validators.required]],
        prixUnitaire: [this.ressourcesForm.value.prixUnitaire, [Validators.required]],
        unite: [this.ressourcesForm.value.unite],
        tva: [this.ressourcesForm.value.tva],
        serviceProduit: [this.ressourcesForm.value.serviceProduit],
        type: [this.ressourcesForm.value.type],
        etat: [this.ressourcesForm.value.etat]
      })
    )
    this.ressourcesForm.reset();
    this.r['quantite'].setValue(1)
    this.r['prixUnitaire'].setValue(0)
    } else {
      Swal.fire(
        'Attention !',
        'Cette ressource a été déjà ajouter au devis !',
        'warning'
      );
    }
  }

  itemOption(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          id: [null],
          uuid: [null],
          sousfamille: [null, [Validators.required]],
          ressource: [null, [Validators.required]],
          quantite: [null, [Validators.required]],
          prixUnitaire: [null, [Validators.required]],
          unite: [null],
          tva: [null],
          remise: [null],
          total: [null],
        })
        )
      }
    return arr
  }

  onSousFamilleChange(uuid) {
    if(uuid) {
      this.r['sousfamille'].setValue(uuid)
      this.ressourceService.index(uuid, null).subscribe((res: any) => {
        this.ressourcesList = res;
      }, error => {});
    }else {
      this.r['sousfamille'].setValue(null)
      this.ressourcesList = [];
    }
  }

  onRessourcee(uuid) {
    if(uuid) {
      this.r['ressource'].setValue(uuid)
      this.ressourceService.show(uuid).subscribe((res: any) => {
        this.ressource = res.data;
        this.r['ressourceName'].setValue(this.ressource.libelle);
        this.r['unite'].setValue(this.ressource.unite);
        this.r['tva'].setValue(this.ressource.tva);
        this.r['remise'].setValue(0);
        this.r['quantite'].setValue(1);
        this.r['prixUnitaire'].setValue(0);
        this.onCalcul()
      }, error => {});
    }else {
      this.r['ressource'].setValue(null)
      this.r['ressourceName'].setValue(null)
    }
  }

  onDeleteRessourcee(item, index) {
    const i = this.ressources.controls.indexOf(item);
    if(item.uuid) {
      this.devisRessourceService.delete(item.uuid).subscribe((res: any) => {
        this.value = item.uuid
        if (res.status === 'success') {
          this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === this.value  ))
          this.onTotalTtc()
        }
      })
    } else {
      this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === this.value ))
      this.onTotalTtc()
    }
  }
  get devisItem() {
    return this.form.get('devisItem') as FormArray;
  }

  onSubmit(type = 'ATTENTE') {
    this.submit = true;
    if (this.form.valid) {
      this.f['etat'].setValue(type);
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, null);
      this.devisService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.devis = res.data;
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'DEVIS_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'DEVIS_ADD', payload: res.data });
            }
            this.bordereauDevis();
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onCalcul() {
    this.Total = this.r['prixUnitaire'].value * this.r['quantite'].value;
    this.Remise = this.Total - ((this.Total * this.r['remise'].value) / 100);
    this.TVA = this.Remise + ((this.Remise * this.r['tva'].value) / 100);
    this.r['total'].setValue(this.TVA);
  }

  onTotalTtc() {
    let totalRemise = 0;
    let totalOptionHT = 0;
    let totalOptionTVA = 0;
    let totalOptionTTC = 0;
    this.ressources.controls.forEach(elem => {
      var totalHt = (elem.value.prixUnitaire * elem.value.quantite)
      var remise = ( (totalHt * elem.value.remise) / 100)
      var totalHtRemise = totalHt - remise
      var Tva = ( (totalHtRemise * elem.value.tva) / 100)
      var totalTtc = totalHtRemise + Tva

      totalRemise += remise;
      totalOptionHT += totalHt;
      totalOptionTVA += Tva;
      totalOptionTTC += totalTtc
    })
    this.totalRemise = totalRemise;
    this.totalHt = totalOptionHT >= 0 ? totalOptionHT : 0;
    this.totalTva = totalOptionTVA >= 0 ? totalOptionTVA : 0;
    this.totalTtc = (totalOptionTTC >= 0) ? totalOptionTTC : 0;
    this.f['totalGeneral'].setValue(this.totalTtc);

  }

  bordereauDevis(){
    console.log('check devis add 001');
    this.router.navigate(['/outils/gantt/devis/' + this.devis.uuid + '/BORDEREAU/LIST/'+ null]);
  }


    onClose() {
      // this.form.reset()
      this.modal.close('ferme');
    }

    get f() {
      return this.form.controls;
    }

    get ressources() {
      return this.form.get('ressources') as FormArray;
    }

    get r() {
      return this.ressourcesForm.controls;
    }
    get options() { return this.form.get('options') as FormArray; }
}
// }
