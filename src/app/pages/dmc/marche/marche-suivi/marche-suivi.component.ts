import { filter } from 'rxjs/operators';
import { OptionPlanningMarche } from '@core/models/dmc/option-planning-marche';
import { PlanningMarcheService } from '@core/services/dmc/planning-marche.service';
import { PlanningMarche } from '@core/models/dmc/planning-marche';
import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Marche } from '@core/models/dmc/marche';
// import { Globals } from '@shared/utils/globals';
import {MarcheService} from '@core/services/dmc/marche.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { OptionPlanningMarcheService } from '@core/services/dmc/option-planning-marche.service';
// import moment = require('moment');
import { MarcheSuiviShowComponent } from '../marche-suivi-show/marche-suivi-show.component';
import { MarcheSuiviUpdateComponent } from '../marche-suivi-update/marche-suivi-update.component';
import { OptionMarcheService } from '@core/services/dmc/option-marche.service';

@Component({
  selector: 'app-marche-suivi',
  templateUrl: './marche-suivi.component.html',
  styleUrls: ['./marche-suivi.component.scss']
})
export class MarcheSuiviComponent implements OnInit {
  @Input() marche: Marche;
  @Input() plannings: PlanningMarche[] =  [];
  form: FormGroup;
  title: string = '';
  submit: boolean = false;
  // required = Globals.required;
  formSuivi: FormGroup;
  planningss: any[]= []

