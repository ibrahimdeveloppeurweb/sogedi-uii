import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Commande } from '@core/models/tiers/commande';
import { Fournisseur } from '@core/models/tiers/fournisseur';
import { SousFamille } from '@core/models/ressource/sousFamille';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CommandeService } from '@core/services/tiers/commande.service';
import { FournisseurService } from '@core/services/tiers/fournisseur.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { SousFamilleService } from '@core/services/ressource/sous-famille.service';
// import { DateHelperService } from '@core/services/extra/date-helper.service';
// import { Globals } from '@core/theme/shared/utils/globals';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { ActivatedRoute } from '@angular/router';
import { Ressource } from '@core/models/ressource/ressoure';
import { DevisTiersService } from '@core/services/tiers/devis.service';
import { DevisTiers } from '@core/models/tiers/devis';
import { GlobalComponent } from 'src/app/global-component';
import { EngagementService } from '@core/services/moyens-generaux/engagement.service';
import moment from 'moment';

@Component({
  selector: "app-engagemen-add",
  templateUrl: "./engagemen-add.component.html",
  styleUrls: ["./engagemen-add.component.scss"]
})
export class EngagemenAddComponent implements OnInit {

  form: FormGroup;
  ressourcesForm: FormGroup;
  isLoading: boolean = false;
  validation = GlobalComponent.validation;
  title: string = '';
  commande: Commande;
  edit: boolean = false;
  submit: boolean = false;
  // required = Globals.required;
  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  // devis: DevisTiers[] = [];
  devis: any[] = [];
  filesContent: any;
  fileContent: any;
  sousFamilles: Array<SousFamille> = [];
  ressourcesList: Ressource[] = [];
  ressource: Ressource;
  totalRemise: number = 0;
  totalHt: number = 0;
  totalTtc: number = 0;
  totalTva: number = 0;
  total: number = 0;
  fournisseur: Fournisseur;
  loading: boolean = false;
  Total: number = 0
  Remise: number = 0
  TVA: number = 0
  value: string

  typeRow = [
    {label:'Fonctionnement SOGEDI', value:'FONCTION_AGEROUTE'},
  ];

  categorieRow = [
    {label: 'Matériel', value: 'MATERIEL'},
    {label: 'Matériaux', value: 'MATERIAUX'},
    {label: 'Service', value: 'SERVICE'},
    {label: 'Vehicule', value: 'VEHICULE'},
    {label: 'Technique', value: 'TECHNIQUE'},
    {label: 'Fourniture', value: 'FOURNITURE'},
    {label: 'Humaine', value: 'HUMAINE'},
    {label: 'Adminstrative', value: 'ADMINSTRATIVE'},
    {label: 'Autres', value: 'AUTRES'},
  ];
  fournisseursList: Fournisseur[] = [];
  engagement: any;

  constructor(
    public modal: NgbActiveModal,
    public route: ActivatedRoute,
    private formBuild: FormBuilder,
    private engagementService: EngagementService,
    private sousFamilleService: SousFamilleService,
    private ressourceService: RessourceService,
    private uploadService: FolderUploadService,
    private emitter: EmitterService,
    private fournisseurService: FournisseurService,
    private devisTiersService: DevisTiersService,
  ) {
  
    this.engagement = this.engagementService.getEngagement();
    this.edit = this.engagementService.edit;
    this.title = (!this.edit) ? 'Ajouter un nouvel engagement' : "Modifier l'engagement " + this.engagement?.code ;
    
    this.sousFamilleService.index().subscribe(res => { 
      return this.sousFamilles = res; 
    }, error => {});
    
    this.ressourceService.index(null, null).subscribe(res => {
      this.ressourcesList = res;
    }, error => {});
    
         
    this.fournisseurService.index().subscribe((res: any) => {
      this.fournisseursList = res
    });
    this.newForm();
    this.getDevis();
  }

