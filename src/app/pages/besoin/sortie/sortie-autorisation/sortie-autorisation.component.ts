import { Agent } from '@core/models/rh/agent';
import { Conge } from '@core/models/rh/conge';
import { Contrat } from '@core/models/rh/contrat';
// import { Globals } from '@shared/utils/globals';
import { Component, OnInit } from '@angular/core';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { AgentService } from '@core/services/rh/agent.service';
import { Ressource } from '@core/models/ressource/ressoure';
import { EmitterService } from '@core/services/extra/emitter.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { FolderUploadService } from '@appRoot/service/folder-upload.service';
// import { RecueilBesoinService } from '@appRoot/service/moyens-generaux/recueil-besoin.service';
import { RessourceService } from '@core/services/ressource/ressource.service';
// import { SortieService } from '@appRoot/service/moyens-generaux/sortie.service';
// import { StockService } from '@appRoot/service/moyens-generaux/stock.service';
import { Stock } from '@core/models/ressource/stock';
import { StockService } from '@core/services/ressource/stock.service';
import { FolderUploadService } from '@core/services/other/folder-upload.service';
import { SortieService } from '@core/services/moyens-generaux/sortie.service';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';

@Component({
  selector: 'app-sortie-autorisation',
  templateUrl: './sortie-autorisation.component.html',
  styleUrls: ['./sortie-autorisation.component.scss']
})
export class SortieAutorisationComponent implements OnInit {
  title: string = '';
  form: FormGroup;
  ressourceForm: FormGroup;
  ressourceSelected: any
  entrepotSelected: any
  ressourceList: any[] = []
  stockList: any[] = []
  typetList: any[] = [];
  entrepotRow: any[] = [];
  selectedEntrepots: any[] = []; // Nouveaux entrepôts sélectionnés
  entrepot: any
  uniteSelected: string =''
  edit: boolean = false;
  loading: boolean = false;
  totalStock: number = 0;
  submit: boolean = false;
  visible: boolean = false;
  // required = Globals.required;
  ressources: Ressource[] = [];
  agentSelected: any;
  typeRessource: any;
  agent: Agent;
  indexP: number = 0;
  demandeurRow = [
    {label: 'Moi-même', value: 'LUI-MEME'},
    {label: 'Autre agent', value: 'AUTRE'},
  ];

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
  // userSession = Globals.user;
  constructor(
    public modal: NgbActiveModal,
    private formBuild: FormBuilder,
    private modalService: NgbModal,    
    private emitter: EmitterService,
    private agentService: AgentService,
    private stockService: StockService,
    private uploadService: FolderUploadService,    
    private sortieService: SortieService,   
    private besoinService: RecueilBesoinService,
    private ressourceService: RessourceService
  ) {
     this.edit = this.besoinService.edit;
     console.log("edit", this.edit);
     
    this.newForm();
    this.title = (!this.edit) ? 'Autorisation de sortie d\'une ressource du stock' : 'Modifier l\'autorisation de sortie' ;
    if((!this.edit)) {
      this.getListBesoin();
    }else {
      this.getEntrepots();    
    }
  }

  ngOnInit() {
    this.editForm();
  }

  newForm() {
    this.form = this.formBuild.group({
      uuid: [null],
      id: [null],
      libelle: [null],
      entrepots: [this.getInitialEntrepots()], // ✅ Initialiser avec les entrepôts sélectionnés      
      priorite: [null],
      commentaire: [null, [Validators.required]],
      agent: [null],
      nomAgent: [null],
      besoin: [null],
      besoins: this.formBuild.array([]),
      deleted: this.formBuild.array([])      
    });
    
    // ✅ S'assurer que les entrepôts sélectionnés sont synchronisés avec le FormControl
    this.synchronizeEntrepotsWithForm();
  }

  /**
   * Méthode pour obtenir les UUIDs des entrepôts initiaux
   */
  private getInitialEntrepots(): string[] {
    if (this.selectedEntrepots && this.selectedEntrepots.length > 0) {
      return this.selectedEntrepots.map(e => e.uuid);
    }
    return []; // Retourne un tableau vide si aucun entrepôt sélectionné
  }

