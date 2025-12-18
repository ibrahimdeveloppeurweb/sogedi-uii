import { environment } from '../../../../../../environments/environment';
import { PreviewService } from '@core/services/other/preview.service';
import { DqeSimplifieService } from '@core/services/dmc/dqe-simplifie.service';
import { FinancementService } from '@core/services/dmc/financement.service';
import { Financement } from '@core/models/dmc/financement';
import { ToastrService } from 'ngx-toastr';
import { ConventionService } from '@core/services/dmc/convention.service';
import { DqService } from '@core/services/dmc/dq.service';
import { ImportationService } from '@core/services/other/importation.service';
import { Component, OnInit } from '@angular/core';
import { Lot } from '@core/models/dmc/lot';
import { LotService } from '@core/services/dmc/lot.service';
import { Location } from '@angular/common';
import { CapaciteFinanciere } from '@core/models/dmc/capacite-financiere';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChiffreAffaire } from '@core/models/dmc/chiffre-affaire';
import { Cautionnement } from '@core/models/dmc/cautionnement';
import { Dao } from '@core/models/dmc/dao';
// import { NumberToLetter } from 'convertir-nombre-lettre';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { CapaciteFinanciereService } from '@core/services/dmc/capacite-financiere.service';
import { ChiffreAffaireService } from '@core/services/dmc/chiffre-affaire.service';
import { CautionnementService } from '@core/services/dmc/cautionnement.service';
import { ActivatedRoute, Router } from '@angular/router';
// import { AngularEditorConfig } from '@kolkov/angular-editor';
// import { ImportationComponent } from '@appRoot/theme/shared/components/importation/importation.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DqeSimplifieComponent } from '../dqe-simplifie/dqe-simplifie.component';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgxPermissionsService } from 'ngx-permissions';
// import { Globals } from '@theme/shared/utils/globals';
import { DqAddComponent } from '../dq-add/dq-add.component';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';

@Component({
  selector: 'app-lot-show-global',
  templateUrl: './lot-show-global.component.html',
  styleUrls: ['./lot-show-global.component.scss']
})
export class LotShowGlobalComponent implements OnInit {

  lot: Lot
  submit: boolean = false
  edit: boolean = false
  capaciteFinanciere: CapaciteFinanciere
  CapaciteFinanciere: CapaciteFinanciere
  ChiffreAffaire: ChiffreAffaire
  Cautionnement: Cautionnement
  Dao: Dao
  uuidLot: string = ''
  type: string = ''

  capaciteForm: FormGroup
  chiffreAffaireForm: FormGroup
  cautionnementForm: FormGroup
  specificationRow = [
    { label: "Doit satisfaire au critère", value: "SATISFAIT"},
    { label: "Sans objet", value: "AUCUN"}
  ];
  // configUpdate: AngularEditorConfig = {
  //   editable: false,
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
  accordF: Financement
  publicUrl = environment.publicUrl
  dqeSimplifies: any[] = []
  dqe: any[] = []
  dtOptions: any = {};
  activatedTab: string = 'AO'
  plannings: any[] = []

