import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Famille } from '@core/models/ressource/famille';
import { Ressource } from '@core/models/ressource/ressoure';
import { SousFamille } from '@core/models/ressource/sousFamille';
import { Categorie } from '@core/models/rh/categorie';
import { AngularEditorConfig } from '@kolkov/angular-editor';

import { ClasseService } from '@core/services/comptabilite/classe.service';
import { CompteAuxiliaireService } from '@core/services/comptabilite/compte-auxiliaire.service';
import { SousCompteService } from '@core/services/comptabilite/sous-compte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FamilleService } from '@core/services/ressource/famille.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { SousClasseService } from '@core/services/ressource/sous-classe.service';
import { SousFamilleService } from '@core/services/ressource/sous-famille.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';
import { DescriptionComponent } from '@pages/ressource/description/description.component';

@Component({
  selector: 'app-ressource-add',
  templateUrl: './ressource-add.component.html',
  styleUrl: './ressource-add.component.scss'
})
export class RessourceAddComponent implements OnInit {
  form: FormGroup;
  loading: boolean = false;
  submitted: boolean = false;
  title: string = '';
  fileContent: any;
  filesContent: any;
  selectedType?: any;
  typeSelected?: any;
  categorieSelected?: any;
  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  edit: boolean = false;
  submit: boolean = false;
  ressource: Ressource;
  familles: Array<Famille> = [];
  categories: Array<Categorie> = [];
  sousFamilles: Array<SousFamille> = [];
  selectedComptableVente: any
  selectedComptableExport: any
  selectedComptableAchat: any
  selectedComptableImport: any
  validation = GlobalComponent.validation;
  Listes: any[] = []
  config: AngularEditorConfig = {
    editable: true,
    spellcheck: true,
    height: '15rem',
    minHeight: '5rem',
    placeholder: 'Entrer le text ici...',
    translate: 'no',
    defaultFontName: 'Arial',
    customClasses: [
      {
        name: "quote",
        class: "quote",
      },
      {
        name: 'redText',
        class: 'redText'
      },
      {
        name: "titleText",
        class: "titleText",
        tag: "h1",
      },
    ]
  };

  etatAchatRow = [
    {label: 'En Achat', value: 'ACHAT'},
    {label: 'Hors Achat', value: 'HORS_ACHAT'},
    {label: 'En Vente', value: 'VENTE'},
    {label: 'En Vente et en Achat', value: 'VENTE_ACHAT'},
  ];
  methodeRow = [
    {label: 'Dégressif', value: 'DEGRESSIF'},
    {label: 'Linéaire', value: 'LINEAIRE'},
    {label: 'Variable', value: 'VARIABLE'},
    {label: 'Exceptionnel', value: 'EXCEPTIONNEL'},
  ];
  periodeRow = [
    {label: 'Année', value: 'ANNEE'},
    {label: 'Mois', value: 'MOIS'},
    {label: 'Jour', value: 'JOUR'}
  ];
  immobilisationRow = [
    {label: 'Corporelle', value: 'CORPORELLE'},
    {label: 'Incorporelle', value: 'INCORPORELLE'},
  ];
  prorataTemporisRow = [
    {label: 'Non', value: false},
    {label: 'Oui', value: true},

  ]

  Types = [
    {label: 'Article de base', value: 'BASE'},
    {label: 'Article composite', value: 'COMPOSITE'}
  ]

  Service = [
    {label: 'Produit', value: 'PRODUIT'},
    {label: 'Service', value: 'SERVICE'}
  ]

  sousClasses: any[] = []
  classes: any[] = []

  sousComptes: any[] = []
  comptesAuxiliaires: any[] = []

