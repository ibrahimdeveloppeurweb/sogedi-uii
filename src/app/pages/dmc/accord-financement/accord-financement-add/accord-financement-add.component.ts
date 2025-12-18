import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { Financement } from '@core/models/dmc/financement';
// import { Globals } from '@theme/shared/utils/globals';
import { Bailleur } from '@core/models/dmc/bailleur';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { ValidatorsEnums } from '@core/enums/validators.enums';
import { PrestationMod } from '@core/models/sap-mod/prestation';
import { FinancementService } from '@core/services/dmc/financement.service';
import { BailleurService } from '@core/services/dmc/bailleur.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PrestationModService } from '@core/services/sap-mod/prestation-mod.service';
// import { AssertNotNull } from '@angular/compiler';
// import { DateHelperService } from '@core/utils/date-helper.service';

@Component({
  selector: 'app-accord-financement-add',
  templateUrl: './accord-financement-add.component.html',
  styleUrls: ['./accord-financement-add.component.scss']
})
export class AccordFinancementAddComponent implements OnInit {
  bailleurs: Bailleur[] = [];
  bailleurSelected: Bailleur[] = [];
  prestations: PrestationMod[] = [];
  prestationSelected: PrestationMod[] = [];
  form: FormGroup;
  title: string = '';
  edit: boolean = false;
  submit: boolean = false;
  financement: Financement;
  // required = Globals.required;
  pndSelected: any;
  projetSelected: any;
  totalPrc: number = 0;
  prcPayer: number = 0;
  montantHt: number = 0;
  convertion: number = 0;
  montantTotal: number = 0;
  mtnPourcentage: number = 0;
  dataPrestations: any[] = []
  dataBailleurs: any[] = []

  entiteRow = [
    { label: "ANDE", value: "ANDE" },
    { label: "SOGEDI", value: "SOGEDI" },
  ];
  deviseRow = [
    { label: "XOF (XOF)", value: "XOF" },
    { label: "DOLLARS ($)", value: "DOLLARS" },
    { label: "EURO (€)", value: "EURO" },
  ];
  typeRow = [
    {label: "ETUDE", value: "ETUDE"},
    {label: "EXECUTION", value: "EXECUTION"}
  ];
  modeRow = [
    {label: "Entente directe", value: "ENTETE_DIRECT"},
    {label: "Gré a gré", value: "GRE_A_GRE"}
  ];

  file: any[] = [];
  inFile: any[] = [];
  files: any[] = [];
  inFiles: any[] = [];
  filesContent: any;

  constructor(
    public modeal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private bailleurService: BailleurService,
    private uploadService: FolderUploadService,
    private financementService: FinancementService,
    private prestationsService: PrestationModService
  ) {
    this.edit = this.financementService.edit;
    this.financement = this.financementService.getFinancement();
    this.title = (!this.edit) ? "Ajouter un accord de financement" : "Modifier l'accord de financement " + this.financement.libelle;
    this.newForm();
    // this.bailleurService.getList().subscribe(res => {
    //   if(res){
    //     this.bailleurs = res
    //   }
    // })
    // this.prestationsService.getList().subscribe(res => {
    //   if(res){
    //     this.prestations = res
    //   }
    // })
  }

  ngOnInit(): void {
    this.editForm();
  }