  ngOnInit() {
    this.editForm()
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      type: ['FONCTION_AGEROUTE'],
      libelle: [null, [Validators.required]],
      dateLivraison: [null, [Validators.required]],
      description: [null],
      date: [null, [Validators.required]],
      tiers:[[], [Validators.required]],
      ressources: this.formBuild.array([]),
      totalGeneral: [this.totalTtc],
      devis: [null],
    });
    
    this.ressourcesForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      ressource: [null],//, [Validators.required]
      ressourceName: [null],
      prixUnitaire: [null],//, [Validators.required]
      quantite: [null],//, [Validators.required]
      unite: [null],
      tva: [null],
      remise: [null],
      total: [null],
    });
  }

  editForm() {
    if (this.edit) {
      const data = {...this.engagementService.getEngagement()};
       data.date = moment(data.date).format('YYYY-MM-DD') ;
       data.dateLivraison =  moment(data.dateLivraison).format('YYYY-MM-DD');
     
      this.form.patchValue(data);
      const tiersUuids = (data.tiers ?? []).map((t: any) => t.uuid);
     this.f['tiers'].setValue(tiersUuids);
      const ressources = data.options;
      ressources.forEach((item: any) => {        
        this.ressources.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            ressourceName: [item.ressource.libelle],
            ressource: [item.ressource.uuid, [Validators.required]],
            quantite: [item.qte, [Validators.required]],
            prixUnitaire: [item.prixUnitaire, [Validators.required]],
            unite: [item.unite],
            tva: [item.tva],
            remise: [item.remise],
            total: [item.total]
          })
        )
      })
      this.onTotalTtc()
      // this.f.fournisseur.setValue(this.route.snapshot.params.id)
    }
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.engagementService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'ENGAGGEMENT_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'ENGAGGEMENT_ADD', payload: res.data });
            }
          }
          this.emitter.stopLoading();
        },
        error => {
      });
    } else {
      return;
    }
  }

  onCalcul() {
    this.Total = this.p['prixUnitaire'].value * this.p['quantite'].value;
    this.Remise = this.Total - ((this.Total * this.p['remise'].value)/100)
    this.TVA = this.Remise + ((this.Remise * this.p['tva'].value)/100)
    this.p['total'].setValue(this.Total)
  }

  add() {
    const verif = this.ressources.value.filter(item => item.ressource === this.ressourcesForm.value.ressource)
    if(verif.length == 0) {
    this.ressources.push(
      this.formBuild.group({
        id: [null],
        uuid: [null],
        ressourceName: [this.ressourcesForm.value.ressourceName, [Validators.required]],
        ressource: [this.ressourcesForm.value.ressource, [Validators.required]],
        quantite: [this.ressourcesForm.value.quantite, [Validators.required]],
        prixUnitaire: [this.ressourcesForm.value.prixUnitaire, [Validators.required]],
        unite: [this.ressourcesForm.value.unite],
        tva: [this.ressourcesForm.value.tva],
        remise: [this.ressourcesForm.value.remise],
        total: [this.ressourcesForm.value.total],
      })
      )
      this.ressourcesForm.reset();
      this.onTotalTtc()
    } else {
      Swal.fire(
        'Attention !',
        'Cette ressource a été déjà ajouter au devis !',
        'warning'
      );
    }
  }

  onSousFamilleChange(uuid) {
    if(uuid) {
      this.p['sousfamille'].setValue(uuid)
      this.ressourceService.index(uuid, null).subscribe(res => {
        this.ressourcesList = res;
      }, error => {});
    }else {
      this.p['sousfamille'].setValue(null)
      this.ressourcesList = [];
    }
  }
