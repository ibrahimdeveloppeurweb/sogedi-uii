
import {
  FormArray,
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { Agent } from '@core/models/rh/agent';
import { Dqe } from '@core/models/sap-mod/dqe';
import { Fonction } from '@core/models/rh/fonction';
import { Bailleur } from '@core/models/dmc/bailleur';
import { environment } from '@env/environment';
// import { Globals } from '@core/theme/shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Convention } from '@core/models/dmc/convention';
import { Ministere } from '@core/models/sap-mod/ministere';
import { GroupeProjet } from '@core/models/projet/groupe-projet';
import { MaitreOeuvre } from '@core/models/sap-mod/maitre-oeuvre';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FonctionService } from '@core/services/rh/fonction.service';
import { BailleurService } from '@core/services/dmc/bailleur.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { ConventionService } from '@core/services/dmc/convention.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FinancementService } from '@core/services/dmc/financement.service';
import { TaxeService } from '@core/services/tiers/taxe.service';

@Component({
  selector: 'app-convention-add',
  templateUrl: './convention-add.component.html',
  styleUrls: ['./convention-add.component.scss']
})
export class ConventionAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  groupe: GroupeProjet;
  projetSelected: any;
  dqe: Dqe;
  dqeSelected: any;
  ministere: Ministere;
  ministereSelected: any;
  pointFocalSelected: any;
  autoriteSelected: any;
  taxes: any[];
  taxe: any;
  maitre: MaitreOeuvre;
  maitreOeuvreSelected: any;
  fonction: Fonction;
  fonctionSelected: any;
  convention: Convention;

  dtOptions: any = {};
  agent: Agent;
  agents: Agent[] = [];
  filesContent: any;
  accord: any;
  files: any[] = [];
  inFiles: any[] = [];
  accordSelected: any;
  personnelSelected: any;
  agentSelects: Agent[] = [];
  edit: boolean = false;
  submit: boolean = false;
  bailleurs: Bailleur[] = [];
  // required = Globals.required;
  publicUrl = environment.publicUrl;

  typeRow = [
    { value: "FORFAIT", label: "Convention remunerer au forfais"},
  ];
  faturationRow = [
    { value: "LOT", label: "PAR LOT DE TRAVAUX"},
    { value: "TACHE", label: "FACTURATION A LA TACHE"},
    { value: "EVENEMENT", label: "FACTURATION A L'EVENEMENT"},
    { value: "TEMPS_PERIODE", label: "FACTURATION AU TEMPS OU A LA PERIODE"}
  ];
  modeFaturationRow = [
    { value: "PERIODIQUE", label: "PERIODIQUE"},
    { value: "TRANCHE", label: "TRANCHE DE PAIEMENT"},
    { value: "AVANCEMENT", label: "ETAT D'AVANCEMENT"}
  ];
  cadenceRow = []; //cadenceRow a ne pas supprimer! si vous la supprimer,  supprimer aussi fa fonction onCalculCadence.
  periodiciteRow = [
    { value: "MENSUELLE", label: "MENSUELLE"},
    { value: "TRIMESTRIELLE", label: "TRIMESTRIELLE"},
    { value: "SEMESTRIELLE", label: "SEMESTRIELLE"},
    { value: "ANNUELLE", label: "ANNUELLE"},
  ];

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private taxeService: TaxeService,
    private accordService: FinancementService,
    private bailleurService: BailleurService,
    private fonctionService: FonctionService,
    private uploadService: FolderUploadService,
    private conventionService: ConventionService,
  ) {
    this.edit = this.conventionService.edit;
    this.convention = this.conventionService.getConvention();
    this.title = (!this.edit) ? "Ajouter une convention MOD" : "Modifier la convention MOD N°" + this.convention.numero;
    this.newForm();
    // this.taxeService.getList().subscribe(res => { this.taxes = res;  }, error => {})
    // this.bailleurService.getList(null, false).subscribe(res => { this.bailleurs = res });
  }

  ngOnInit(): void {
    // this.dtOptions = Globals.dataTable;
    this.onCalculCadence()
    this.onChangeTva()
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      numero: [null, [Validators.required]],
      type: [null, [Validators.required]],
      libelle: [null, [Validators.required]],
      dateD: [null, [Validators.required]],
      dateF: [null, [Validators.required]],
      groupe: [null],
      accord: [null],
      tva: ['NON'],
      taxe: [null],
      ministere: [null],
      point: [null],
      autorite: [null],
      maitre: [null, [Validators.required]],
      imputation: [null],
      cautionnement: [0],
      facturation: ["LOT", [Validators.required]],
      mode: ["PERIODIQUE", [Validators.required]],
      periodicite: ["MENSUELLE", [Validators.required]],
      prcCadence: [null],
      prcAvance: [null],
      prcPassation: [null],
      prcPhysique: [null],
      prcReception: [null],
      montant: [0],
      montantHt: [0],
      montantTva: [0],
      montantTresor: [0],
      montantTtc: [0],
      montantEmprunt: [0],
      montantDons: [0],
      montantAvance: [0],
      montantPassation: [0],
      montantExecution: [0],
      montantReception: [0],
      montantModalite: [0],
      options: this.formBuild.array([]),
      projets: this.formBuild.array(this.itemProjet()),
      fonctions: this.formBuild.array([
        this.formBuild.group({
          uuid: [null],
          id: [null],
          fonction: [null],
        })
      ]),
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.conventionService.getConvention()};
      this.projetSelected = {
        title: data.groupe ? data.groupe.libelle : null,
        detail: data.groupe ? data.groupe.libelle : null,
      }
      data.groupe = data.groupe ? data.groupe.uuid : null;
      this.dqeSelected = {
        title: data.dqe  ? data.dqe.libelle : null,
        detail: data.dqe   ? data.dqe.libelle : null,
      }
      data.dqe = data.dqe ? data.dqe.uuid : null;
      this.ministereSelected = {
        title: data.ministere ? data.ministere.libelle : null,
        detail: data.ministere ? data.ministere.libelle : null,
      }
      this.pointFocalSelected = {
        title: data.point ? data.point.libelle : null,
        detail: data.point ? data.point.libelle : null,
      }
      this.autoriteSelected = {
        title: data.autorite ? data.autorite.libelle : null,
        detail: data.autorite ? data.autorite.libelle : null,
      }
      data.ministere = data.ministere ? data.ministere.uuid : null;
      data.point = data.point ? data.point.uuid : null;
      data.autorite = data.autorite ? data.autorite.uuid : null;
      this.maitreOeuvreSelected = {
        title: data.maitre  ? data.maitre.libelle : null,
        detail: data.maitre   ? data.maitre.libelle : null,
      }
      data.maitre = data.maitre ? data.maitre.uuid : null;
      // data.engagements.forEach((item) => {
      //   this.optionEngagement.push(
      //     this.formBuild.group({
      //       uuid: [item.uuid],
      //       id: [item.id],
      //       libelle: [item.libelle],
      //       dons: [item.dons],
      //       date: [item.date],
      //       tresor: [item.tresor],
      //       emprunt: [item.emprunt],
      //       // montant: [item.montant],
      //     })
      //   );
      // });
      // data.options.forEach((item) => {
      //   this.options.push(
      //     this.formBuild.group({
      //       uuid: [item.uuid],
      //       id: [item.id],
      //       tva: [item.tva],
      //       bailleur: [item.bailleur],
      //       dons: [item.dons],
      //       emprunt: [item.emprunt],
      //       montantTva: [item.montantTva],
      //       supporter: [item.supporter],
      //       montant: [item.montant],
      //     })
      //   );
      // });
      data.fonctions.forEach((item) => {
        this.personnels.push(
          this.formBuild.group({
            uuid: [item.uuid],
            id: [item.id],
            fonction: [item.fonction],
          })
        );
      });
      this.filesContent = this.uploadService.onLoadFiles(this.convention.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
      this.setDqeUuid(data.dqe.uuid);
      this.form.patchValue(data);
      this.onCalculFinancement();
    }
  }
  onChangeDate(){
    if(this.f.dateD.value && this.f.dateF.value){
      var start = new Date(this.f.dateD.value);
      var end = new Date(this.f.dateF.value);
      var nbYears = 1
      if(new Date(this.f.dateD.value).getFullYear() === new Date(this.f.dateF.value).getFullYear()){
        nbYears = 1
      }else{
        nbYears = ((this.getYears(end, start) === 0 ? (this.getYears(end, start) + 1) : this.getYears(end, start))  + 1)
      }
      this.options.controls.forEach(el => {
        // @ts-ignore
        el.get('engagements').controls = []
        for (let index = 0; index < nbYears; index++) {
          // @ts-ignore
          el.get('engagements').push(
            this.formBuild.group({
              uuid: [null],
              id: [null],
              dons: [{value:  0, disabled: index === 0 ? true : false}],
              annee: [{value: (new Date(this.f.dateD.value).getFullYear() + index), disabled: true}],
              emprunt: [{value: 0, disabled: index === 0 ? true : false}],
              montant: [{value: 0, disabled: true}],
            })
          );
        }
      })
      this.onChangeTva()
    }
  }
  onChangeTva(){
    var montant = this.f.montant.value > 0 ? this.f.montant.value : 0
    var prc = this.taxe > 0 ? this.taxe.valeur : 0

    var tva:any = (montant * prc) / 100
    this.f.montantTva.setValue(parseFloat(tva))
    if(this.f.tva.value === 'NON'){
      var mtn = montant + tva
      this.f.montantTtc.setValue(parseFloat(mtn))
    }else {
      this.f.montantTva.setValue(0)
      this.f.montantTtc.setValue(parseFloat(montant))
    }


    // Ajouter le code pour les lignes d'options
  }
  onChangeBailleur(){
    this.options.controls.forEach(el => {
      var bailleur = null
      bailleur = this.bailleurs.find(item => {
        if (el.get('bailleur').value && item.uuid === el.get('bailleur').value) {  return item; }
      });
      el.get('libelle').setValue(bailleur ? bailleur.libelle : null)
    })
  }
  onCalulOption(){
    var dons = 0
    var emprunt = 0
    this.options.controls.forEach(elem => {
      dons += elem.value.dons;
      emprunt += elem.value.emprunt;
      elem.get('montant').setValue(parseFloat(elem.value.dons + elem.value.emprunt));
    });
    this.f.montantDons.setValue(dons)
    this.f.montantEmprunt.setValue(emprunt)
    this.onCheckMontantOption()
  }
  onCheckMontantOption() {
    var mtn = 0
    var dons = 0
    var emprunt = 0
    this.options.controls.forEach(item => {
      mtn = mtn + item.get('montant').value
      if (mtn > this.f.montant.value) {
        Swal.fire(
          'Attention !',
          'La somme des montants des bailleurs ne peut être supérieure au montant total hors taxe !',
          'warning'
        );
        item.get('dons').setValue(0)
        item.get('emprunt').setValue(0)
        item.get('montant').setValue(0)
      }
      dons = dons + item.get('dons').value
      emprunt = emprunt + item.get('emprunt').value
    });
    this.f.montantDons.setValue(dons)
    this.f.montantEmprunt.setValue(emprunt)
  }
  addFinancement() {
    var engagements = this.formBuild.array([]);
    if(this.f.dateD.value && this.f.dateF.value){
      var start = new Date(this.f.dateD.value);
      var end = new Date(this.f.dateF.value);
      var nbYears = 1
      if(new Date(this.f.dateD.value).getFullYear() === new Date(this.f.dateF.value).getFullYear()){
        nbYears = 1
      }else{
        nbYears = ((this.getYears(end, start) === 0 ? (this.getYears(end, start) + 1) : this.getYears(end, start))  + 1)
      }

      for (let index = 0; index < nbYears; index++) {
        // @ts-ignore
        engagements.push(
          // this.formBuild.group({
          //   uuid: [null],
          //   id: [null],
          //   dons: [0],
          //   emprunt: [0],
          //   montant: [{value:  0, disabled: true}],
          //   annee: [{value: (new Date(this.f.dateD.value).getFullYear() + index), disabled: true}]
          // })
        );
      }
    }
    this.options.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        dons: [0],
        libelle: [null],
        emprunt: [0],
        bailleur: [null],
        montant: [{value: 0, disabled: true}],
        engagements: engagements,
      })
    );
  }
  onChangeEngagement(row){
    var dons = row.get('dons').value
    var emprunt = row.get('emprunt').value
    var donsNew = 0
    var empruntNew = 0

    // @ts-ignore
    row.get('engagements').controls.forEach((item => {
      item.get('montant').setValue(parseFloat(item.get('dons').value + item.get('emprunt').value ))
      donsNew = donsNew + item.get('dons').value
      empruntNew = empruntNew + item.get('emprunt').value

      if (donsNew > dons) {
        Swal.fire(
          'Attention !',
          'La somme des dons des bailleurs ne peut pas dépasser le montant initial défini',
          'warning'
        );

        item.get('dons').setValue(0)
        item.get('montant').setValue(item.get('emprunt').value)
      }
      if (empruntNew > emprunt) {
        Swal.fire(
          'Attention !',
          'La somme des dons des bailleurs ne peut pas dépasser le montant initial défini',
          'warning'
        );
        item.get('emprunt').setValue(0)
        item.get('montant').setValue(item.get('dons').value)
      }
    }));

  }
  onTaxe(){
    // this.taxeService.getSingle(this.f.taxe.value).subscribe(res => {
    //   this.taxe = res;
    // }, error => {})
    this.onCalul()
  }



  onCalul(){
    var totalMontantHT = Math.floor(this.f.montant.value > 0 ? this.f.montant.value : 0)
    var totalMontantTva = Math.floor((this.f.montant.value > 0 && this.taxe > 0) ? (this.f.montant.value * this.taxe.valeur) / 100 : 0)
    var totalTTC = Math.floor(totalMontantHT + totalMontantTva)
    this.f.montantTresor.setValue(totalMontantTva)
    this.f.montantTva.setValue(totalMontantTva)
    this.f.montantHt.setValue(totalMontantHT)
    this.f.montantTtc.setValue(totalTTC)

    this.onCheckMontantOption()
  }
  onCalculFinancement() {
    var mtReception = ((this.f.montantTtc.value * this.f.prcReception.value) / 100);
    var mtAvanceDemarage = ((this.f.montantTtc.value * this.f.prcAvance.value) / 100);
    var mtExecutionTravaux = ((this.f.montantTtc.value * this.f.prcPhysique.value) / 100);
    var mtPassationMarche = ((this.f.montantTtc.value* this.f.prcPassation.value) / 100);
    var totalModalite = mtReception + mtAvanceDemarage + mtExecutionTravaux + mtPassationMarche;

    this.f.montantAvance.setValue(mtAvanceDemarage);
    this.f.montantPassation.setValue(mtPassationMarche);
    this.f.montantExecution.setValue(mtExecutionTravaux);
    this.f.montantReception.setValue(mtReception);
    this.f.montantModalite.setValue(totalModalite);
  }
  onSelect($event, item) {
    this.agentSelects = [];
    if($event.target.checked === true){
      this.agent = item
      this.agentSelects.push(item);
    } else { this.agent = null}
  }
  setAccordUuid(uuid) {
    if (uuid) {
      this.f.accord.setValue(uuid);
      // this.accordService.getSingle(uuid).subscribe((res:any) => { this.accord = res.data });
    } else {
      this.f.accord.setValue(null);
      this.accord = null
    }
  }
  itemProjet(): FormGroup[] {
    const arr: any[] = [];
    if (!this.edit) {
      arr.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          title: [null],
          detail: [null],
          projet: [null, [Validators.required]]
        })
      )
    }
    return arr
  }
  addProjet() {
    return this.projets.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        title: [null],
        detail: [null],
        projet: [null, [Validators.required]]
      })
    );
  }
  setProjetUuid(uuid, row){
    if (uuid) {
      row.controls.projet.setValue(uuid);
    } else {
      row.controls.projet.setValue(null);
    }
  }
  onDeleteProjet(i) {
    this.projets.removeAt(i)
  }
  setDqeUuid(uuid) {
    if (uuid) {
      this.f.dqe.setValue(uuid);
    } else { this.dqe = null }
  }
  setMinistereUuid(uuid, type) {
    if (uuid) {
      if(type === 'MINISTERE'){
        this.f.ministere.setValue(uuid);
      }else if(type === 'POINT'){
        this.f.point.setValue(uuid);
      }else{
        this.f.autorite.setValue(uuid);
      }
    } else {
      this.ministere = null
    }
  }
  setMaitreOeuvreUuid(uuid) {
    if (uuid) {
      this.f.maitre.setValue(uuid);
    } else { this.maitre = null }
  }
  setFonctionUuid(uuid, elem) {
    if (uuid) {
      elem.get('fonction').setValue(uuid);
      // this.fonctionService.getSingle(uuid).subscribe(res => {
      //   this.fonction = res;
      // }, error => {})
    }
  }
  addPersonnel() {
    this.personnels.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        fonction: [null],
      })
    );
  }
  onDeleteFinancement(i) {
    this.options.removeAt(i);
    this.onCalculFinancement();
  }
  onDeletePersonnel(k) {
    this.personnels.removeAt(k);
  }

  // Pour afficher le select du champs prcCadence de 1 à 100/
  onCalculCadence() {
    let val = 0;
    let label = "";
    for(var i =1; i <=100; i++){
      val = i;
      label = i + "%";
      this.cadenceRow.push({
        value: val,
        label: label,
      })
    }
  }
  onConfirme() {
    // Swal.fire({
    //   title: '',
    //   text: 'Voulez-vous vraiment valider l\'enregistrement ?',
    //   type: 'warning',
    //   showCancelButton: true,
    //   showCloseButton: true,
    //   cancelButtonText: 'Annuler',
    //   confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
    //   confirmButtonColor: '#1bc943',
    // }).then((willDelete) => {
    //   if (!willDelete.dismiss) {
    //     this.onSubmit();
    //   }
    // });
  }
  onSubmit() {
    this.submit = true
    const form = this.form.getRawValue();
    const files = this.uploadService.getDataFolderUpload()
    const data = this.uploadService.onSaveFormData(form, files);
    if (this.form.valid) {
      this.conventionService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.modal.close('new-convention');
            if (form.uuid) {
              this.emitter.emit({action: 'CONVENTION_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'CONVENTION_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }
  getYears(date1, date2) {
    let years = new Date(date1).getFullYear() - new Date(date2).getFullYear();
    let month = new Date(date1).getMonth() - new Date(date2).getMonth();
    let dateDiff = new Date(date1).getDay() - new Date(date2).getDay();
    if (dateDiff < 0) { month -= 1; }
    if (month < 0) { years -= 1; }
    return years;
  }
  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f(): any { return this.form.controls; }
  get projets() { return this.form.get('projets') as FormArray; }
  get options() { return this.form.get('options') as FormArray; }
  get personnels() { return this.form.get('fonctions') as FormArray; }
}
