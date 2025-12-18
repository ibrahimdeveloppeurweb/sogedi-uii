import { DqService } from '@core/services/dmc/dq.service';
import { Dqe } from '@core/models/projet/dqe';
import { Projet } from '@core/models/projet/projet';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
// import { Globals } from '@theme/shared/utils/globals';
import { Bailleur } from '@core/models/dmc/bailleur';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ProjetService } from '@core/services/projet/projet.service';
import { DqeService } from '@core/services/projet/dqe.service';
import { BailleurService } from '@core/services/dmc/bailleur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContratMarcheService } from '@core/services/dmc/contrat-marche.service';
// import { DateHelperService } from '@core/theme/shared/utils/date-helper.service';
import { AvenantService } from '@core/services/dmc/avenant.service';
import { Avenant } from '@core/models/dmc/avenant';
import { Dq } from '@core/models/dmc/dq';
import { ContratMarche } from '@core/models/dmc/contrat-marche';
// import moment = require('moment');
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { Lot } from '@core/models/dmc/lot';
import { LotService } from '@core/services/dmc/lot.service';

@Component({
  selector: 'app-avenant-add',
  templateUrl: './avenant-add.component.html',
  styleUrls: ['./avenant-add.component.scss']
})
export class AvenantAddComponent implements OnInit {
  // dqe: Dqe;
  dqe: Dq;
  avenants: any;
  projet: Projet;
  projetUuid: '';
  form: FormGroup;
  avenant: Avenant;
  anneeSelected: any;
  mtPrevAvenant: any;
  title: string = '';
  edit: boolean = false
  submit: boolean = false;
  bailleurs: Bailleur[] = []
  // required = Globals.required;
  file: any[] = [];
  files: any[] = [];
  inFile: any[] = [];
  inFiles: any[] = [];
  filesContent: any;
  boolResponse = [
    { label: "OUI", value: "OUI" },
    { label: "NON", value: "NON" }
  ]
  contrat: ContratMarche
  typesIncidence = [
    {label: "Positive", value: "POSITIVE"},
    {label: "Négative", value: "NEGATIVE"}
  ]
  montantA: Number = 0
  chooseLotAndDqe: boolean = false
  devisQuantitatifs: any[] = []
  lots: Lot[] = []
  selectedLot: any
  selectedDqe: any

  constructor(
    public modal: NgbActiveModal,
    private dqeService: DqeService,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private avenantService: AvenantService,
    private bailleurService: BailleurService,
    private uploadService: FolderUploadService,
    private contratService: ContratMarcheService,
    private dqService: DevisQuantitatifService,
    private lotService: LotService
  ) {
    this.edit = this.avenantService.edit;
    this.avenant = this.avenantService.getAvenant();
    // this.projet = this.projetService.getProjet();
    // this.projetUuid = this.projet.uuid;
    // if(this.projet && this.projet.avenants) {
    //   this.avenants = this.projet.avenants;
    //   var mtPrevAvenant  = this.avenants[this.avenants.length - 1];
    //   this.mtPrevAvenant = mtPrevAvenant.montant;
    // }
    this.contrat = this.contratService.getContrat();
    let avenants = null
    // this.avenantService.getList(this.contrat.uuid).subscribe((res) => {
    //   if (res) {
    //     avenants = res
    //     if (avenants && avenants.length > 0) {
    //       this.avenants = avenants;
    //       var mtPrevAvenant  = this.avenants[this.avenants.length - 1];
    //       this.mtPrevAvenant = mtPrevAvenant.montant;
    //     }
    //   }
    // })
    this.newForm();
    // this.bailleurService.getList().subscribe(res => {this.bailleurs = res})
    this.title = (!this.edit) ? "Ajouter un avenant" : "Modifier l'avenant " + this.avenant.objet;
  }

  ngOnInit(): void {
    this.editForm();
    // this.onCalcul()
  }