  loadBailleurs() {
    // this.bailleurService.getList().subscribe(res => {
    //   if(res){
    //     this.bailleurs = res
    //   }
    // })
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      type: [null, [Validators.required]],
      libelle: [null],
      devise: ['XOF'],
      mode: [null, [Validators.required]],
      prestations: [null],
      objectif: [null],
      date: [null, [Validators.required]],
      montantConvertir: [0],
      numero: [null, [Validators.required]],
      groupe: [null, [Validators.required]],
      montant: [0],
      bailleurs: [null, [Validators.required]],
      options: this.formBuild.array([]),
    });
  }

  editForm() {
    // if (this.edit) {
    //   const data = {...this.financementService.getFinancement()};
    //   data.date = DateHelperService.getFormatFrenchDateTime(data.date);
    //   this.form.patchValue(data);

    //   if (data.options.length > 0) {
    //     data.options.forEach((item) => {
    //       this.option.push(
    //         this.formBuild.group({
    //           uuid: [item.uuid],
    //           id: [item.id],
    //           libelle: [item.libelle, [Validators.required]],
    //           bailleur: [item.bailleur.uuid, [Validators.required]],
    //           montant: [item.montant, [Validators.required, Validators.pattern(ValidatorsEnums.number), Validators.minLength(0)]],
    //           prc: [item.prc, [Validators.required, Validators.pattern(ValidatorsEnums.number), Validators.minLength(0)]],
    //           description: [item.description],
    //         })
    //       );
    //     });
    //   }
    //   const tabBailleurs = [];
    //   const bailleurs = data.bailleurs
    //   if (bailleurs.length > 0) {
    //     bailleurs.forEach((item) => {
    //       tabBailleurs.push(
    //         item.uuid
    //       )
    //     })
    //     this.dataBailleurs = tabBailleurs;
    //     this.f.bailleurs.setValue(tabBailleurs);
    //   }
    //   const tabPrestation = [];
    //   const prestations = data.prestations
    //   if (prestations.length > 0) {
    //     prestations.forEach((item) => {
    //       tabPrestation.push(
    //         item.uuid
    //       )
    //     })
    //     this.dataPrestations = tabPrestation;
    //     this.f.prestations.setValue(tabPrestation);
    //   }
    //   this.projetSelected = data.groupe;
    //   this.f.groupe.setValue(data.groupe.uuid);
    //   this.filesContent = this.uploadService.onLoadFiles(this.financement.folder)
    //   this.files = this.filesContent.files;
    //   this.inFiles = this.filesContent.inFiles;
    //   this.onCalcul();
    //   this.loadBailleurs()
    //   this.onChangeDevise();
    // }
  }

  setProjetUuid(uuid) {
    if (uuid) {
      this.f['groupe'].setValue(uuid);
    } else {
      this.f['groupe'].setValue(null);
    }
  }

  onChangeBailleur(montant = null){
    this.option.controls = []
    // this.dataBailleurs.forEach(item => {
    //   var bailleur = null
    //   bailleur = this.bailleurs.find(row => { if (row.uuid === item) {  return item; } });
    //   this.option.push(
    //     this.formBuild.group({
    //       uuid: [null],
    //       id: [null],
    //       libelle: [bailleur.libelle, [Validators.required]],
    //       bailleur: [item, [Validators.required]],
    //       montant: [this.dataBailleurs.length == 1 ? montant : 0, [Validators.required, Validators.pattern(ValidatorsEnums.number), Validators.minLength(0)]],
    //       prc: [(this.dataBailleurs.length == 1 && montant) ? 100 : 0, [Validators.required, Validators.pattern(ValidatorsEnums.number), Validators.minLength(0)]],
    //       description: [null],
    //     })
    //   );
    // });
  }

  onChangeDevise() {
    let XOF = 1;
    let montantConvertir = 0;
    let EURO = 656.42;
    let DOLLARS = 595.99;
    let device = this.f['devise'].value;
    let montant = this.f['montant'].value;
    if(device == 'XOF') {
      XOF = montant;
      montantConvertir = XOF;
    } else if (device == 'DOLLARS') {
      montantConvertir = montant * DOLLARS;
    } else if(device == 'EURO') {
      montantConvertir = montant * EURO;
    } else {}
    this.convertion = montantConvertir;
    this.f['montantConvertir'].setValue(this.convertion);
    this.onChangeBailleur(montant)
  }

  onCalcul() {
    let prc = 0;
    let total = 0;    
    let totalPrc = 0;
    let prcPayer = 0;
    let montant = this.f['montant'].value;
    this.option.controls.forEach(item => {
      total = total + item.get('montant').value;
      totalPrc = totalPrc + item.get('prc').value;

      if(total > montant) {
        Swal.fire(
          'Attention !',
          "Le montant (Prêt bailleur) ne peut être supérieur au montant TTC en XOF.",
          'warning'
        );
        item.get('montant').setValue(0)
      }
      // if(this.dataBailleurs.length = 1) {
      //   item.get('montant').setValue(montant)
      // }
    });
    this.option.controls.forEach(item => {
      prc = Math.round(((item.get('montant').value * 100) / this.f['montant'].value))
      item.get('prc').setValue(prc);
    });

    this.totalPrc = totalPrc / this.option.controls.length
    this.montantHt = total
    prcPayer = (this.montantHt * 100) / this.totalPrc
    this.prcPayer = prcPayer
  }

  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.getRawValue();
      const files = this.uploadService.getDataFolderUpload()
      const data = this.uploadService.onSaveFormData(form, files);
      this.financementService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.uploadService.setDataForFolderUpload(null);
            this.modeal.dismiss();
            this.modeal.close('ferme');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'FINANCEMENT_UPDATED', payload: res.data});
            } else {
              this.emitter.emit({action: 'FINANCEMENT_ADD', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => {}
      );
    } else {
      return;
    }
  }

  onClose(){
    this.form.reset()
    this.modeal.close('ferme');
  }

  get f() {return this.form.controls;}
  get option() { return this.form.get('options') as FormArray; }
}