  constructor(
    private lotService: LotService,
    private _location: Location,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private uploadService: FolderUploadService,
    private capaciteFinaciereService: CapaciteFinanciereService,
    private chiffreAffaireService: ChiffreAffaireService,
    private cautionnementService: CautionnementService,
    private route: ActivatedRoute,
    public router: Router,
    private importationService: ImportationService,
    private modalService: NgbModal,
    // private dqService: DqService,
    private dqService: DevisQuantitatifService,
    private conventionService: ConventionService,
    private toastr: ToastrService,
    private financementService: FinancementService,
    private dqeSimplifieService: DqeSimplifieService,
    private permissionsService: NgxPermissionsService,
    private previewService: PreviewService,
    private planningProjetService: PlanningProjetService
  ) {
    const permission = JSON.parse(localStorage.getItem('sgd_permission_token')) ? JSON.parse(localStorage.getItem('sgd_permission_token')) : [];
    this.permissionsService.loadPermissions(permission);
      this.newForm();
      // this.lotService.getSingle(this.route.snapshot.params['id']).subscribe(res => {
      //   if(res) {
      //     this.lot = res.data;
      //     this.newForm();
      //     if(this.lot){
      //       this.dqeSimplifies = this.lot.dqeSimplifies
      //       if(this.lot.capaciteFinanciere){
      //         this.fCapacite.uuid.setValue(this.lot.capaciteFinanciere.uuid)
      //         this.fCapacite.lot.setValue(this.lot.uuid)
      //         this.fCapacite.numero.setValue(this.lot.numero)
      //         this.fCapacite.chiffre.setValue(this.lot.capaciteFinanciere.chiffre)
      //         this.fCapacite.lettre.setValue(this.lot.capaciteFinanciere.lettre)
      //         this.fCapacite.entiteUniqueCritere.setValue(this.lot.capaciteFinanciere.entiteUniqueCritere)
      //         this.fCapacite.partieCombineeCritere.setValue(this.lot.capaciteFinanciere.partieCombineeCritere)
      //         this.fCapacite.chaquePartieCritere.setValue(this.lot.capaciteFinanciere.chaquePartieCritere)
      //         this.fCapacite.auMoinsPartieCritere.setValue(this.lot.capaciteFinanciere.auMoinsPartieCritere)
      //       }
      //       if(this.lot.chiffreAffaire){
      //         this.cChiffre.uuid.setValue(this.lot.chiffreAffaire.uuid)
      //         this.cChiffre.lot.setValue(this.lot.uuid)
      //         this.cChiffre.numero.setValue(this.lot.numero)
      //         this.cChiffre.chiffre.setValue(this.lot.chiffreAffaire.chiffre)
      //         this.cChiffre.lettre.setValue(this.lot.chiffreAffaire.lettre)
      //         this.cChiffre.entiteUniqueCritere.setValue(this.lot.chiffreAffaire.entiteUniqueCritere)
      //         this.cChiffre.partieCombineeCritere.setValue(this.lot.chiffreAffaire.partieCombineeCritere)
      //         this.cChiffre.chaquePartieCritere.setValue(this.lot.chiffreAffaire.chaquePartieCritere)
      //         this.cChiffre.auMoinsPartieCritere.setValue(this.lot.chiffreAffaire.auMoinsPartieCritere)
      //       }
      //       if(this.lot.cautionnement){
      //         this.aCaution.uuid.setValue(this.lot.cautionnement.uuid)
      //         this.aCaution.lot.setValue(this.lot.uuid)
      //         this.aCaution.numero.setValue(this.lot.numero)
      //         this.aCaution.chiffre.setValue(this.lot.cautionnement.chiffre)
      //         this.aCaution.lettre.setValue(this.lot.cautionnement.lettre)
      //         this.aCaution.entiteUniqueCritere.setValue(this.lot.cautionnement.entiteUniqueCritere)
      //         this.aCaution.partieCombineeCritere.setValue(this.lot.cautionnement.partieCombineeCritere)
      //         this.aCaution.chaquePartieCritere.setValue(this.lot.cautionnement.chaquePartieCritere)
      //         this.aCaution.auMoinsPartieCritere.setValue(this.lot.cautionnement.auMoinsPartieCritere)
      //       }
      //     }
      //   }
      // });
    // this.lot = this.lotService.getLot()
    // this.newForm()
    // if(this.lot){
    //   if(this.lot.capaciteFinanciere){
    //     this.fCapacite.numero.setValue(this.lot.numero)
    //     this.fCapacite.chiffre.setValue(this.lot.capaciteFinanciere.chiffre)
    //     this.fCapacite.lettre.setValue(this.lot.capaciteFinanciere.lettre)
    //     this.fCapacite.entiteUniqueCritere.setValue(this.lot.capaciteFinanciere.entiteUniqueCritere)
    //     this.fCapacite.partieCombineeCritere.setValue(this.lot.capaciteFinanciere.partieCombineeCritere)
    //     this.fCapacite.chaquePartieCritere.setValue(this.lot.capaciteFinanciere.chaquePartieCritere)
    //     this.fCapacite.auMoinsPartieCritere.setValue(this.lot.capaciteFinanciere.auMoinsPartieCritere)
    //   }
    //   if(this.lot.chiffreAffaire){
    //     this.cChiffre.numero.setValue(this.lot.numero)
    //     this.cChiffre.chiffre.setValue(this.lot.chiffreAffaire.chiffre)
    //     this.cChiffre.lettre.setValue(this.lot.chiffreAffaire.lettre)
    //     this.cChiffre.entiteUniqueCritere.setValue(this.lot.chiffreAffaire.entiteUniqueCritere)
    //     this.cChiffre.partieCombineeCritere.setValue(this.lot.chiffreAffaire.partieCombineeCritere)
    //     this.cChiffre.chaquePartieCritere.setValue(this.lot.chiffreAffaire.chaquePartieCritere)
    //     this.cChiffre.auMoinsPartieCritere.setValue(this.lot.chiffreAffaire.auMoinsPartieCritere)
    //   }
    //   if(this.lot.cautionnement){
    //     this.aCaution.numero.setValue(this.lot.numero)
    //     this.aCaution.chiffre.setValue(this.lot.cautionnement.chiffre)
    //     this.aCaution.lettre.setValue(this.lot.cautionnement.lettre)
    //     this.aCaution.entiteUniqueCritere.setValue(this.lot.cautionnement.entiteUniqueCritere)
    //     this.aCaution.partieCombineeCritere.setValue(this.lot.cautionnement.partieCombineeCritere)
    //     this.aCaution.chaquePartieCritere.setValue(this.lot.cautionnement.chaquePartieCritere)
    //     this.aCaution.auMoinsPartieCritere.setValue(this.lot.cautionnement.auMoinsPartieCritere)
    //   }
    // }
  }