onTiers(uuid) {
       this.p['ressourceName'].setValue(this.ressource.libelle);
        this.p['unite'].setValue(1);
        this.p['tva'].setValue(this.ressource.tva);
        this.p['remise'].setValue(0);
        this.p['quantite'].setValue(1);
        this.p['prixUnitaire'].setValue(0);
        this.p['total'].setValue(0);
        this.p['ressource'].setValue(null);
        
}
  onRessource(uuid) {
    if(uuid) {
      this.p['ressource'].setValue(uuid)
      this.fournisseurService.index().subscribe((res: any) => {
          this.fournisseursList = res
      });
      this.ressourceService.show(uuid).subscribe((res: any) => {
        this.ressource = res.data;
          const tiersValue = this.f['tiers'].value;
          const bordereau = this.ressource.bordereaux?.find(b =>             
             b.tiers.uuid === tiersValue
          );
            
          const prixUnitaire = bordereau?.prixAchat || 0;
          const uniteFromBordereau = bordereau?.unite || this.ressource.unite;
      
        
        this.p['ressourceName'].setValue(this.ressource.libelle);
        this.p['unite'].setValue(uniteFromBordereau);
        this.p['tva'].setValue(this.ressource.tva);
        this.p['remise'].setValue(0);
        this.p['quantite'].setValue(1);
        this.p['prixUnitaire'].setValue(prixUnitaire);
        this.onCalcul()
      }, error => {});
    }else {
      this.p['ressource'].setValue(null)
      this.p['ressourceName'].setValue(null)
    }

  }

  onDevis($event) {
    if($event) {
      this.ressources.clear();
      this.devisTiersService.show($event.target.value).subscribe((res: any) => {
        var devis = res.data;
        devis.optionsLigneRessources.forEach(option => {
          this.ressources.push(
            this.formBuild.group({
              id: [option.id],
              uuid: [option.uuid],
              ressourceName: [option.libelle, [Validators.required]],
              ressource: [option.optionQuotation.ressource.uuid, [Validators.required]],
              quantite: [option.quantite, [Validators.required]],
              prixUnitaire: [option.prixUnitaire, [Validators.required]],
              unite: [option.unite],
              tva: [(  option.montantTaxes / (option.prixUnitaire * 10)) * 100],
              remise: [(option.montantReduction / (option.prixUnitaire * 10)) * 100 ],
              total: [option.montantTTC],
            })
            )
        });
          this.ressourcesForm.reset();
          this.onTotalTtc()
      }, error => {});
    }else {
      this.p['ressource'].setValue(null)
      this.p['ressourceName'].setValue(null)
    }
    
  }

  onChangeDevis(uuid) {
    // let quotation = this.quotations.find(elt => elt.uuid === uuid);
    // if(quotation){
    //   this.f['quotation'].setValue(quotation.uuid);
    //   this.f['condition'].setValue(quotation.condition.uuid);
    //   this.f['delai'].setValue(quotation.delaiLivraison);
    //   this.f['modePaiement'].setValue(quotation.modePaiement);
    // }
    let devis = this.devis.find(dev => dev.uuid === uuid);
    if (devis) {
      this.f['devis'].setValue(devis.uuid);
      this.f['condition'].setValue(devis.condition.uuid);
      this.f['delai'].setValue(devis.delaiLivraison);
      this.f['modePaiement'].setValue(devis.modePaiement);
    }
  }

  getRessource() {
    // Cette méthode semble incomplète, ajout d'une logique de récupération des ressources si besoin
    this.ressourceService.index(null, null).subscribe(
      (res: Ressource[]) => {
        this.ressourcesList = res;
      },
      error => {
        console.error('Erreur lors de la récupération des ressources', error);
      }
    );
  }

  getDevis() {
    this.emitter.loading();
    this.devis = [];
    // Vérifier que fournisseurService et uuid existent avant de faire l'appel
    const fournisseurUuid = this.fournisseurService?.uuid || this.fournisseur?.uuid;
    if (fournisseurUuid) {
      this.devisTiersService.index(fournisseurUuid, null).subscribe((res: any) => {
        this.emitter.stopLoading();
        if (res && Array.isArray(res)) {
          // Retourner uniquement les devis transmis
          this.devis = res.filter(dev => dev.etat === 'VALIDE');
        }
      }, error => {
        this.emitter.stopLoading();
        console.error('Erreur lors de la récupération des devis', error);
      });
    } else {
      this.emitter.stopLoading();
      console.warn('Aucun UUID de fournisseur disponible pour récupérer les devis');
    }
    console.log('Liste des devis transmis:', this.devis);
  }

  onDeletedevisItem(item, i) {
    if(item.uuid) {
      // this.engagementService.getDeleteOption(item.uuid).subscribe((res: any) => {
      //   this.value = item.uuid
      //   if (res.status === 'success') {
      //     this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === this.value  ))
      //     this.onTotalTtc()
      //   }
      // })
    } else {
      this.ressources.removeAt(this.ressources.value.findIndex(item => item.uuid === this.value ))
      this.onTotalTtc()
    }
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
      var totalTtc = totalHt

      totalRemise += remise;
      totalOptionHT += totalHt;
      totalOptionTVA += Tva;
      totalOptionTTC += totalTtc
    })
    this.totalRemise = totalRemise;
    this.totalHt = totalOptionHT >= 0 ? totalOptionHT : 0;
    this.totalTva = totalOptionTVA >= 0 ? totalOptionTVA : 0;
    this.totalTtc = (totalOptionTTC >= 0) ? totalOptionTTC : 0;
    // this.f.totalGeneral.setValue(this.totalTtc)

  }

  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }

  get f() {
    return this.form.controls;
  }

  get ressources() {
    return this.form.get('ressources') as FormArray;
  }
  
  get p() { 
    return this.ressourcesForm.controls;
  }
}