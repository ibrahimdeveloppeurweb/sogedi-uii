import { GlobalComponent } from './../../../../global-component';
import { Agent } from '@core/models/rh/agent';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { AgentService } from '@core/services/rh/agent.service';
import { Ressource } from '@core/models/ressource/ressoure';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { StockService } from '@core/services/ressource/stock.service';
import { SortieService } from '@core/services/moyens-generaux/sortie.service';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';
import { Globals } from '@core/helpers/globals';
import { FolderUploadService } from '@core/services/other/folder-upload.service';

@Component({
  selector: 'app-sortie-add',
  templateUrl: './sortie-add.component.html',
  styleUrls: ['./sortie-add.component.scss']
})
export class SortieAddComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  ressourceForm: FormGroup;
  ressourceSelected: any
  entrepotSelected: any
  ressourceList: any[] = []
  typetList: any[] = [];
  entrepotRow: any[] = [];
  entrepot: any
  uniteSelected: string =''
  edit: boolean = false;
  totalStock: number = 0;
  submit: boolean = false;
  validation= GlobalComponent.validation
  ressources: Ressource[] = [];
  agentSelected: any;
  typeRessource: any;
  agent: Agent[] = [];

  indexP: number = 0;
  selectedDetailIndex: number | null = null;
  dtDetails: any; 

  priorites = [
    {label: 'Faible', value: 'FAIBLE'},
    {label: 'Normal', value: 'NORMAL'},
    {label: 'Urgent', value: 'URGENT'}
  ];

  etats = [
    {label: 'Bon', value: 'BON'},
    {label: 'Normal', value: 'NORMAL'},
    {label: 'Urgent', value: 'URGENT'}
  ];
  demandeurRow = [
    { label: 'Lui-même', value: 'LUI-MEME' },
    { label: 'Autre', value: 'AUTRE' }
  ];
loading:boolean = false;
  userSession = Globals.user;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,
    private stockService: StockService,
    private uploadService: FolderUploadService,    
    private sortieService: SortieService,   
    private besoinService: RecueilBesoinService,
    private ressourceService: RessourceService
  ) {
    this.edit = this.besoinService.edit;
    this.title = (!this.edit) ? 'Autorisation de sortie d\'une ressource du stock' : 'Modifier la demande de sortie' ;
    this.getAgent();    
    this.newForm();
    this.getListBesoin();
    this.getRessources();
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null],
      priorite: [null],
      agent: [this.userSession.uuid],
      demandeur: [null],
      entrepots: this.formBuild.array([this.sortieService.entrepots]),
      besoins: this.formBuild.array([]),
      deleted: this.formBuild.array([])      
    });
    this.ressourceForm = this.formBuild.group({
      id: [null],
      uuid: [null],
      unite: [null],
      quantite: [null],
      ressourceUuid: [null],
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
      this.f['nomAgent'].setValue(data.agent.title)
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
  
  getListBesoin() {
  const data = this.sortieService.getBesoin();
  if (!data) {
    console.warn('Aucun besoin disponible');
    return;
  }

  this.f['libelle'].setValue(data.libelle);
  this.f['agent'].setValue(data.agent?.uuid);
  this.f['nomAgent'].setValue(data.agent?.title);
  this.f['priorite'].setValue(data.priorite);

  data.designation.listStock.forEach(element => {
    this.entrepotRow.push(element);
  });

  this.besoins.push(
    this.formBuild.group({
      uuid: [data.uuid],
      optionUuid: [data.optionUuid],
      id: [data.id],
      unite: [data.designation.unite],
      qteD: [0],
      etat: [null],
      libelle: [data.designation.libelle],
      quantite: [data.qte]
    })
  );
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
  onDeleteRessource(item, i) { 
    this.ressourceList = [...this.ressourceList, item];    
    this.besoins.removeAt(i) 
    this.deleted.push(
      this.formBuild.group({
        uuid: [item.uuid],
      })
    );
  }
  
  selectRessource($event) {
    if($event) {
      this.r['ressourceUuid'].setValue($event.uuid);   
      this.ressourceSelected = this.ressources.find(res => {
        return res.id === $event.id;
      });
      this.uniteSelected = $event.unite; 
    }else {
      this.r['ressourceUuid'].setValue(null);
      this.uniteSelected = null 
      this.ressourceSelected = null
    }
  }

  
  getRessources() {
     this.ressourceService.index(null, null, null, null, null, "budget").subscribe(res => {
         if (res) {
           this.ressources = res;
         }
       });
  }
   getAgent(){
     this.agentService.index().subscribe(res => {
         if (res) {
          this.agent = res;
         }
         console.log(res)
       });
   }
  setPriorite($event) {
    if($event){
      this.f['priorite'].setValue($event);
    }else{
      this.f['priorite'].setValue(null);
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
  setEtat($event) {
    if($event){
        this.form.get('etat').setValue($event);    
    }else{
      this.form.get('etat').setValue(null);    
    }
  }
  onConfirme() {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment effectué une sortie de stock ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Confirmer <i class="fas fa-check"></i>',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (!willDelete.dismiss) {
        this.onSubmit();
      }
    });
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
          ressourceUuid: [this.ressourceSelected.uuid, [Validators.required]],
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
      console.log('data', data);
      this.sortieService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            if (this.form.value.uuid) {
              this.emitter.emit({action: 'SORTI_UPDATED', payload: res.data});
            } else {
              this.form.reset()
              this.emitter.emit({action: 'SORTI_ADD', payload: res.data});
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
  get besoins() { return this.form.get('besoins') as FormArray; }
  get deleted() {
    return this.form.get('deleted') as FormArray;
  }
}
