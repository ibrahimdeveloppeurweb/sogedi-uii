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

@Component({
  selector: 'app-command-add',
  templateUrl: './command-add.component.html',
  styleUrls: ['./command-add.component.scss']
})
export class CommandAddComponent implements OnInit {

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

  constructor(
    public modal: NgbActiveModal,
    public route: ActivatedRoute,
    private formBuild: FormBuilder,
    private commandeService: CommandeService,
    private sousFamilleService: SousFamilleService,
    private ressourceService: RessourceService,
    private uploadService: FolderUploadService,
    private emitter: EmitterService,
    private fournisseurService: FournisseurService,
    private devisTiersService: DevisTiersService
  ) {
    this.fournisseur = this.fournisseurService.getFournisseur();
    console.log('this.fournisseur', this.fournisseur);
    this.title = (!this.edit) ? 'Ajouter une nouvelle commande' : 'Modifier la commande ';
    this.sousFamilleService.index().subscribe(res => { return this.sousFamilles = res; }, error => {});
    this.ressourceService.index(null, null).subscribe(res => {
      this.ressourcesList = res;
    }, error => {});
    // this.devisTiersService.getList(this.fournisseur.uuid).subscribe((data) =>{
    //   this.devis = data
    // })
    this.edit = this.commandeService.edit;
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
      type:  ['FONCTION_AGEROUTE', [Validators.required]],
      libelle: [null, [Validators.required]],
      dateLivraison: [null, [Validators.required]],
      description: [null],
      date: [null, [Validators.required]],
      ressources: this.formBuild.array([]),
      totalGeneral: [this.totalTtc],
      devis: [null],
      tiers: [this.fournisseur.uuid]//, [Validators.required]
    })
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
    })
  }

  editForm() {
    if (this.edit) {
      const data = {...this.commandeService.getCommand()};
      // data.date = DateHelperService.getFormatFrenchDateTimeInverse(data.date);
      // data.dateLivraison = DateHelperService.getFormatFrenchDateTimeInverse(data.dateLivraison);
      this.form.patchValue(data);
      const ressources = data.options;
      ressources.forEach((item: any) => {
        this.ressources.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            ressourceName: [item.ressource.libelle, [Validators.required]],
            ressource: [item.ressource.uuid, [Validators.required]],
            quantite: [item.quantite, [Validators.required]],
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
      this.commandeService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('new');
            this.modal.dismiss();
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'COMMANDE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'COMMANDE_ADD', payload: res.data });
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
    this.p['total'].setValue(this.TVA)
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

  onRessource(uuid) {
    if(uuid) {
      this.p['ressource'].setValue(uuid)
      this.ressourceService.show(uuid).subscribe((res: any) => {
        this.ressource = res.data;
        this.p['ressourceName'].setValue(this.ressource.libelle);
        this.p['unite'].setValue(this.ressource.unite);
        this.p['tva'].setValue(this.ressource.tva);
        this.p['remise'].setValue(0);
        this.p['quantite'].setValue(1);
        this.p['prixUnitaire'].setValue(0);
        this.onCalcul()
      }, error => {});
    }else {
      this.p['ressource'].setValue(null)
      this.p['ressourceName'].setValue(null)
    }
    // let Ressource = this.devis.find(ress => ress.uuid === uuid);
    // if (Ressource) {
    //   this.f['Ressource'].setValue(Ressource.uuid);
    //   this.f['condition'].setValue(Ressource.condition.uuid);
    //   this.f['ressourceName'].setValue(Ressource.libelle);
    //   this.f['delai'].setValue(Ressource.delaiLivraison);
    // }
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
    this.devisTiersService.index(this.fournisseurService.uuid, null).subscribe((res: any) => {
      this.emitter.stopLoading();
      if (res && Array.isArray(res)) {
        // Retourner uniquement les devis transmis
        this.devis = res.filter(dev => dev.etat === 'VALIDE');
      }
    });
    console.log('Liste des devis transmis:', this.devis);
  }
  

  onDeletedevisItem(item, i) {
    if(item.uuid) {
      this.commandeService.getDeleteOption(item.uuid).subscribe((res: any) => {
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
  get p() { return this.ressourcesForm.controls;}
}