  etats = [
    { label: "ATTENTE", value: "ATTENTE"},
    { label: "TERMINE", value: "TERMINE"},
  ]
  selectedFiles: FileList[];
  public filesList = [];
  proofFileName: any

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private marcheService: MarcheService,
    private uploadService: FolderUploadService,
    private planningMarcheService: PlanningMarcheService,
    private optionPlanningMarcheService: OptionPlanningMarcheService,
    private optionMarcheService: OptionMarcheService
  ) {
    this.title = "Suivi du planning du marché"
    this.newForm();
    this.marche = this.marcheService.getMarche()

    console.log(this.marche.options)

  }

  ngOnInit(): void {
    // this.newForm();
    // if(this.plannings.length > 0 ) {
    //  this.itemSuiPlanning();
    // }
    console.log("this.plannings", this.plannings)
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      planningsF: this.formBuild.array([
        this.formBuild.group({
          id: [null],
          uuid: [null],
          ligne: this.formBuild.array([]),
        })
      ]),
    });
  }

  itemSuiPlanning() {
    this.planningsF.controls = [];
    let defaultOptions = [];
    this.plannings.forEach((planning) => {
     if(planning) {
        let defaultOptions2 = [];
        let options = this.marche.options && this.marche.options.length > 0 ? this.marche.options : planning.options;
        options.forEach((item) => {
          let proof = null
          let folder = item.folder ? item.folder : null
          let files = folder ? folder.files : null
          proof = (files && files.length > 0) ? files[0] : null
          const data = this.formBuild.group({
            id: [item.id],
            uuid: [item.uuid],
            libelle: [item.libelle],
            // dateP:[item.deadline ? moment(item.deadline).format('DD-MM-YYYY') : null, [Validators.required]],
            // dateR:[item.dateRealisation ? moment(item.dateRealisation).format('DD-MM-YYYY') : null, [Validators.required]],
            etat:[item.etat ? item.etat : 'ATTENTE', [Validators.required]],
            proof:[proof ? proof.name : null],
            planning: [planning.uuid],
            create: [item.create],
            createtAt: [item.createdAt],
            update: [item.update],
            updatedAt: [item.updatedAt],
            libelleMode: [planning.libelleMode],
            mode: [planning.mode]
          });
          defaultOptions2.push(data);
        })
        const data = this.formBuild.group({
          id: [planning.id],
          uuid: [planning.uuid],
          ligne: this.formBuild.array(defaultOptions2),
          libelleMode: [planning.libelleMode]
        })
      ;
      defaultOptions.push(data);
     }
     this.planningsF.controls = defaultOptions;
    });
  }

  // itemSuiPlanning() {
  //   this.planningsF.controls = [];
  //   let defaultOptions = [];
  //   this.plannings.forEach((planning) => {
  //    if(planning) {
  //       let defaultOptions2 = [];
  //       planning.options.forEach((item) => {
  //         let proof = null
  //         let folder = item.folder ? item.folder : null
  //         let files = folder ? folder.files : null
  //         proof = (files && files.length > 0) ? files[0] : null
  //         const data = this.formBuild.group({
  //           id: [item.id],
  //           uuid: [item.uuid],
  //           libelle: [item.libelle],
  //           dateP:[item.deadline ? moment(item.deadline).format('DD-MM-YYYY') : null, [Validators.required]],
  //           dateR:[item.dateRealisation ? moment(item.dateRealisation).format('DD-MM-YYYY') : null, [Validators.required]],
  //           etat:[item.etat ? item.etat : 'ATTENTE', [Validators.required]],
  //           proof:[proof ? proof.name : null],
  //           planning: [planning.uuid],
  //           create: [item.create],
  //           createtAt: [item.createdAt],
  //           update: [item.update],
  //           updatedAt: [item.updatedAt],
  //           libelleMode: [planning.libelleMode],
  //           mode: [planning.mode]
  //         });
  //         defaultOptions2.push(data);
  //       })
  //       const data = this.formBuild.group({
  //         id: [planning.id],
  //         uuid: [planning.uuid],
  //         ligne: this.formBuild.array(defaultOptions2),
  //         libelleMode: [planning.libelleMode]
  //       })
  //     ;
  //     defaultOptions.push(data);
  //    }
  //    this.planningsF.controls = defaultOptions;
  //   });
  // }

  onSubmitRow(i, el) {
    const form = el.value;
    const files = this.filesList
    const data = this.uploadService.onSaveFormData(form, files)
    this.optionPlanningMarcheService.add(data).subscribe(
      res => {
        if (res.status === 'success') {
          this.uploadService.setDataForFolderUpload(null);
          this.uploadService.setDataForFileUpload(null);
          this.modal.close('new');
          this.modal.dismiss();
          if (this.form.value.uuid) {
            this.emitter.emit({action: 'OPTION_PLANNING_MARCHE_UPDATED', payload: res.data});
          } else {
            this.emitter.emit({action: 'OPTION_PLANNING_MARCHE_ADD', payload: res.data});
          }
        }
        this.emitter.stopLoading();
      },
      error => { }
    );
  }
  show(row){
    // this.optionPlanningMarcheService.setOptionPlanningMarche(row);
    this.optionMarcheService.setOption(row)
    console.log(row)
    this.modale(MarcheSuiviShowComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  uploadProof(files?, el?) {
    this.selectedFiles = [];
    this.filesList = [];
    this.proofFileName = ''
    this.selectedFiles = files.target.files;
    if(this.selectedFiles) {
      if (this.filesList.length != 0) {
        this.filesList = this.filesList.filter((file) => file.name !== "Preuve - " + el.value.libelle)
      }
      this.filesList.push({
        'name': "Preuve - " + el.value.libelle,
        'file': this.selectedFiles[0]
      })
    }
    const arr = Array.from(this.selectedFiles);
    //@ts-ignore
    let proofFileName = arr[0].name;
    if(arr && proofFileName) {el.controls.proof.setValue(proofFileName);}
    this.proofFileName = this.selectedFiles[0]
    this.selectedFiles = null;
  }

  updateData(option, marche) {
    // this.optionPlanningMarcheService.setOptionPlanningMarche(option);
    // this.planningMarcheService.setPlanningMarche(planning)
    this.optionMarcheService.setOption(option)
    this.marcheService.setMarche(marche)
    this.modale(MarcheSuiviUpdateComponent, 'modal-basic-title', 'lg', true, 'static')
  }

  modale(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      // if(result == 'new') {
        // this.optionPlanningMarcheService.getList(null).subscribe(res => {
        //   this.planningss = res;
        // }, error => {});
      // }
    }, (reason) => {});
  }

  get planningsF() { return this.form.get('planningsF') as FormArray; }
}
