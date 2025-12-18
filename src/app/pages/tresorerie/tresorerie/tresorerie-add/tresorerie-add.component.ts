import { Component, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { AgentService } from '@core/services/rh/agent.service';
import { TresorerieService } from '@core/services/tresorerie/tresorerie.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { Agent } from '@core/models/rh/agent';
import { ActivatedRoute } from '@angular/router';
// import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
// import { Globals } from '@appRoot/theme/shared/utils/globals';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { FolderUploadService } from '@appRoot/service/folder-upload.service';
// import { TresorerieService } from '@appRoot/service/tresorerie/tresorerie.service';
// import { AgentService } from '@appRoot/service/agent.service';

@Component({
  selector: 'app-tresorerie-add',
  templateUrl: './tresorerie-add.component.html',
  styleUrls: ['./tresorerie-add.component.scss']

})
export class TresorerieAddComponent {
  tresorerie: Tresorerie;
  files: any[] = [];
  inFiles: any[] = [];
  loading: boolean = false;
  isLoading: boolean = false;
  form!: UntypedFormGroup;
  title: string = '';
  isEditMode: boolean = false;
  agents: Agent[] = [];
  edit: boolean = false;
  submit: boolean = false;
  pndSelected: any;
  modalRefData: any;
  agentSelected: any;
  dataGerants: any[] = [];
  anneeSelected: any;
  nbDuree = 0;
  id: any;
  validation = GlobalComponent.validation;
  typeRow = [
    { label: 'BANQUE', value: 'BANQUE' },
    { label: 'CAISSE', value: 'CAISSE' },
  ]
  missionService: any;
  agentsRow: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    public activeModal: NgbActiveModal,
    private agentService: AgentService,
    private tresorerieService: TresorerieService,
    private uploadService: FolderUploadService,
  ) {
    this.edit = this.tresorerieService.edit;
    this.tresorerie = this.tresorerieService.getTresorerie();
    this.title = (!this.edit) ? "Ajouter un compte" : "Modifier le compte " + this.tresorerie.libelle;
    this.newForm();

    this.agentService.index(null, null, null, true).subscribe(res => {
      if (res) {
        // this.agents = res
        this.agents = res as Agent[];
      }      
    })
  }


  ngOnInit(): void {
    this.editForm();
    this.edit = this.modalRefData?.edit;
    this.tresorerie = this.modalRefData?.tresorerie;
    this.id = this.route.snapshot.paramMap.get('id');
    this.isEditMode = this.id !== 'new';
    // if (this.isEditMode) {
    //   this.title = !this.edit ? "Ajouter un compte" : "Modifier le compte " + (this.tresorerie?.libelle || "");
    //   if (this.form && this.tresorerie) {
    //     this.form.patchValue({
    //       ...this.tresorerie,
    //       numero: this.tresorerie.numero || null,
    //       type: this.tresorerie.type || null,
    //       libelle: this.tresorerie.libelle || null,
    //       gerants: this.tresorerie.gerants?.map(m => m.uuid) || null,
    //       ouverture: this.tresorerie.ouverture || null,
    //       mini: this.tresorerie.mini || null,
    //       maxi: this.tresorerie.maxi || null, 
    //     })
    //   }
    // }
    
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      ouverture: [0, [Validators.required]],
      mini: [0, [Validators.required]],
      maxi: [0, [Validators.required]],
      gerants: [null],
      numero: [null, [Validators.required]],
      type: ['BANQUE', [Validators.required]],
      libelle: [null, [Validators.required]],
    });
  }
  editForm() {
    if (this.edit) {
      const data = { ...this.tresorerieService.getTresorerie() };
      this.form.patchValue(data);
      this.f['type'].setValue(data.type)

      // Correction : il n'y a pas de champ 'agent' dans le formulaire, donc ce bloc n'est pas nécessaire.
      // Si besoin d'initialiser des agents sélectionnés pour le champ 'gerants', faire comme suit :
      if (!this.tresorerie.libelle) {
        const agentData = { ...this.missionService.getMission() };
        if (agentData.agent) {
          // this.f['gerants'].setValue([agentData.agent.uuid]);
          this.agentSelected = agentData.agent;
        }
        data.gerant = agentData.agent;
      }
      this.f['gerants'].setValue(data.gerant)
    }
  }
  // editForm() {
  //   if (this.edit) {
  //     const data = { ...this.tresorerieService.getTresorerie() };
  //     this.stationnement = data;
  //     data.date = DateHelperService.fromJsonDate(data.date);
  //     data.dateD = DateHelperService.fromJsonDate(data.dateD);
  //     data.dateF = DateHelperService.fromJsonDate(data.dateF);
  //     data.dateRen = DateHelperService.fromJsonDate(data.dateRen);
  //     this.compagnieSelected = data.compagnie;
  //     //@ts-ignore
  //     data.compagnie = data.compagnie == null?null: data.compagnie.uuid;      
  //     this.factureSelected = data.facture;
  //     data.facture = data.facture ? data.facture.uuid : null;
  //     this.form.patchValue(data);
  //     this.vehicules.clear()
  //     data.vehicules.forEach((element) => {
  //       this.vehicules.push(
  //         this.formBuild.group({
  //           uuid: [element.uuid],
  //           id: [element.id],
  //           index: [this.vehicules.length + 1],
  //           numero: [element.numero],
  //           vehicule: [element.vehicule.uuid, [Validators.required]],
  //           description: [element.vehicule.immatriculation + " " + element.vehicule.detail],
  //           detail: [element.vehicule.detail],
  //           immatriculation: [element.vehicule.immatriculation]
  //         })
  //       );
  //     });
  //     this.filesContent = this.uploadService.onLoadFiles(this.stationnement.folder)
  //     this.files = this.filesContent.files;
  //     this.inFiles = this.filesContent.inFiles;
  //   }
  // }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const files = this.uploadService.getDataFolderUpload()
      const file = this.uploadService.getDataFileUpload()
      const data = this.uploadService.onSaveFormData(form, files, file);
      this.tresorerieService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            // this.modal.dismiss();
            this.activeModal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({ action: 'TRESORERIE_UPDATED', payload: res.data });
            } else {
              this.emitter.emit({ action: 'TRESORERIE_ADD', payload: res.data });
            }
          }
        },
        error => { });
    } else {
      return;
    }
  }
  
  close() {
    this.form.reset()
    this.activeModal.dismiss('Cancel');
  }
  get f() { return this.form.controls; }
}
