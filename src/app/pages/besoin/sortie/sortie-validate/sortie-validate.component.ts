import Swal from 'sweetalert2';
import { Agent } from '@core/models/rh/agent';
import { Component,OnInit} from '@angular/core';
import { Globals } from '@core/helpers/globals';
import { Ressource } from '@core/models/ressource/ressoure';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import { AgentService } from '@core/services/rh/agent.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { SortieService } from '@core/services/moyens-generaux/sortie.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';

@Component({
  selector: 'app-sortie-validate',
  templateUrl: './sortie-validate.component.html',
  styleUrl: './sortie-validate.component.scss'
})
export class SortieValidateComponent implements OnInit {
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
  sortie: any
  submit: boolean = false;
  validation= GlobalComponent.validation
  ressources: Ressource[] = [];
  agentSelected: any;
  typeRessource: any;
  agent: Agent[] = [];
  sortieUuid:any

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
  
  loading:boolean = false;
  userSession = Globals.user;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private emitter: EmitterService,
    private agentService: AgentService,  
    private sortieService: SortieService,   
    private besoinService: RecueilBesoinService,
    private ressourceService: RessourceService
  ) {
    this.edit = this.besoinService.edit;
    this.title =  'Validation d\'une sortie de stock';
    this.getAgent();    
    this.newForm();
    this.getListBesoin();
    this.getRessources();
  }

  ngOnInit() {
    this.editForm();
    const sortieData = this.sortieService.getSortie();
    this.sortie = this.sortieService.getSortie();
    this.Demandeur(sortieData);
    this.emitter.event.subscribe((data) => {
      if (data.action === 'SORTIE_VALIDATED') {
        this.appendToList(data.payload);
      }
    });
  }
  
  appendToList(data) {
    if (data) {
      this.sortieUuid = data.uuid;
    }
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      date: [null, [Validators.required]],
      agent: [this.userSession.uuid],
      demandeur: [null],
      nomAgent: [null],
      besoin: [null],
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
            quantiteValidee: [element.qte, Validators.required] 
          })
        );
      });
    }
  }
  
  getListBesoin() {
  const sortie = this.sortieService.getSortie();
  
  if (!sortie || !sortie['optionBesoinMs']) {
    console.warn('Aucune option de besoin disponible');
    return;
  }

  sortie['optionBesoinMs'].forEach((option: any) => {
    this.besoins.push(
      this.formBuild.group({
        uuid: [option.uuid],
        id: [option.id],
        index: [this.besoins.length],
        ressourceUuid: [option.designation?.uuid],
        libelle: [option.designation?.libelle],
        unite: [option.designation?.unite],
        qteD: [0],
        etat: [null],
        quantite: [option.qte],
        quantiteValidee: [option.qte, Validators.required]
      })
    );
  });
}
  seeDetails(item: any, index: number) {
    if (this.selectedDetailIndex === index) {
      this.selectedDetailIndex = null;
    } else {
      this.selectedDetailIndex = index;
      this.dtDetails = item; 
    }
  }

  setAgentUuid(uuid: string) {
    if (uuid) {
      this.f['demandeur'].setValue(uuid);
    } else {
      this.f['demandeur'].setValue(null);
      this.agentSelected = null;
    }
  }
  Demandeur(sortieData: any) {
    if (sortieData.agent) {
      const agentData = sortieData.agent;
      this.f['demandeur'].setValue(agentData.uuid);
      this.agentSelected = {
        uuid: agentData.uuid,
        title: agentData.title, 
        detail: agentData.detail, 
        nom: agentData.nom,
        prenom: agentData.prenom,        
        ...agentData
      };
      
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
    const verif = this.besoins.value.filter(item => item.ressourceUuid === this.ressourceSelected.uuid);
    
    if(verif.length == 0) {
      this.besoins.push(
        this.formBuild.group({
          uuid: [null],
          id: [null],
          index: [this.indexP++],
          ressourceUuid: [this.ressourceSelected.uuid, [Validators.required]],
          libelle: [this.ressourceSelected.libelle, [Validators.required]],
          unite: [this.ressourceSelected.unite],
          quantite: [this.ressourceForm.value.quantite, [Validators.required]],
          quantiteValidee: [this.ressourceForm.value.quantite, Validators.required]
        })
      );
      
      // Reset du formulaire
      this.r['quantite'].setValue(null);
      this.uniteSelected = '';
      this.ressourceSelected = null;
    } else {
      Swal.fire('Attention !', 'Cette ressource a déjà été ajoutée à la liste de besoins !','warning');
    }
  }

  onConfirm() {
    this.submit = true;
    if (this.form.valid) {
      const swalWithBootstrapButtons = Swal.mixin({
        customClass: { 
          confirmButton: "btn btn-success ms-2", 
          cancelButton: "btn btn-secondary" 
        },
        buttonsStyling: false
      });

      swalWithBootstrapButtons.fire({
        title: "Validation de sortie",
        text: "Voulez-vous valider cette sortie d'entrepôt ?",
        icon: "question",
        showCancelButton: true,
        confirmButtonText: `<i class="ri-check-double-line"></i> Valider`,
        cancelButtonText: `<i class="ri-close-line"></i> Annuler`,
        reverseButtons: true
      }).then((result) => {
        if (result.isConfirmed) {
          this.onSubmit();
        }
      });
    } else {
      this.markFormGroupTouched(this.form);
    }
  }

  markFormGroupTouched(formGroup: FormGroup | FormArray) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();

      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      }
    });
  }

  onSubmit() {
  this.loading = true;
  const formData = this.form.value;
  const sortie = this.sortieService.getSortie();
  
  const data = {
    sortieUuid: sortie?.uuid,
    entrepot: this.sortieService.entrepots,
    dateSortie: formData.date,
    demandeur: formData.demandeur,
    observation: formData.commentaire || '',
    besoins: formData.besoins.map((besoin: any) => {
      return {
        uuid: besoin.uuid,
        quantiteValidee: besoin.quantiteValidee
      };
    })
  };

  this.sortieService.validate(data).subscribe({
    next: (res: any) => {
      this.loading = false;
      console.log('Réponse validation:', res);
      
      if (res.status === 'success') {
        this.modal.close('success');
        this.emitter.emit({
          action: 'SORTIE_VALIDATED',
          payload: res.data
        });
        
        this.emitter.emit({
          action: 'REFRESH_SORTIES',
          payload: null
        });
        
        Swal.fire({
          title: 'Sortie validée !',
          icon: 'success',
          confirmButtonColor: '#28a745',
          timer: 4000,
          timerProgressBar: true
        });
      }
    },
    error: (error) => {
      this.loading = false;
      console.error('Erreur lors de la validation:', error);
      
      let errorMessage = 'Une erreur est survenue lors de la validation';
      if (error.error?.message) {
        errorMessage = error.error.message;
      }
      
      Swal.fire({
        title: 'Erreur de validation',
        text: errorMessage,
        icon: 'error',
        confirmButtonColor: '#dc3545'
      });
    }
  });
  }

  onClose() {
    this.form.reset();
    this.modal.close('closed');
  }
  get f() { return this.form.controls; }
  get r() { return this.ressourceForm.controls;}
  get besoins() { return this.form.get('besoins') as FormArray; }
  get deleted() {
    return this.form.get('deleted') as FormArray;
  }
}