  ngOnInit(): void {
    // this.dtOptions = Globals.dataTable;
    this.newForm();
  }

  back(){
    this._location.back();
  }

  newForm(){
    this.capaciteForm = this.formBuild.group({
      uuid: [null],
      // uuid: [this.lot.capaciteFinanciere.uuid],
      numero: [null],
      chiffre: [null, [Validators.required]],
      lettre: [null],
      entiteUniqueCritere: [null],
      partieCombineeCritere: [null],
      chaquePartieCritere: [null],
      auMoinsPartieCritere: [null],
      // lot: [this.lot.uuid],
      lot: [null],
    });
    this.chiffreAffaireForm = this.formBuild.group({
      uuid: [null],
      // uuid: [this.lot.chiffreAffaire.uuid],
      numero: [null],
      chiffre: [null, [Validators.required]],
      lettre: [null],
      entiteUniqueCritere: [null],
      partieCombineeCritere: [null],
      chaquePartieCritere: [null],
      auMoinsPartieCritere: [null],
      nbrAnneeChiffreAffaire: [null],
      nbrAnneeChiffreAffaireLettre: [null],
      // lot: [this.lot.uuid],
      lot: [null],
    });
    this.cautionnementForm = this.formBuild.group({
      // uuid: [this.lot.cautionnement.uuid],
      uuid: [null],
      numero: [null],
      chiffre: [null, [Validators.required]],
      lettre: [null],
      entiteUniqueCritere: [null],
      partieCombineeCritere: [null],
      chaquePartieCritere: [null],
      auMoinsPartieCritere: [null],
      // lot: [this.lot.uuid],
      lot: [null],
    });
  }

  onPutMontantCapacite(row) {
    if(row.value.chiffre !== 0 || row.value.chiffre !== null || row.value.chiffre !== undefined) {
      // this.fCapacite.lettre.setValue(row.value.chiffre === null? '' :NumberToLetter(row.value.chiffre));
    } else {
      // this.fCapacite.lettre.setValue(null);
      // this.fCapacite.chiffre.setValue(0);
    }
  }

  onPutNbreAnneeChiffreAffaire(row) {
    if(row.value.nbrAnneeChiffreAffaire !== 0 || row.value.nbrAnneeChiffreAffaire !== null || row.value.nbrAnneeChiffreAffaire !== undefined) {
      // this.cChiffre.nbrAnneeChiffreAffaireLettre.setValue(row.value.nbrAnneeChiffreAffaire === null ? '' : NumberToLetter(row.value.nbrAnneeChiffreAffaire));
    } else {
      // this.cChiffre.nbrAnneeChiffreAffaireLettre.setValue(null);
      // this.cChiffre.nbrAnneeChiffreAffaire.setValue(0);
    }
  }

  onPutMontantChiffreAffaire(row) {
    if(row.value.chiffre !== 0 || row.value.chiffre !== null || row.value.chiffre !== undefined) {
      // this.cChiffre.lettre.setValue(row.value.chiffre === null? '' : NumberToLetter(row.value.chiffre));
    } else {
      // this.cChiffre.lettre.setValue(null);
      // this.cChiffre.chiffre.setValue(0);
    }
  }


  onPutMontantCausionnement(row) {
    if(row.value.chiffre !== 0 || row.value.chiffre !== null || row.value.chiffre !== undefined) {
      // this.aCaution.lettre.setValue(row.value.chiffre === null ? '' : NumberToLetter(row.value.chiffre));
    } else {
      // this.aCaution.lettre.setValue(null);
      // this.aCaution.chiffre.setValue(0);
    }
  }

