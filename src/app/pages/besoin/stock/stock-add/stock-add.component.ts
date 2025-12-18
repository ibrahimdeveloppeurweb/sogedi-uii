import { Agent } from '@core/models/rh/agent';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { AgentService } from '@core/services/rh/agent.service';
import { Ressource } from '@core/models/ressource/ressoure';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { GlobalComponent } from 'src/app/global-component';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { StockService } from '@core/services/moyens-generaux/stock.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { Globals } from '@core/helpers/globals';
import * as $ from 'jquery';

@Component({
  selector: 'app-stock-add',
  templateUrl: './stock-add.component.html',
  styleUrls: ['./stock-add.component.scss']
})
export class StockAddComponent implements OnInit {

 
  title: string = '';
  form: FormGroup;
  ressourceForm: FormGroup;
  ressourceSelected: any
  curentUser = Globals.user;

  ressourceList: any[] = []
  uniteSelected: string =''
  edit: boolean = false;
  submit: boolean = false;
  ressources: Ressource[] = [];
  agentSelected: any;
  typeRessource: any;
  agent: Agent;
  indexP: number = 0;
  loading: boolean = false;
  disabled: boolean = false;
  validation = GlobalComponent.validation;
  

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
  @ViewChild("search", { static: false }) searchElementRefA: ElementRef;

  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
     private uploadService: FolderUploadService,    
     private stockService: StockService,
     private ressourceService: RessourceService
  ) {
    this.getRessources();
    this.edit = this.stockService.edit;
    this.title = (!this.edit) ? 'Ajouter un entrepôt' : "Modifier l'entrepôt" ;
    this.newForm();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null, [Validators.required]],
      depart: [null, [Validators.required]],
      agent: [this.curentUser.uuid, [Validators.required]],
      stocks: this.formBuild.array([])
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
       const data = {...this.stockService.getStock()};
       this.agentSelected = data.agent;
       this.form.patchValue(data);
       console.log('data.options',data)
       this.f['agent'].setValue(data.agent.uuid)
      //  data.forEach((element) => {
      //    this.stocks.push(
      //      this.formBuild.group({
      //        uuid: [element.uuid],
      //        id: [element.id],
      //        index: [this.stocks.length + 1],
      //        unite: [element.designation.unite],
      //        libelle: [element.designation.libelle, [Validators.required]],
      //        quantite: [element.qte],
      //      })
      //    );
      //  });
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
    console.log('event',$event)
    if($event) {
      this.r['ressource'].setValue($event.uuid);   
      this.ressourceSelected = this.ressources.find(res => {
        return res.id === $event.id;
      });
      this.uniteSelected = $event.unite; 
    }else {
      this.r['ressource'].setValue(null);
      this.uniteSelected = null 
      this.ressourceSelected = null
    }
  }
  onLoadRessource(uuid) {
    this.ressourceService.index(uuid).subscribe((res: any) => {
      if (res) { 
        this.ressourceSelected = res.data;
        console.log('ressourceSelected',this.ressourceSelected) 
      }
    });
  }
  getRessources() {
    this.ressourceService.index(null, null, null, null, null, "budget").subscribe(res => {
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
          console.log('agent',this.agent)

    if(!this.agent){
          console.log('uuid',uuid)

      this.agentService.show(uuid).subscribe((res: any) => {
        if (res) {
          console.log('res',res)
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
      this.f['agent'].setValue(this.curentUser.uuid);
    } else {
      this.agentSelected = null;
      this.f['agent'].setValue(null);
    }
  }
  addBesoin() {
    const verif = this.stocks.value.filter(item => item.ressource === this.ressourceForm.value.ressource)
    if(verif.length == 0) {
      this.stocks.push(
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
      this.ressourceForm.reset();
    } else {
      Swal.fire('Attention !', 'Cette ressource à été déjà ajouté à la liste de stocks !','warning');
    }
  }

  onKeyPress() {
    $('.pac-container').css("z-index", "999999")
  }

  onDeleteRessource(i) { this.stocks.removeAt(i) }
  
  onSubmit() {
    this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form,  null, null);
      this.stockService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'STOCK_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'STOCK_ADD', payload: res.data});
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
  onClose() {
    this.form.reset()
    this.modal.close('ferme');
  }
  get f() { return this.form.controls; }
  get r() { return this.ressourceForm.controls;}
  get stocks() { return this.form.get('stocks') as FormArray; }

}
