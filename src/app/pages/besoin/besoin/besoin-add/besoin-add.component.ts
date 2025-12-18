
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Globals } from '@core/helpers/globals';
import { Ressource } from '@core/models/ressource/ressoure';
import { Agent } from '@core/models/rh/agent';
import { EmitterService } from '@core/services/extra/emitter.service';
import { AgentService } from '@core/services/rh/agent.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';

@Component({
  selector: 'app-besoin-add',
  templateUrl: './besoin-add.component.html',
  styleUrls: ['./besoin-add.component.scss']
})
export class BesoinAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  ressourceForm: FormGroup;
  ressourceSelected: any
  ressourceList: any[] = []
  typetList: any[] = [];
  uniteSelected: string =''
  edit: boolean = false;
  submit: boolean = false;
  loading: boolean = false;
  graphVisible: boolean = false;  
  required = Globals.required;
  ressources: Ressource[] = [];
  agentSelected: any;
  typeRessource: any;
  agent: Agent;
  indexP: number = 0;
  selectedDetailIndex: number | null = null;
  dtDetails: any; 
  demandeurRow = [
    {label: 'Moi-même', value: 'LUI-MEME'},
    {label: 'Autre agent', value: 'AUTRE'},
  ];
  planifierRow = [
    {label: 'OUI', value: 'OUI'},
    {label: 'NON', value: 'NON'},
  ];
  typeRow = [
    {label: 'Planifié', value: 'PLANIFIE'},
    {label: 'Non planifié', value: 'SPONTANEE'},
  ];
  priorites = [
    {label: 'Faible', value: 'FAIBLE'},
    {label: 'Normal', value: 'NORMAL'},
    {label: 'Urgent', value: 'URGENT'}
  ];
  userSession = Globals.user;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private uploadService: FolderUploadService,     
    private besoinService: RecueilBesoinService,
    private ressourceService: RessourceService
  ) {
    this.getRessources();
    this.edit = this.besoinService.edit;
    this.title = (!this.edit) ? 'Faire une demande de besoin' : 'Modifier la demande de besoin' ;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      type: ['SPONTANEE'],
      libelle: [null, [Validators.required]],
      priorite: ['FAIBLE', [Validators.required]],
      demandeur: ['LUI-MEME'],
      agent: [this.userSession.uuid],
      besoins: this.formBuild.array([]),
      deleted: this.formBuild.array([])      
    });
    this.ressourceForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      unite: [null],
      quantite: [null],
      ressource: [null],
      ressourceSelected: [null],
    });
  }
  editForm() {
    if (this.edit) {
      const data = {...this.besoinService.getBesoin()};
      this.agentSelected = data.agent;
      this.form.patchValue(data);
      console.log('data.options',data)
      this.f['agent'].setValue(data.agent.uuid)
      data.options.forEach((element) => {
        this.besoins.push(
          this.formBuild.group({
            uuid: [element.uuid],
            id: [element.id],
            index: [this.besoins.length + 1],
            unite: [element.designation.unite],
            libelle: [element.designation.libelle, [Validators.required]],
            quantite: [element.qte],
          })
        );
      });
    }
  }
  seeDetails(item: any, index: number) {
    if (this.selectedDetailIndex === index) {
      this.selectedDetailIndex = null;
    } else {
      this.selectedDetailIndex = index;
      this.dtDetails = item; // ou charger les détails appropriés ici
    }
  }


  setAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      this.onLoadAgent(uuid);
    } else {
      this.f['agent'].setValue(null);
    }
  }
  selectRessource($event) {
    console.log('ressourceSelected',$event)
    if($event) {
      this.r['ressource'].setValue($event.uuid);   
      this.ressourceSelected = this.ressources.find(res => {
        return res.id === $event.id;
      });
    console.log('ressourceSelected',this.ressourceSelected)

      this.uniteSelected = $event.unite; 
    }else {
      this.r['ressource'].setValue(null);
      this.uniteSelected = null 
      this.ressourceSelected = null
    }
  }
  onLoadRessource(uuid) {
    this.ressourceService.show(uuid).subscribe((res: any) => {
      if (res) { 
        this.ressourceSelected = res.data;
        console.log('ressourceSelected',this.ressourceSelected) 
      }
    });
  }
  getRessources() {
    this.ressourceService
      .index(null, null, null, null, null, "budget")
      .subscribe(res => {
        if (res) {
          this.ressources = res;
        }
      });
  }
  setPriorite($event) {
    if($event){
      this.f['priorite'].setValue($event);
    }else{
      this.f['priorite'].setValue(null);
    }
  }
  onLoadAgent(uuid) {
    if(!this.agent){
      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
           if (res.contrat) {
             return this.agent = res;
           } else {
            this.agentSelected = null;
            Swal.fire(
              'Attention !',
              'Cet agent n\'a pas de contrat valide !',
              'warning'
            );
           }
          }
      });
    }
  }
  onDemandeur() {
    if(this.form.value.demandeur == 'LUI-MEME') {
      this.f['agent'].setValue(this.userSession.uuid);
    } else {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    }
  }
  addBesoin() {
    const verif = this.besoins.value.filter(item => item.ressource === this.ressourceSelected.uuid)
    console.log('jjd',this.besoins.value)
    console.log('verif',verif)
    if(verif.length == 0) {
      this.besoins.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.indexP++],
          ressource: [this.ressourceSelected.uuid, [Validators.required]],
          libelle: [this.ressourceSelected.libelle, [Validators.required]],
          unite: [this.ressourceSelected.unite],
          quantite: [this.ressourceForm.value.quantite, [Validators.required]]
        })
      );
      for (var i = 0; i < this.ressourceList.length; i++) {
        if (this.ressourceList[i].uuid == this.ressourceSelected.uuid) {
          this.ressourceList.splice(i, 1);
        }
      }

      this.r['quantite'].setValue(null);
      this.uniteSelected = ''
      this.ressourceSelected = null
      this.ressourceList = [...this.ressourceList];

    } else {
      Swal.fire('Attention !', 'Cette ressource à été déjà ajouté à la liste de besoins !','warning');
    }
  }
  onDeleteRessource(item, i) { 
    this.ressourceList = [...this.ressourceList, item];    
    this.besoins.removeAt(i) 
    this.deleted.push(
      this.formBuild.group({
        uuid: [item.uuid],
      })
    );
  }

   onConfirm() {
      this.submit = true;
     

      const swalWithBootstrapButtons = Swal.mixin({
        customClass: { confirmButton: "btn btn-primary ms-2", cancelButton: "btn btn-danger" },
        buttonsStyling: false
      });
      swalWithBootstrapButtons.fire({
        title: "Enregistrement",
        text: "Voulez-vous effectuer cet enregistrement ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-save-3-line align-bottom"></i> Oui`,
        cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          this.onSubmit();
        } else if (result.dismiss === Swal.DismissReason.cancel) { }
      });
    }
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form,  null, null);
      this.besoinService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'BESOIN_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'BESOIN_ADD', payload: res.data});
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
  onClose(event?: any) {
    this.modal.dismiss('Close');
  }

  get f() { return this.form.controls; }
  get r() { return this.ressourceForm.controls;}
  get besoins() { return this.form.get('besoins') as FormArray; }
  get deleted() {
    return this.form.get('deleted') as FormArray;
  }
}