  onSubmitCapaciteFinanciere() {
    this.submit = true;
    if (this.capaciteForm.valid) {
      const form = this.capaciteForm.value;
      const data = this.uploadService.onSaveFormData(form);
      this.capaciteFinaciereService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            if (this.capaciteForm.value.uuid) {
              this.emitter.emit({action: 'DAO_UPDATED', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onSubmitChiffreAffaire() {
    this.submit = true;
    if (this.chiffreAffaireForm.valid) {
      const form = this.chiffreAffaireForm.value;
      const data = this.uploadService.onSaveFormData(form);
      this.chiffreAffaireService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            if (this.chiffreAffaireForm.value.uuid) {
              this.emitter.emit({action: 'DAO_UPDATED', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onSubmitCausionnement() {
    this.submit = true;
    if (this.cautionnementForm.valid) {
      const form = this.cautionnementForm.value;
      const data = this.uploadService.onSaveFormData(form);
      this.cautionnementService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            if (this.cautionnementForm.value.uuid) {
              this.emitter.emit({action: 'DAO_UPDATED', payload: res.data});
            }
          }
          this.emitter.stopLoading();
        },
        error => { });
    } else {
      return;
    }
  }

  onViewDhtml(type) {
    // this.type = null;
    // setTimeout(() => {
    //   this.type = type
    // }, 3000)

    if (type === 'DQ-BPU') {
      this.router.navigate(['/admin/dmc/lot/dq-bpu/show/' + this.lot.uuid]);
    } else if (type === 'DQE') {
      this.router.navigate(['/admin/dmc/lot/dqe/show/' + this.lot.uuid]);
    } else if (type === 'DQE-PLANNING') {
      this.router.navigate(['/admin/dmc/lot/dqe-planning/show/' + this.lot.uuid]);
    }
  }

  onImportation(type){
    if(type === 'DQE') {
      this.modalService.dismissAll();
      this.importationService.setType(type);
      // this.modal(ImportationComponent, 'modal-basic-title', 'md', true, 'static');
    }
  }

  // onModel(type) {
  //   if(type === 'DQE') {
  //     this.dqService.getGenerer(this.lot.uuid);
  //   }
  // }

  // showConvention() {
  //   if (this.lot) {
  //     if (this.lot.marche.groupeProjet) {
  //       let convention = this.lot.marche.groupeProjet.convention
  //       let conventionFromProjet = this.lot.projet ? this.lot.projet.groupe.convention : null

  //       convention  = convention ? convention : conventionFromProjet

  //       if (convention) {
  //         this.conventionService.setConvention(convention);
  //         this.router.navigate(['/admin/dmc/convention/show/' + convention.uuid]);
  //       } else {
  //         this.toastr.warning('L\'appel d\'offre de ce lot n\'a pas de convention.', 'Attention', {
  //           progressBar: true,
  //           tapToDismiss: true,
  //           timeOut: 5000,
  //           easeTime: 2000
  //         })
  //       }
  //     } else {
  //       this.toastr.warning('L\'appel d\'offre de ce lot n\'est pas lié a un groupe de projet.', 'Attention', {
  //         progressBar: true,
  //         tapToDismiss: true,
  //         timeOut: 5000,
  //         easeTime: 2000
  //       })
  //     }
  //   }
  // }

  showConvention() {
    // if (this.lot) {
    //   if (this.lot.projet) {
    //     if (this.lot.projet.groupe) {
    //       let convention = this.lot.projet ? this.lot.projet.groupe.convention : null
    //       if (convention) {
    //         this.conventionService.setConvention(convention);
    //         this.router.navigate(['/admin/dmc/convention/show/' + convention.uuid]);
    //       } else {
    //         this.toastr.warning('L\'appel d\'offre de ce lot n\'a pas de convention.', 'Attention', {
    //           progressBar: true,
    //           tapToDismiss: true,
    //           timeOut: 5000,
    //           easeTime: 2000
    //         })
    //       }
    //     }
    //   }
    // }
  }

  // showFinancement() {
  //   this.lotService.getSingle(this.lot.uuid).subscribe((res) => {
  //     let marche = res.data.marche
  //     if (marche.groupeProjet) {
  //       if (this.lot.marche.groupeProjet.financement) {
  //         this.financementService.getSingle(this.lot.marche.groupeProjet.financement.uuid).subscribe((res: any) => {
  //           this.accordF = res.data
  //           this.financementService.setFinancement(this.accordF)
  //           if (!this.accordF) {
  //             this.toastr.info(
  //               'L\'appel d\'offre de ce lot n\'a pas d\'accord de financement.',
  //               'Attention', {
  //                 progressBar: true,
  //                 tapToDismiss: true,
  //                 timeOut: 5000,
  //                 easeTime: 2000
  //               }
  //             )
  //           }
  //         })
  //       } else {
  //         this.toastr.info(
  //           'L\'appel d\'offre de ce lot n\'a pas d\'accord de financement.',
  //           'Attention', {
  //             progressBar: true,
  //             tapToDismiss: true,
  //             timeOut: 5000,
  //             easeTime: 2000
  //           }
  //         )
  //       }
  //     }
  //   })
  // }

  showFinancement() {
    // this.lotService.getSingle(this.lot.uuid).subscribe((res) => {
    //   if (this.lot.projet) {
    //     if (this.lot.projet.groupe) {
    //       this.accordF = this.lot.projet ? this.lot.projet.groupe.financement : null
    //       this.financementService.setFinancement(this.accordF)
    //       console.log(this.accordF)
    //       if (!this.accordF) {
    //         this.toastr.info(
    //           'L\'appel d\'offre de ce lot n\'a pas d\'accord de financement.',
    //           'Attention', {
    //             progressBar: true,
    //             tapToDismiss: true,
    //             timeOut: 5000,
    //             easeTime: 2000
    //           }
    //         )
    //       }
    //     }
    //   }
    // })
  }

  addDQE() {
    this.lotService.setLot(this.lot);
    this.dqService.edit = false;
    console.log(this.lot)
    if (this.lot.projet) {
      if (this.lot.projet.nouveau === 'NON') {
        this.modal(DqeSimplifieComponent, 'modal-basic-title', 'md', true, 'static');
      }
      if (this.lot.projet.nouveau === 'OUI') {
        this.modal(DqAddComponent, 'modal-basic-title', 'lg', true, 'static');
      }
    } else {
      this.modal(DqAddComponent, 'modal-basic-title', 'lg', true, 'static');
    }
  }

  onChangeTab(value) {
    if (value === "DQE_SIMPLIFIE") {
      this.activatedTab = value
      // this.dqeSimplifieService.getList(this.lot.uuid).subscribe((res: any) => {
      //   if (res) {
      //     this.dqeSimplifies = res
      //   } else {
      //     this.dqeSimplifies = []
      //   }
      // })
    } else if (value === "DQE") {
      this.activatedTab = value
      // this.dqService.getList(this.lot.uuid).subscribe((res: any) => {
      //   if (res) {
      //     this.dqe = res
      //   } else {
      //     this.dqe = []
      //   }
      // })
    } else if (value === "PLANNING") {
      this.activatedTab = value
      // this.planningProjetService.getList(this.lot.uuid).subscribe((res: any) => {
      //   if (res) {
      //     this.plannings = res
      //   } else {
      //     this.plannings = []
      //   }
      // })
    }
  }

  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
       if(result === 'DQE_SIMPLIFIE_ADD') {
        if(this.activatedTab === 'DQE_SIMPLIFIE') {
          this.onChangeTab('DQE_SIMPLIFIE');
        }
      }
    }, (reason) => {});
  }

  generateModelDQE() {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment générer un modèle de devis quantitatif estimatif ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: '<i class="fas fa-window-close"></i> Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Générer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.dqService.generateModel(this.lot.uuid);
      }
    });
  }

  generateDqeRecap(type) {
    console.log(type)
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment générer / actualiser le devis quantitatif estimatif récapitulatif ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: '<i class="fas fa-window-close"></i> Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Générer / Actualiser',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        if (type === 'ENTREPRISE_TRAVAUX') {
          this.dqe.forEach((item: any) => {
            if (item.modeleDQ && item.type === "ENTREPRISE_TRAVAUX") {
              this.dqService.generateRecap(this.lot.uuid, type).subscribe((res: any) => {
                console.log(res)
              })
            } else {

            }
          })
        }
        if (type === 'MISSION_CONTROLE') {
          this.dqe.forEach((item: any) => {
            if (item.modeleDQ && item.type === "MISSION_CONTROLE") {
              this.dqService.generateRecap(this.lot.uuid, type).subscribe((res: any) => {
                console.log(res)
              })
            } else {
              
            }
          })
        }
      }
    });
  }

  get fCapacite() { return this.capaciteForm.controls; }
  get cChiffre() { return this.chiffreAffaireForm.controls; }
  get aCaution() { return this.cautionnementForm.controls; }
  get capacite() { return this.capaciteForm.get('capacite') as FormArray; }
  get chiffreAffaire() { return this.chiffreAffaireForm.get('chiffreAffaire') as FormArray; }
  get cautionnement() { return this.cautionnementForm.get('cautionnement') as FormArray; }

}