  /**
   * Méthode pour synchroniser les entrepôts sélectionnés avec le FormControl
   */
  private synchronizeEntrepotsWithForm() {
    const selectedUuids = this.selectedEntrepots.map(e => e.uuid);
    this.form.get('entrepots')?.setValue(selectedUuids);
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
            qteD: [0],             // ✅ à ajouter
            stock: [0],  
          })
        );
      });
    }
  }

   onSelect(row: any) {
    if (row.selected) {
      this.ressourceList = this.ressourceList.filter(item => item !== row);
    } else {
      this.ressourceList = [...this.ressourceList, row];
    }
    this.visible = this.ressourceList.length == 0 ? false : true;
  }
  
  getListBesoin() {
      const data = this.sortieService.getListSelect();
      const row = this.sortieService.getBesoin(); 
    console.log("ssssss bbbbbbbbbb",data);
    
      console.log('data',data)
      console.log('row',row)
      this.f['libelle'].setValue(row.libelle);
      this.f['agent'].setValue(row.agent.uuid);
      this.f['besoin'].setValue(row.besoinUuid)
      this.f['priorite'].setValue(row.priorite)
      this.stockList = []
      this.agentSelected = row.agent || null;
      
      // Préparation des entrepôts avec propriété selected
      const entrepotsMap = new Map();
      
      data.forEach(row => {
        row.listStock.forEach(element => {
          if (!entrepotsMap.has(element.uuid)) {
            entrepotsMap.set(element.uuid, {
              ...element,
              selected: false // Ajout de la propriété selected
            });
          }
        });
        
        console.log('daticica',row?.listStock)
        row.listStock.forEach(how => {      
           const item = {'ressource':row.ressourceUuid,'entrepot':how.uuid, 'stock':how.qte }
          this.stockList.push(item)
        })
        
        this.besoins.push(
          this.formBuild.group({
            uuid: [null],
            optionUuid: [row.optionUuid],
            besoinUuid: [row.besoinUuid],
            ressourceUuid: [row.ressourceUuid],
            stock: [0],
            id: [row.id],         
            unite: [row.unite],   
            qteD: [0],
            libelle: [row.libelle],
            quantite: [row.qte]
          })
        );
      });
      
      // Conversion de la Map en array
      this.entrepotRow = Array.from(entrepotsMap.values());
  }

  setAgentUuid(uuid) {
    if (uuid) {
      this.f['agent'].setValue(uuid);
      // this.onLoadAgent(uuid);
    } else {
      this.f['agent'].setValue(null);
    }
  }

  /**
   * Vérifier si la sélection d'entrepôts supplémentaires doit être bloquée
   */
  isEntrepotSelectionBlocked(): boolean {
    return this.besoins.controls.some((element: any) => {
      const stock = element.get('stock')?.value || 0;
      const quantite = element.get('quantite')?.value || 0;
      return stock >= quantite && stock > 0;
    });
  }

  /**
   * Vérifier si un entrepôt spécifique peut être sélectionné/désélectionné
   */
  canToggleEntrepot(entrepot: any): boolean {
    // Si l'entrepôt est déjà sélectionné, on peut toujours le désélectionner
    if (entrepot.selected) {
      return true;
    }
    
    // Si aucun entrepôt n'est sélectionné, on peut sélectionner
    if (this.selectedEntrepots.length === 0) {
      return true;
    }
    
    // Vérifier si les besoins sont déjà satisfaits
    return !this.isEntrepotSelectionBlocked();
  }

  /**
   * Méthode pour gérer la sélection d'un entrepôt avec contrôle
   */
  onEntrepotSelectionChange(entrepot: any) {
    // Stocker l'état avant modification pour debug
    const wasSelected = entrepot.selected;
    const previousSelectedCount = this.selectedEntrepots.length;
    
    // Vérifier si l'action est autorisée (seulement pour la sélection)
    if (wasSelected && !this.canToggleEntrepot(entrepot)) {
      // Empêcher la sélection et réinitialiser le checkbox
      entrepot.selected = false;
      
      // Afficher un message d'information
      Swal.fire({
        title: 'Information',
        text: 'Les stocks sélectionnés couvrent déjà les besoins. Vous ne pouvez pas sélectionner d\'autres entrepôts.',
        icon: 'info',
        confirmButtonText: 'OK',
        confirmButtonColor: '#1bc943'
      });
      
      return;
    }

    if (entrepot.selected) {
      // Ajouter l'entrepôt à la liste des sélectionnés
      if (!this.selectedEntrepots.find(e => e.uuid === entrepot.uuid)) {
        this.selectedEntrepots.push(entrepot);
        console.log(`Entrepôt "${entrepot.libelle}" ajouté à la sélection`);
      }
    } else {
      // Retirer l'entrepôt de la liste des sélectionnés
      const initialLength = this.selectedEntrepots.length;
      this.selectedEntrepots = this.selectedEntrepots.filter(e => e.uuid !== entrepot.uuid);
      
      if (this.selectedEntrepots.length < initialLength) {
        console.log(`Entrepôt "${entrepot.libelle}" retiré de la sélection`);
        
        // Log des stocks qui vont être soustraits
        this.logRemovedStock(entrepot);
      }
    }
    
    // Mettre à jour les stocks disponibles
    this.updateStockQuantities();
    
    // Mettre à jour le FormControl avec les UUIDs des entrepôts sélectionnés
    const selectedUuids = this.selectedEntrepots.map(e => e.uuid);
    this.form.get('entrepots').setValue(selectedUuids);
    
    console.log(`Sélection mise à jour: ${previousSelectedCount} -> ${this.selectedEntrepots.length} entrepôts`);
  }

  /**
   * Méthode pour logger les stocks qui seront soustraits lors de la désélection
   */
  private logRemovedStock(removedEntrepot: any) {
    console.log(`=== Soustraction des stocks de l'entrepôt "${removedEntrepot.libelle}" ===`);
    
    this.besoins.controls.forEach((element: any, i) => {
      const removedStock = this.stockList
        .filter(stock => stock.ressource === element.value.ressourceUuid && 
                        stock.entrepot === removedEntrepot.uuid)
        .reduce((sum, stock) => sum + (stock.stock || 0), 0);
      
      if (removedStock > 0) {
        console.log(`- ${element.value.libelle}: ${removedStock} unités retirées`);
      }
    });
  }

  /**
   * Méthode pour sélectionner/désélectionner tous les entrepôts avec contrôle
   */
  toggleAllEntrepots(event: any) {
    const isChecked = event.target.checked;
    const previousSelectedCount = this.selectedEntrepots.length;
    
    if (isChecked) {
      // Vérifier si on peut sélectionner tous les entrepôts
      if (this.selectedEntrepots.length > 0 && this.isEntrepotSelectionBlocked()) {
        // Empêcher la sélection et réinitialiser le checkbox
        event.target.checked = false;
        
        Swal.fire({
          title: 'Information',
          text: 'Les stocks sélectionnés couvrent déjà les besoins. Vous ne pouvez pas sélectionner d\'autres entrepôts.',
          icon: 'info',
          confirmButtonText: 'OK',
          confirmButtonColor: '#1bc943'
        });
        
        return;
      }
      
      console.log('=== Sélection de tous les entrepôts ===');
      this.entrepotRow.forEach(entrepot => {
        if (!entrepot.selected) {
          console.log(`+ Entrepôt "${entrepot.libelle}" ajouté`);
        }
        entrepot.selected = true;
      });
      this.selectedEntrepots = [...this.entrepotRow];
    } else {
      console.log('=== Désélection de tous les entrepôts ===');
      console.log(`Tous les stocks des ${this.selectedEntrepots.length} entrepôts vont être soustraits`);
      
      // Logger les stocks qui vont être soustraits
      this.selectedEntrepots.forEach(entrepot => {
        this.logRemovedStock(entrepot);
      });
      
      this.entrepotRow.forEach(entrepot => {
        entrepot.selected = false;
      });
      this.selectedEntrepots = [];
      
      console.log('Toutes les quantités à sortir vont être remises à 0');
    }
    
    this.updateStockQuantities();
    
    const selectedUuids = this.selectedEntrepots.map(e => e.uuid);
    this.form.get('entrepots').setValue(selectedUuids);
    
    console.log(`Sélection globale mise à jour: ${previousSelectedCount} -> ${this.selectedEntrepots.length} entrepôts`);
  }

  /**
   * Vérifier si tous les entrepôts sont sélectionnés
   */
  areAllEntrepotsSelected(): boolean {
    return this.entrepotRow.length > 0 && this.entrepotRow.every(entrepot => entrepot.selected);
  }

  /**
   * Méthode pour vérifier si le checkbox "Sélectionner tout" doit être désactivé
   */
  isSelectAllDisabled(): boolean {
    return this.selectedEntrepots.length > 0 && this.isEntrepotSelectionBlocked();
  }

  /**
   * Méthode pour vérifier si un checkbox d'entrepôt doit être désactivé
   */
  isEntrepotCheckboxDisabled(entrepot: any): boolean {
    // Si l'entrepôt est déjà sélectionné, on peut toujours le désélectionner
    if (entrepot.selected) {
      return false;
    }
    
    // Si aucun entrepôt n'est sélectionné, on peut sélectionner
    if (this.selectedEntrepots.length === 0) {
      return false;
    }
    
    // Sinon, vérifier si les besoins sont satisfaits
    return this.isEntrepotSelectionBlocked();
  }

  /**
   * Méthode pour calculer et mettre à jour les quantités en stock
   */
  updateStockQuantities() {
    const selectedEntrepotUuids = this.selectedEntrepots.map(e => e.uuid);
    
    this.besoins.controls.forEach((element: any, i) => {
      // Stocker l'ancien stock pour comparaison
      const previousStock = element.get('stock')?.value || 0;
      
      // Calculer la nouvelle somme des stocks pour cette ressource dans les entrepôts sélectionnés
      const newTotalStock = this.stockList
        .filter(stock => stock.ressource === element.value.ressourceUuid && 
                        selectedEntrepotUuids.includes(stock.entrepot))
        .reduce((sum, stock) => sum + (stock.stock || 0), 0);
      
      // Mettre à jour la valeur du stock dans le FormControl
      this.besoins.controls[i].get('stock')?.setValue(newTotalStock);
      
      // Gérer la quantité à sortir selon les changements de stock
      const currentQteD = this.besoins.controls[i].get('qteD')?.value || 0;
      
      if (newTotalStock < previousStock) {
        // Stock diminué (entrepôt désélectionné)
        console.log(`Stock diminué pour ${element.value.libelle}: ${previousStock} -> ${newTotalStock}`);
        
        // Si la quantité à sortir dépasse le nouveau stock disponible, l'ajuster
        if (currentQteD > newTotalStock) {
          this.besoins.controls[i].get('qteD')?.setValue(Math.max(0, newTotalStock));
          console.log(`Quantité à sortir ajustée: ${currentQteD} -> ${Math.max(0, newTotalStock)}`);
        }
      } else if (newTotalStock > previousStock) {
        // Stock augmenté (entrepôt sélectionné)
        console.log(`Stock augmenté pour ${element.value.libelle}: ${previousStock} -> ${newTotalStock}`);
        // Pas de changement automatique de la quantité à sortir, l'utilisateur peut l'ajuster manuellement
      } else if (newTotalStock === 0) {
        // Aucun stock disponible
        this.besoins.controls[i].get('qteD')?.setValue(0);
        console.log(`Aucun stock disponible pour ${element.value.libelle}, quantité à sortir remise à 0`);
      }
    });
    
    console.log('Stocks mis à jour. Entrepôts sélectionnés:', selectedEntrepotUuids);
  }

  selectRessource($event) {
    // if($event) {
    //   this.r.ressource.setValue($event.uuid);   
    //   this.ressourceSelected = this.ressources.find(res => {
    //     return res.id === $event.id;
    //   });
    //   this.uniteSelected = $event.unite; 
    // }else {
    //   this.r.ressource.setValue(null);
    //   this.uniteSelected = null 
    //   this.ressourceSelected = null
    // }
  }

  // Ancienne méthode conservée mais adaptée (optionnelle)
  onChangeEntrepot($event) {        
    // Cette méthode peut être supprimée ou adaptée selon vos besoins
    console.log('Méthode dépréciée - utiliser onEntrepotSelectionChange à la place');
  }

  onChangeMontant(event: Event, i: number) {
    const inputElement = event.target as HTMLInputElement;
    const valeurSaisie = parseInt(inputElement.value, 10);
    const formGroup = this.besoins.controls[i];

    const stockValue = formGroup.get('stock').value;

    if (valeurSaisie > stockValue) {
      inputElement.value = '0'; // Remet la valeur du champ à 0
      // Optionnel : met à jour le FormControl associé si nécessaire
      const formGroup = inputElement.closest('tr').getAttribute('formGroupName');      

      if (formGroup) {
        const index = parseInt(formGroup, 10);
        const formControl = this.besoins.controls[index].get('qteD');
        formControl.setValue(0);
      }
    }
  }

  loadEntrepot(uuid) {
    // this.stockService.getSingle(uuid).subscribe(res => {
    //   if (res) {
    //     this.entrepotSelected = res;
    //   }
    // });
  }

  onLoadRessource(uuid) {
    // this.ressourceService.getSingle(uuid).subscribe((res: any) => {
    //   if (res) { 
    //     this.ressourceSelected = res.data;
    //   }
    // });
  }
  getRessources() {
    // this.ressourceService
    //   .getList(null, null, null, null, null, "budget")
    //   .subscribe(res => {
    //     if (res) {
    //       this.ressources = res;
    //     }
    //   });
  }
  getEntrepots(){
    // this.stockService
    //   .getList()
    //   .subscribe(res => {
    //     if (res) {
    //       this.entrepotRow = res;
    //     }
    //   });
  }
  setPriorite($event) {
    // if($event){
    //   this.f.priorite.setValue($event);
    // }else{
    //   this.f.priorite.setValue(null);
    // }
  }
  setEtat($event) {
    if($event){
        this.form.get('etat').setValue($event);    
    }else{
      this.form.get('etat').setValue(null);    
    }
  }

onConfirm() {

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
    // this.submit = true;
    if (this.form.valid) {
      const form = this.form.value;
      const data = this.uploadService.onSaveFormData(form,  null, null);
      console.log('data', form);
      this.sortieService.add(data).subscribe(
        res => {
          if (res.status === 'success') {
            this.modal.close('new');
            this.modalService.dismissAll();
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
     this.form.reset()
    this.modal.dismiss('Close');
  }

  get f() { return this.form.controls; }
  get r() { return this.ressourceForm.controls;}
  get besoins() { return this.form.get('besoins') as FormArray; }
  get deleted() {
    return this.form.get('deleted') as FormArray;
  }
}