  newForm() {
    this.form = this.formBuild.group({
      id: [null],
      uuid: [null],
      // nature: [null, [Validators.required]],
      numero: [null, [Validators.required]],
      // projet: [this.projetUuid],
      contrat: [this.contrat.uuid],
      montant: [0],
      montantA: [0, [Validators.required]],
      objet: [null],
      incidentDqe: ["NON", [Validators.required]],
      devisQuantitatif: [null],
      lot: [null],
      // date: [null, [Validators.required]],
      observation: [null],
      // groupes: this.formBuild.array([
      //   this.formBuild.group({
      //     uuid: [null],
      //     id: [null],
      //     annee: [null],
      //     engagements: this.formBuild.array([
      //       this.formBuild.group({
      //         uuid: [null],
      //         id: [null],
      //         bailleur: [null],
      //         emprunt: [null],
      //         dons: [null],
      //         montant: [{value: 0, disabled: true}],
      //       })
      //     ]),
      //   })
      // ]),
      groupes: this.formBuild.array([]),
      options: this.formBuild.array([]),
      incidenceContrat: ['NON'],
      typeIncidenceContrat: ['POSITIVE'],
      dateD: [null],
      dateF: [null],
      dureeP: [null]
    });
  }
  editForm() {
    if (this.edit) {
      const data = this.avenantService.getAvenant();
      console.log(data)
      this.f.incidentDqe.setValue(data.incident)
      if (data.options && data.options.length > 0) {
        data.options.forEach((item) => {
          this.options.push(
            this.formBuild.group({
              id: [item.id],
              uuid: [item.uuid],
              designation: [item.title],
              prix: [item.prix],
              // montant: [item.montant],
              // total: [item.total],
              montant: [{value: !item.parentId ? null : item.montant, disabled: !item.parentId ? true : false}],
              total: [{value: !item.parentId ? null : item.total, disabled: !item.parentId ? true : false}],
              option: [item.uuid],
            })
          );
        });
      }

      if (data.engagements && data.engagements.length > 0) {
        data.engagements.forEach((groupe) => {
          var engagements = this.formBuild.array([]);
          groupe.options.forEach((item) => {
            // engagements.push(
              // this.formBuild.group({
              //   uuid: [item.uuid],
              //   id: [item.id],
              //   bailleur: [item.bailleur.uuid],
              //   emprunt: [item.emprunt],
              //   dons: [item.don],
              //   montant: [{value: item.montant, disabled: true}],
              // })
            // )
          })
          this.groupes.push(
            this.formBuild.group({
              uuid: [groupe.uuid],
              id: [groupe.id],
              annee: [groupe.annee.uuid],
              engagements: engagements
            })
          )
        });
      }

      if (data.incident === 'OUI') {
        // this.lotService.getList(this.contrat.marche.uuid).subscribe((res) => {
        //   console.log(res)
        //   if (res) {
        //     this.lots = res
        //     this.selectedLot = data.lot ? data.lot : null
        //   }
        // })

        // this.dqService.getList(data.lot ? data.lot.uuid : null).subscribe((res) => {
        //   console.log(res)
        //   if (res) {
        //     this.devisQuantitatifs = res
        //     this.selectedDqe = data.devisQuantitatif ? data.devisQuantitatif : null
        //   }
        // })
        this.chooseLotAndDqe = true
      }

      this.form.patchValue(data);

      this.filesContent = this.uploadService.onLoadFiles(this.avenant.folder)
      this.files = this.filesContent.files;
      this.inFiles = this.filesContent.inFiles;
    }
  }
  addGroupe() {
    return this.groupes.push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        annee: [null],
        engagements: this.formBuild.array([
          this.formBuild.group({
            uuid: [null],
            id: [null],
            bailleur: [null],
            emprunt: [null],
            dons: [null],
            montant: [{value: 0, disabled: true}],
          })
        ]),
      })
    );
  }
  addEngagement(groupe) {
    // @ts-ignore
    this.groupes.at(groupe).get('engagements').push(
      this.formBuild.group({
        uuid: [null],
        id: [null],
        bailleur: [null],
        emprunt: [null],
        dons: [null],
        montant: [{value: 0, disabled: true}],
      })
    );
  }
  onDeleteGroupe(i) {
    this.groupes.removeAt(i);
  }
  onDeleteEngagement(groupe, engagements) {
    // @ts-ignore
    this.groupes.at(groupe).get('engagements').removeAt(engagements);
  }
  onIncidentDqe(value) {
    if(value === 'OUI') {
      this.lots = this.contrat.lots
      // this.lotService.getList(this.contrat.marche.uuid).subscribe((res) => {
      //   console.log(res)
      //   if (res) {
      //     this.lots = res
      //   }
      // })
      // this.chooseLotAndDqe = true
    } else {
      this.f.devisQuantitatif.setValue(null)
      this.chooseLotAndDqe = false
      this.lots = []
    }
  }

  setLotUuid(uuid) {
    if(uuid) {
      this.f.lot.setValue(uuid)
      // this.dqService.getList(uuid).subscribe((res) => {
      //   console.log(res)
      //   if (res) {
      //     this.devisQuantitatifs = res
      //   }
      // })
    } else {
      this.f.lot.setValue(null)
      this.devisQuantitatifs = [];
    }
  }

  setDqeUuid(uuid) {
    if(uuid) {
      this.f.devisQuantitatif.setValue(uuid)
      this.onLoadDqe(uuid)
    } else {
      this.f.devisQuantitatif.setValue(null)
      this.options.controls = [];
    }
  }

  onLoadDqe(uuid) {
    // this.dqService.getSingle(uuid).subscribe((res: any) => {
    //   if (res) {
    //     this.dqe = res;
    //     this.options.controls = [];
    //     res.options.forEach((item) => {
    //       this.options.controls.push(
    //         this.formBuild.group({
    //           id: [item.id],
    //           uuid: [item.uuid],
    //           designation: [item.libelle],
    //           prix: [item.prix],
    //           montant: [{value: !item.parentId ? null : 0, disabled: !item.parentId ? true : false}],
    //           total: [{value: !item.parentId ? null : 0, disabled: !item.parentId ? true : false}],
    //           option: [item.uuid],
    //         })
    //       )
    //       this.onPush(item)
    //     })
    //   }
    // });
  }
  onPush(row: any) {
    this.dqe.options.forEach((item: any) =>{
      if(item.parent && item.parent.uuid === row.uuid){
        this.options.push(
          this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            designation: [item.libelle],
            prix: [item.prix],
            montant: [0],
            total: [0],
            option: [item.uuid],
          })
        )
        this.onPush(item)
      }
    })
  }
  setAnneeUuid(uuid, item) {
    if (uuid) {
      item.get('annee').setValue(uuid);
    }else{
      item.get('annee').setValue(null);
    }
  }
  // onCalcul() {
  //   let montantAvenant = 0
  //   let budget = this.contrat.montant;
  //   let montant = this.f.montant.value;

  //   if (this.f.typeIncidenceContrat === 'POSITIVE') {
  //     montantAvenant = budget + montant;
  //   }

  //   if (this.f.typeIncidenceContrat === 'NEGATIVE') {
  //     montantAvenant = budget - montant;
  //   }

  //   this.f.montantA.setValue(montantAvenant)
  // }
  onCalculOption(elem) {
    console.log(elem)
    let prix = 0;
    let montant = 0;
    let total = 0;
    prix = elem.get('prix').value;
    montant = elem.get('montant').value;
    total = prix + montant;
    elem.get('total').setValue(total);
    if(montant > prix) {
      Swal.fire(
        'Attention !',
        'Le montant ne peut être superieur au prix unitaire de base !',
        'warning'
      );
      elem.get('montant').reset();
      elem.get('total').reset();
    }
  }
  // onCalculEngagement() {
  //   var montant = 0;
  //   this.groupes.controls.forEach(item => {
  //     // @ts-ignore
  //     item.get('engagements').controls.forEach(elem => {
  //       montant = elem.get('dons').value + elem.get('emprunt').value;
  //       elem.get('montant').setValue(montant)
  //     });
  //   })
  //   // this.engagements.controls.forEach(elem => {
  //   //   emprunt += elem.emprunt;
  //   //   dons += elem.dons;
  //   //   montant = emprunt + dons;
  //   //   elem.get('montant').setValue(montant)
  //   // });
  //   var totalDons = 0;
  //   var totalEmprunt = 0;
  //   this.engagements.controls.forEach(elem => {
  //     emprunt = elem.get('emprunt').value;
  //     dons = elem.get('dons').value;
  //     totalEmprunt += emprunt;
  //     totalDons += dons;
  //     montant = totalEmprunt + totalDons;
  //     elem.get('montant').setValue(montant)
  //   });
  // }
  onCalculEngagement() {
    var montant = 0;
    this.groupes.controls.forEach(item => {
      // @ts-ignore
      item.get('engagements').controls.forEach(elem => {
        montant = elem.get('dons').value + elem.get('emprunt').value;
        elem.get('montant').setValue(montant)
      });
    })
  }
  onSubmit() {
    this.submit = true;
    const form = this.form.getRawValue();
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const file = this.uploadService.getDataFileUpload()
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.avenantService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.dismiss();
            this.uploadService.setDataForFolderUpload(null);
            this.uploadService.setDataForFileUpload(null);
            this.modal.close('ferme');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'AVENANT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'AVENANT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { }
      );
    } else {
      return;
    }
  }

  onIncidenceContratBase(value) {
    // if (value === 'OUI') {
    //   let dernierAvenant =  this.avenants[this.avenants.length - 1]
    //   let montant = (this.contrat.montantActualise && this.contrat.montantActualise !== 0) ? this.contrat.montantActualise : this.contrat.montant
    //   let dateD = (dernierAvenant.dateD !== null) ? DateHelperService.getFormatFrenchDate(dernierAvenant.dateD) : DateHelperService.getFormatFrenchDate(this.contrat.dateD)
    //   let dateF = (dernierAvenant.dateF !== null) ? DateHelperService.getFormatFrenchDate(dernierAvenant.dateF) : DateHelperService.getFormatFrenchDate(this.contrat.dateF)
    //   let dureeP = (dernierAvenant.dureeP !== null) ? dernierAvenant.dureeP : this.contrat.dureeP
    //   this.f.montant.setValue(montant)
    //   this.f.dateD.setValue(dateD)
    //   this.f.dateF.setValue(dateF)
    //   this.f.dureeP.setValue(dureeP)
    //   this.calculMontantA()
    // } else {
    //   this.f.montant.setValue(null)
    //   this.f.dateD.setValue(null)
    //   this.f.dateF.setValue(null)
    //   this.f.dureeP.setValue(null)
    // }
  }

  calculMontantA() {
    let montant = 0
    let calculWith = this.contrat.montantActualise && this.contrat.montantActualise !== 0 ? this.contrat.montantActualise : this.contrat.montant 
    if (this.f.typeIncidenceContrat.value === 'POSITIVE') {
      montant = calculWith + this.f.montant.value
    } else {
      montant = calculWith - this.f.montant.value
    }
    this.f.montantA.setValue(montant)
  }

  onChangeDate() {
    if (this.f.dateD.value && this.f.dateF.value) {
      // let dateD =  moment(this.f.dateD.value, 'DD-MM-YYYY')
      // let dateF =  moment(this.f.dateF.value, 'DD-MM-YYYY')
      // const compare = dateD.isAfter(dateF)
      // if (this.f.dateD.value && this.f.dateF.value) {
      //   this.f.dureeP.setValue(dateF.diff(dateD, 'months'))
      // } else {
      //   this.form.get('dureeP').reset();
      // }
      // if (compare && this.f.dateD.value && this.f.dateF.value) {
      //   Swal.fire(
      //     'Attention !',
      //     'La date de début ne peut être supérieur à la date de fin !',
      //     'warning'
      //   );
      //   this.form.get('dateF').reset();
      //   this.form.get('dureeP').reset();
      // }
    }
  }

  onClose(){
    this.form.reset()
    this.modal.close('ferme');
  }
  get f(): any { return this.form.controls; }
  get groupes() { return this.form.get('groupes') as FormArray; }
  get options() { return this.form.get('options') as FormArray; }
}