  selectedClass: any;
  selectedSousCompte: any;
  selectedCompteAuxi: any;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private familleService: FamilleService,
    private uploadService: FolderUploadService,
    private ressourceService: RessourceService,
    private sousClasseService: SousClasseService,
    private sousCompteService: SousCompteService,
    private compteAuxiliaireService: CompteAuxiliaireService
      ) {
    this.edit = this.ressourceService.edit;
    this.ressource = this.ressourceService.getRessource();
    this.title = (!this.edit) ? 'Ajouter un nouvel article' : "Modifier l'article " + this.ressource.libelle ;
    //  this.getClasses();
     this.getSousClasses(null);

     this.getSousCompte();
     this.getCompteAuxiliaire(null);

    this.ressourceService.index(null, 'BASE', null, null).subscribe((res: any) => {
      this.Listes = res
    })
    this.newForm();
   }

  ngOnInit() {
    this.editForm();
  }
  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      prix: [0],
      taux: [0],
      duree: [0],
      prorata: [false],//Required
      periode: ['ANNEE'],
      nbComposant: [null],
      description: [null],
      codeGestion: [null],
      methode: [null],
      coeffMajoration: [0],
      immobilisation: [null],//Required
      sousCompte: [null],//Required
      compteAuxiliaire: [null],//Required
      classe: [null],//Required
      element: [null],//Required
      sousClasses: [null],//Required
      tva: [18],//Required
      type: [null],//Required
      etat: [null],//Required
      unite:[null, [Validators.required]],
      usure: [0],
      libelle: [null, [Validators.required]],//Required
      stockAlert: [0],
      stockPhysique: [0],
      compositeItem: this.formBuild.array(this.itemComposite()),//Required
      comptableVente: [null],
      comptableExport: [null],
      comptableAchat: [null],
      comptableImport: [null],
      serviceProduit: [null, [Validators.required]],//Required
      recuperation: [0],
      livre : [null],
      residuelle: [0],
      statut: ['ATTENTE'],
    })
    this.form.get('prorata').valueChanges.subscribe(res => {
      this.form.get('taux').setValue(0);
      this.form.get('duree').setValue(0);
      this.form.get('methode').setValue('');
      this.form.get('periode').setValue('');
      this.form.get('residuelle').setValue(0);
      if (res === true) {
         this.form.get('taux').setValidators([Validators.required]);
         this.form.get('duree').setValidators([Validators.required]);
         this.form.get('methode').setValidators([Validators.required]);
         this.form.get('periode').setValidators([Validators.required]);
         this.form.get('residuelle').setValidators([Validators.required]);
      } else {
        this.form.get('taux').clearValidators();
        this.form.get('duree').clearValidators();
        this.form.get('methode').clearValidators();
        this.form.get('periode').clearValidators();
        this.form.get('residuelle').clearValidators();
      }
      this.form.get('taux').updateValueAndValidity();
      this.form.get('duree').updateValueAndValidity();
      this.form.get('methode').updateValueAndValidity();
      this.form.get('periode').updateValueAndValidity();
      this.form.get('residuelle').updateValueAndValidity();
    })
  }

   AfficheElement(element: string){
     this.ressourceService.description = element
     console.log(element)
    this.modall(DescriptionComponent, 'modal-basic-title', 'md', true, 'static', 'full-screen')
   }

  onChange(value){
    if(value == 'COMPOSITE'){
      this.form.get('compositeItem').setValidators(Validators.required);
    }
    else if(value == 'BASE'){
      this.form.get('compositeItem').clearValidators();
    }
    this.form.get('compositeItem').updateValueAndValidity();
  }

  editForm() {
    if (this.edit) {
      const data = {...this.ressourceService.getRessource()};
      console.log('data',data)
      if(data.classe !== null) {
        data.classe = data.classe ? data.classe.uuid : null;
      }
      if(data.element !== null) {
        data.element = data.element ? data.element.uuid : null;
        this.f['element'].setValue(data.element)
        this.selectedClass = data.element;
      }
      if(data.sousClasse !== null) {
        data.sousClasse = data.sousClasse ? data.sousClasse.uuid : null;
        this.f['sousClasse'].setValue(data.sousClasse)
        this.selectedSousCompte =data.sousClasse
      }

      

      this.form.patchValue(data);
      this.form.updateValueAndValidity();

      if(data.composants) {
        data.composants.forEach(element => {
          this.compositeItem.push(
            this.formBuild.group({
              uuid: [null],
              id: [null],
              desigComposite: [element.designation],
              montant: [element.montant],
              uniteComposite: [element.unite],
              etatAchatComposite: [element.etat]
            })
          )
        });
      }
      this.f['serviceProduit'].setValue(data.serviceProduit)
      this.f['prorata'].setValue(data.prorata)
      this.filesContent = this.uploadService.onLoadFiles(data.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.fileContent = this.uploadService.onLoadFile(data.file)
      this.file = this.fileContent.file;
      this.inFile = this.fileContent.inFile;
       this.setRequired();
    }
  }
  setRequired(){
    this.form.get('serviceProduit').setValidators(Validators.required);
    this.form.get('codeGestion').setValidators(Validators.required);
    this.form.get('type').setValidators(Validators.required);
    this.form.get('description').setValidators(Validators.required);
    this.form.get('prorata').setValidators(Validators.required);
    this.form.get('etat').setValidators(Validators.required);
    this.form.get('tva').setValidators(Validators.required);
    this.form.get('type').setValidators(Validators.required);
    this.form.get('etat').setValidators(Validators.required);
    this.form.get('prix').setValidators(Validators.required);
    this.form.get('unite').setValidators(Validators.required);

    let etat = this.form.get('etat').value
    let prorata = this.form.get('prorata').value;
    if(etat !== 'VENTE'){
      this.form.get('immobilisation').setValidators(Validators.required);
    }
    else {
      this.form.get('immobilisation').clearValidators();
    }
    this.form.get('immobilisation').updateValueAndValidity();

    if(prorata){
      this.form.get('methode').setValidators(Validators.required);
      this.form.get('taux').setValidators(Validators.required);
      this.form.get('duree').setValidators(Validators.required);
      this.form.get('periode').setValidators(Validators.required);
      this.form.get('residuelle').setValidators(Validators.required);
    }
    else {
      this.form.get('methode').clearValidators();
      this.form.get('taux').clearValidators();
      this.form.get('duree').clearValidators();
      this.form.get('periode').clearValidators();
      this.form.get('residuelle').clearValidators();
    }
      this.form.get('methode').updateValueAndValidity();
      this.form.get('taux').updateValueAndValidity();
      this.form.get('duree').updateValueAndValidity();
      this.form.get('periode').updateValueAndValidity();
      this.form.get('residuelle').updateValueAndValidity();
  }
   onComposnatChange(uuid: string, item: any){
     if(uuid){
       this.ressourceService.show(uuid).subscribe((res: any) => {
         const produit: any = res.data.serviceProduit === 'PRODUIT' ? 'Produit' : res.data.serviceProduit === 'SERVICE' ? 'Serivce' : 'Non défini'
         const libelle = res.data.libelle && produit ? res.data.libelle + ' ' + produit : ''
         const etat = res.data.etat === 'ACHAT' ? 'En Achat' : res.data.etat === 'HORS_ACHAT' ? 'Hors Acaht' : 'Non défini'
         item.get('desigComposite').value = libelle
         item.get('uniteComposite').setValue(res.data.unite)
         item.get('etatAchatComposite').setValue(etat)
       })
     }
   }
  setComptableVenteUuid(uuid: any){
    if(uuid){
      this.sousClasseService.show(uuid).subscribe(res => {
        this.f['comptableVente'].setValue(res.data.title)
      })
    }
  }
  setComptableExportUuid(uuid: any){
    if(uuid){
      this.sousClasseService.show(uuid).subscribe(res => {
        this.f['comptableExport'].setValue(res.data.title)
      })
    }
  }
  setComptableAchatUuid(uuid: any){
    if(uuid){
      this.sousClasseService.show(uuid).subscribe(res => {
        this.f['comptableAchat'].setValue(res.data.title)
      })
    }
  }
  setComptableImportUuid(uuid: any){
    if(uuid){
      this.sousClasseService.show(uuid).subscribe(res => {
        this.f['comptableImport'].setValue(res.data.title)
      })
    }
  }
  getSousCompte() {
    this.sousCompteService.index(null).subscribe((res) => {
      this.sousComptes = res;
      return this.sousComptes
    });
  }
  

  getSousClasses(classUuid = '') {
    this.sousClasseService.index(classUuid).subscribe((res) => {
      this.sousClasses = res;
      return this.sousClasses
    });
  }


  getCompteAuxiliaire(uuid) {
    this.compteAuxiliaireService.index(uuid).subscribe((res) => {
      this.comptesAuxiliaires = res;
      console.log('comptesAuxiliaires', this.comptesAuxiliaires)
      return this.comptesAuxiliaires
    });
  }

  onSelectingClass(value) {
    this.getSousClasses(value);
  }

  onSelectingSousCompte(value) {
    this.getCompteAuxiliaire(value);
    
  }
  itemComposite(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({ uuid: [null],
          id: [null],
          desigComposite: [null],
          montant: [0],
          uniteComposite: [null,],
          etatAchatComposite: [null]
        })
      )
    }
    return arr
  }
  addCompositeItem() {
    return this.compositeItem.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        desigComposite: [null],
        montant: [0],
        uniteComposite: [null],
        etatAchatComposite: [null]
      })
    )
  }
  onDeleteItemComposite(i) {
    this.compositeItem.removeAt(i)
  }
  modall(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
    }, (reason) => {});
  }

  onSubmit() {
  this.submit = true;
  console.log('this.form.valid', this.form)
  console.log('this.form.valid', this.form.valid)
  
  if (this.form.valid) {
    const formRaw = this.form.value;
    const form = this.cleanFormData(formRaw);
    
    if(this.edit) this.f['statut'].setValue('VALIDE')
    const files = this.uploadService.getDataFolderUpload()
    const file = this.uploadService.getDataFileUpload()
    const data = this.uploadService.onSaveFormData(form, files, file);
    let text = (this.edit)?'Voulez-vous vraiment enregistrer et valider cette ressource?':'Voulez-vous vraiment enregistrer cette ressource?';
       Swal.fire({
        title: '',
         text: text,
         showCancelButton: true,
         showCloseButton: true,
         cancelButtonText: 'Annuler',
         confirmButtonText: '<i class="fas fa-check"></i> Valider',
         confirmButtonColor: '#1bc943',
     }).then((willDelete) => {
         if (willDelete.dismiss) {
         }
         else {
           this.ressourceService.add(data).subscribe(
             res => {
               if (res.status === 'success') {
                 let message = '';
                 let action = '';
                 this.modal.close('new');
                 if (this.form.value.uuid) {
                   message = 'Les informations manquantes ont bien été renseignées et l\'article a été validée avec succès';
                   action = 'RESSOURCE_UPDATED';
                 } else {
                   message = "L'article a bien été enregistrée";
                   action = 'RESSOURCE_ADD';
                 }
                 this.emitter.emit({ action: action, payload: res.data });
                 Swal.fire({
                   icon: 'success',
                   title: 'Succès',
                   text: message
                 });
               }
               this.emitter.stopLoading();
             },
             error => { });
          }
          });
  }
}

cleanFormData(formData: any): any {
  const extractUuid = (value: any): string | null => {
    if (!value) return null;
    if (typeof value === 'string') return value;
    if (typeof value === 'object') {
      return value.uuid || value.id || null;
    }
    return null;
  };
  
  return {
    ...formData,
    sousCompte: extractUuid(formData.sousCompte),
    compteAuxiliaire: extractUuid(formData.compteAuxiliaire),
    classe: extractUuid(formData.classe),
    element: extractUuid(formData.element),
    sousClasse: extractUuid(formData.sousClasse)
  };
}
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() {return this.form.controls;}
  get compositeItem() { return this.form.get('compositeItem') as FormArray; }


}
