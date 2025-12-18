
// import { Location } from '@angular/common';
// import { EmitterService } from '@core/services/extra/emitter.service';
// import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
// import Swal from 'sweetalert2/dist/sweetalert2.js';
// // GANTT
// import { ChangeDetectorRef, Component, ElementRef, HostListener, Input, OnInit, ViewChild } from '@angular/core'
// import { DxFormComponent, DxGanttComponent as DxGantt } from 'devextreme-angular';
// //@ts-ignore
// import fr from "devextreme/localization/messages/fr.json";
// import { locale, loadMessages } from "devextreme/localization";
// import { OptionDevisQuantitatifService } from '@core/services/dmc/option-devis-quantitatif.service';
// import { ActivatedRoute, Router } from '@angular/router';
// import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
// import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';
// import { OptionPlanningProjetService } from '@core/services/dmc/option-planning-projet.service';
// import { LiaisonPlanningProjetService } from '@core/services/dmc/liaison-planning-projet.service';
// import * as moment from 'moment';
// import { Globals } from '@core/helpers/globals';
// import {v4 as uuidv4} from 'uuid';
// // import * as writtenNumber from 'written-number';
// import { RessourceDqService } from '@core/services/dmc/ressource-dq.service';
// import { RessourceDQ } from '@core/models/dmc/ressource-dq';
// import { RessourceService } from '@core/services/ressource/ressource.service';
// import { DevisService } from '@core/services/parc-auto/devis.service';

// import { OptionsLigneRessourceService } from '@core/services/tiers/options-ligne-ressource.service';
// import { DevisTiersService } from '@core/services/tiers/devis.service';
// import { CountdownService } from '@core/services/other/countdown.service';
// import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
// import { environment } from '@env/environment';
// import { Ressource } from '@core/models/ressource/ressoure';
// import * as $ from 'jquery';
// import { DocumentAddComponent } from '@pages/projet/document/document-add/document-add.component';
//
import {Component, Input, OnInit, ViewChild} from '@angular/core';
import {environment} from "@env/environment";
import {DevisQuantitatifService} from "@services/dmc/devis-quantitatif.service";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {NgxPermissionsService} from "ngx-permissions";
import {ActivatedRoute} from "@angular/router";
import {Location} from "@angular/common";
import { DxFormComponent, DxGanttComponent as DxGantt } from 'devextreme-angular';
import {OptionPlanningProjetService} from "@services/dmc/option-planning-projet.service";
import {LiaisonPlanningProjetService} from "@services/dmc/liaison-planning-projet.service";
import {OptionDevisQuantitatifService} from "@services/dmc/option-devis-quantitatif.service";
import DevExpress from "devextreme";
import dxButtonOptions = DevExpress.ui.dxButtonOptions;
import {v4 as uuidv4} from 'uuid';
import Swal from "sweetalert2";
import {RessourceDqService} from "@services/dmc/ressource-dq.service";
import { DIRECTION, ETAT } from '@core/helpers/functions';
import { DemandeCotationService } from '@core/services/tiers/demande-cotation.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { DevisTiersService } from '@core/services/tiers/devis.service';



@Component({
  selector: 'app-demande-gantt',
  templateUrl: './demande-gantt.component.html',
  styleUrls: ['./demande-gantt.component.scss']
})
export class DemandeGanttComponent implements OnInit {

  direction = DIRECTION
  etat = ETAT
  
  @ViewChild(DxGantt, { static: false }) gantt: DxGantt;
  @ViewChild(DxFormComponent, { static: false }) form: DxFormComponent;
  @Input() Uuid: any
  @Input() dqUuid: any
  selectedTiers: any[] = [];
  optionsRes: any[] = [];
 
  currentDate: Date;
  devisSoumis: any[] = [];
  popContent2:any
  ganttInstance: any
  // @Input() type
  type : string
  origin: any;
  dq: any;
  prix: any;
  targetDate: Date;
  demande: any;
  options: any[] = []
  formattedTime: string;

  currentUser: any;
  isLoading: boolean = false;
  isLoadingVisible: boolean = false;
  isPopupVisible: boolean = false;
  isInserted: boolean = false;
  publicUrl = environment.publicUrl

  task: any;
  selectedTaskId: any
  tasks: any[] = [];
  dependencies: any[] = [];
  ressources: any[] = [];


  formatedPrice: any = 0;
  formatedQuantity: any = 0;

  saveButtonOptions: dxButtonOptions = {
    text: "Enregistrer",
    stylingMode: "contained",
    type: "normal",
    width: 300,
    useSubmitBehavior: true
  }

  prioritiesSelectBoxOptions = {
    items: [
      'NORMALE',
      'INTERMEDIAIRE',
      'ELEVEE'
    ],
    searchEnabled: true,
    value: 'NORMALE'
  }


  printButtonOptions: dxButtonOptions = {}
  exportButtonOptions: dxButtonOptions = {}
  isEditMode = false;

  codeEditorOptions = {
    placeholder: 'Ex: 100',
    maxLength: 20,
    valueChangeEvent: 'keyup',
    onValueChanged: (e: any) => {
      if (e.value) {
        // e.component.option('value', e.value.toUpperCase());
      }
    }
  };

  titleEditorOptions = {
    placeholder: 'Libellé de l\'élément',
    maxLength: 200
  };

  uniteEditorOptions = {
    placeholder: 'Ex: Fft, m², kg, pièce',
    maxLength: 20
  };

  priceEditorOptions = {
    format: {
      type: 'fixedPoint'
    },
    placeholder: '0',
    min: 0,
    step: 1,
    showSpinButtons: true,
    onValueChanged: (e: any) => {
      this.calculateTotal();
    }
  };

  quantityEditorOptions = {
    format: {
      type: 'decimal',
      precision: 2
    },
    placeholder: '0',
    min: 0,
    step: 1,
    showSpinButtons: true,
    onValueChanged: (e: any) => {
      this.calculateTotal();
    }
  };

  totalEditorOptions = {
    format: {
      type: 'fixedPoint'
    },
    readOnly: true,
    disabled: true
  };

  pageList: number[] = [];
  itemsPerPage: number = 20; // Nombre d'éléments par page
  currentPage: number = 1; // Page actuelle
  totalItems: number = this.selectedTiers.length;// Nombre total d'éléments

  get paginatedItems(): any[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.selectedTiers.slice(startIndex, endIndex);
  }


  ressourcesSelectBoxOptions = {
    items: this.ressources,
    searchEnabled: true,
    searchModeOption: "contains",
    searchExprOption: ["code", "libelle"],
    searchTimeoutOption: 200,
    minSearchLengthOption: 0,
    showDataBeforeSearchOption: false,
    valueExpr: "uuid",
    displayExpr: "title",
    placeholder: "Sélectionnez le bordereau unitaire...",
    onSelectionChanged: (e) => {
      this.onSelectBoxSelectionChanged(e.selectedItem)
    }
  }

  private initCountdown(dateEcheance) {
    this.targetDate = new Date(dateEcheance);
    this.updateCountdown();

    // Mettre à jour toutes les secondes (1000 ms)
    setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  private updateCountdown() {
    const currentTime = new Date().getTime();
    const timeRemaining = this.targetDate.getTime() - currentTime;

    if (timeRemaining > 0) {
      this.formattedTime = this.formatTime(timeRemaining);
    } else {
      this.formattedTime = 'Terminé!';
    }
  }

  private formatTime(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    const formattedDays = this.padZero(days);
    const formattedHours = this.padZero(hours % 24);
    const formattedMinutes = this.padZero(minutes % 60);
    const formattedSeconds = this.padZero(seconds % 60);

    return ` ${formattedDays} jour(s) ${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
  }

  private padZero(num: number): string {
    return num < 10 ? `0${num}` : `${num}`;
  }

  constructor(
    // private demandeService: DemandeCotationService,
    // public _location: Location,
    // private route: ActivatedRoute,
    // // private emitter: EmitterService,
    // private router: Router,
    // private optionDqService: OptionDevisQuantitatifService,
    // // private route: ActivatedRoute,
    // private dqService: DevisQuantitatifService,
    // private planningProjetService: PlanningProjetService,
    // private optionPlanningProjetService: OptionPlanningProjetService,
    // private liaisonPlanningProjetService: LiaisonPlanningProjetService,
    // private ressourceDqService: RessourceDqService,
    // private ref: ChangeDetectorRef,
    // private ressourceService: RessourceService,
    // private devisService: DevisTiersService,
    // private optionLigneRessourceService: OptionsLigneRessourceService,
    // private countdownService: CountdownService,
    // // private demandeService: DemandeCotationService,
    // private emitter: EmitterService,
    // private modalService: NgbModal,
    private location: Location,
    private route: ActivatedRoute,
    private dqService: DevisQuantitatifService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
    private optionPlanningProjetService: OptionPlanningProjetService,
    private liaisonPlanningProjetService: LiaisonPlanningProjetService,
    private optionDqService: OptionDevisQuantitatifService,
    private devisService: DevisTiersService,
    private ressourceDqService: RessourceDqService,
    private demandeService: DemandeCotationService,
    private emitter: EmitterService,
  ) {
    this.dqUuid = this.route.snapshot.params['id'];
    const groupe = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(groupe);
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit() {
    // this.getDq();
    this.getResources()
    this.defineCustomToolbarButtonAction()
    this.getDemande();
  }

  // getDq() {
  //   this.isLoading = true;
  //   this.dqService.show(this.dqUuid).subscribe((res: any) => {
  //         console.log(res);
  //         if(res) {
  //           this.dq = res;
  //           this.options = this.dq.options;
  //           console.log(this.options)
  //           this.prepareGanttData();
  //           this.isLoading = false;
  //         }
  //       }, (error) => {this.isLoading = false;},
  //       () => {this.isLoading = false;}
  //   )
  // }

  getResources() {
    this.ressourceDqService.index(null, true).subscribe((res: any) => {
      if (res) {
        this.ressources = res
        this.ressourcesSelectBoxOptions.items = this.ressources
      }
    })
  }

  onGanttInitialized(e) {
    this.ganttInstance = this.gantt.instance
    this.hideGanttChart()
  }

  prepareGanttData() {
    this.tasks = this.parseOptionsToTasks();
    console.log(this.tasks);
  }

  parseOptionsToTasks() {
    return this.options.map((option, index) => ({
      id: option.uuid,
      code: option.code,
      priority: option.priorite ? option.priorite : null,
      title: option.libelle,
      parentId: option.parentId ? option.parentId : null,
      price: option.prix ? option.prix : null,
      quantity: option.quantite ? option.quantite : null,
      unite: option.unite ? option.unite : null,
      total: option.total ? option.total : null,
      start: option.dateD ? option.dateD : null,
      end: option.dateF ? option.dateF : null,
      progress: option.tauxP ? option.tauxP : null,
      color: this.onChangeColor(option.priorite ? option.priorite : null),
      tauxP: option.tauxP ? option.tauxP : null
    }));
    
  }
  onChangeColor(priority) {
    let color = ""

    if (priority === "INTERMEDIAIRE") {
      color =  "orange"
    }

    if (priority === "ELEVEE") {
      color = "red"
    }
    return color
  }

  onSelectBoxSelectionChanged(ressource) {
    let code = ressource.code
    let title = ressource.libelle
    let unite = ressource.unite
    this.form.instance.updateData('code', code)
    this.form.instance.updateData('title', title)
    this.form.instance.updateData('unite', unite)
  }

  formatter(value) {
    return value.toLocaleString('fr-FR');
  }

  updateTaskDetails(taskId, data) {
    try {
      if (this.isInserted) {
        let taskIndex = this.tasks.findIndex(task => task.id === taskId);
        this.tasks[taskIndex].code = data.code
        this.tasks[taskIndex].priority = data.priority
        this.tasks[taskIndex].title = data.title
        this.tasks[taskIndex].parentId = data.parentId
        this.tasks[taskIndex].price = data.price
        this.tasks[taskIndex].quantity = data.quantity
        this.tasks[taskIndex].unite = data.unite
        this.tasks[taskIndex].start = data.start
        this.tasks[taskIndex].end = data.end
        this.tasks[taskIndex].progress = data.tauxP
        this.tasks[taskIndex].color = this.onChangeColor(data.priority)
        this.tasks[taskIndex].tauxP = data.tauxP
      } else {
        let taskData = {
          id: taskId,
          code: data.code,
          priority: data.priority,
          title: data.title,
          parentId: data.parentId,
          price: data.price,
          quantity: data.quantity,
          unite: data.unite,
          start: data.start,
          end: data.end,
          progress: data.tauxP,
          color: this.onChangeColor(data.priority),
          tauxP: data.tauxP,

        }
        if (this.gantt && this.gantt.instance) {
          this.gantt.instance.updateTask(taskId, taskData)
        }
      }
    } catch (error) {
      console.error(error);
    }

    this.updateTotal();
  }

  updateTotal() {
    this.tasks.forEach(task => {
      let total = this.sumWithChildren(task)
      if (this.isInserted) {
        let taskIndex = this.tasks.findIndex(t => t.id === task.id);
        this.tasks[taskIndex].total = total
      } else {
        if (this.gantt && this.gantt.instance) {
          this.gantt.instance.updateTask(task.id, {total: total})
        }
      }
    })

    this.isInserted = false
  }

  // validationCotation(item){
  //   const swalWithBootstrapButtons = Swal.mixin({
  //     customClass: {
  //       confirmButton: 'btn btn-success ml-1',
  //       cancelButton: 'btn btn-warning  ml-1'
  //     },
  //     buttonsStyling: false
  //   })

  //   swalWithBootstrapButtons.fire({
  //     title: '',
  //     text: "Voulez-vous valider ou rejeter cette demande de cotation ?",
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: '<i class="fas fa-window-close"></i> Rejeter',
  //     confirmButtonText: '<i class="fas fa-check"></i> Valider',
  //     confirmButtonColor: '#1bc943',
  //   }).then((result: any) => {
  //     if (result.isConfirmed) {
  //     } else if (result.dismiss === Swal.DismissReason.cancel) {
  //       this.rejetCotation(item)
  //     } else if (result.dismiss == 'backdrop') {

  //     } else if (result.value == true) {
  //       const data = {
  //         jour: null,
  //         uuid: item.uuid
  //       };
  //       this.demandeService.validate(data).subscribe((res: any) => {
  //         if (res.status === 'success') {
  //           Swal.fire('', 'Validation éffectuée avec succès !', 'success');
  //         }
  //       });
  //     }
  //   })
  // }

  // rejetCotation(item) {
  //   Swal.fire({
  //     title: 'Motif du rejet',
  //     input: 'textarea',
  //     inputAttributes: {
  //       autocapitalize: 'off',
  //       placeholder: 'Veuillez être préciser le motif de votre refus'
  //     },
  //     showCancelButton: true,
  //     cancelButtonText: 'Annuler',
  //     confirmButtonText: 'Rejeter <i class="fas fa-window-close"></i>',
  //     confirmButtonColor: 'green',
  //     preConfirm: (motif) => {
  //     },
  //     allowOutsideClick: () => !Swal.isLoading()
  //   }).then((result: any) => {
  //     if (result.value) {
  //       const data = {
  //         motif: result.value,
  //         uuid: item.uuid
  //       }
  //       this.demandeService.reject(data).subscribe((res: any) => {
  //         if (res.status === 'success') {
  //           Swal.fire('', 'Refus éffectué avec succès !', 'success');
  //         }
  //       });
  //     }
  //   })
  // }

  sumWithChildren(task) {
    let currentElement = task;
    let sum = 0;
    if (currentElement.isParent) {
      let children = this.getTaskChildren(currentElement.id)
      children.forEach(child => {
        sum += this.sumWithChildren(child)
      });
      if (currentElement.parentId !== null) {
        sum += (currentElement.price ? currentElement.price : 0) * (currentElement.quantity ? currentElement.quantity : 0)
      }
    } else {
      sum = (currentElement.price ? currentElement.price : 0) * (currentElement.quantity ? currentElement.quantity : 0)
    }

    return sum
  }

  getTaskChildren(taskId) {
    return this.tasks.filter(child => child.parentId === taskId)
  }

  showTaskPopup(e) {
    let data = e.data
    e.cancel = true
    this.task = data
    this.formatedPrice = data.price ? this.formatter(data.price) : this.formatter(0)
    this.formatedQuantity = data.quantity ? this.formatter(data.quantity) : this.formatter(0)

    if (this.dq && !this.dq.isValidate) {
      this.isPopupVisible = true
    }
  }

  onTaskDeleted(e) {
    this.optionDqService.delete(e.key).subscribe((res: any) => {
      console.log(res)
    })
  }

  onDependencyDeleted(e) {
    this.liaisonPlanningProjetService.delete(e.key).subscribe((res: any) => {
      console.log(res)
    })
  }

  onCustomCommand(e) {
    const selectedTaskIndex = this.tasks.findIndex(task => task.id === this.selectedTaskId);
    if (selectedTaskIndex === -1) return;

    const selectedTaskData = this.ganttInstance.getTaskData(this.selectedTaskId);

    const configs = {
      addTaskUp: {
        index: selectedTaskIndex,
        parentId: selectedTaskData.parentId || null
      },
      addTaskDown: {
        index: selectedTaskIndex + 1,
        parentId: selectedTaskData.parentId || null
      },
      addSubTaskDown: {
        index: selectedTaskIndex + 1,
        parentId: this.selectedTaskId
      }
    };

    const config = configs[e.name];
    if (!config) return;

    const newTask = {
      id: uuidv4(),
      title: "Votre libellé ici",
      parentId: config.parentId,
      start: new Date(),
      end: new Date()
    };

    this.tasks.splice(config.index, 0, newTask);

    this.ganttInstance.refresh();
    this.isInserted = true;
    this.hideGanttChart();
  }

  onSelectionChanged(e) {
    this.selectedTaskId = e.selectedRowKey
  }

  onTaskInserting(e) {
    console.log(e.values)
  }

  onContentReady(e) {
    console.log('onContentReady')
    setTimeout(() => {
      this.isLoadingVisible = false
    }, 5000)
  }

  onTaskClick(e) {
    console.log(e)
  }

  hideGanttChart(): void {
    setTimeout(() => {
      const elements = {
        splitter: document.querySelector(".dx-splitter-wrapper") as HTMLElement,
        taskListWrapper: document.querySelector(".dx-gantt-treelist-wrapper") as HTMLElement,
        taskList: document.querySelector(".dx-treelist") as HTMLElement,
        chart: document.querySelector(".dx-gantt-view") as HTMLElement
      };

      if (elements.splitter) elements.splitter.style.display = "none";
      if (elements.taskListWrapper) elements.taskListWrapper.style.width = "auto";
      if (elements.taskList) elements.taskList.style.width = "auto";
      if (elements.chart) elements.chart.style.display = "none";
    }, 10);
  }

  onReturnLibelle(value) {
    if (value === "BUREAU_ETUDE") {
      return 'Bureau d\'étude'
    } else if (value === "MISSION_CONTROLE") {
      return 'Mission de contrôle'
    } else if (value === "ENTREPRISE_TRAVAUX") {
      return 'Entreprise de travaux'
    } else if (value ===  "FOURNISSEUR_PRESTATAIRE") {
      return 'Fournisseur / prestataire'
    } else {
      return 'Tiers'
    }
  }

  onPopupShown(e: any) {
    setTimeout(() => {
      const firstInput = e.component.content().querySelector('input');
      if (firstInput) {
        firstInput.focus();
      }
    }, 100);
  }

  onFormContentReady(e: any) {
    this.calculateTotal();
  }

  calculateTotal() {
    const price = parseFloat(this.task.price) || 0;
    const quantity = parseFloat(this.task.quantity) || 0;
    this.task.total = price * quantity;
  }

  formatNumber(e: any) {
    // Logique de formatage existante
    if (e.dataField === 'price') {
      this.formatedPrice = this.formatCurrency(e.value);
    } else if (e.dataField === 'quantity') {
      this.formatedQuantity = this.formatQuantity(e.value);
    }
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(value || 0);
  }

  formatQuantity(value: number): string {
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(value || 0);
  }

  onSubmitForm(e: any) {
    e.preventDefault();

    const form = e.component || e.target.querySelector('dx-form');
    if (form && form.validate && !form.validate().isValid) {
      return;
    }

    this.saveTask();
    this.hideGanttChart()
  }

  onCancelForm() {
    this.isPopupVisible = false;
    this.resetForm();
  }

  onHidingPopup(e: any) {
    if (this.hasUnsavedChanges()) {
      const result = confirm('Voulez-vous vraiment fermer sans enregistrer ?');
      if (!result) {
        e.cancel = true;
        return;
      }
    }
    this.resetForm();
    this.isPopupVisible = false
  }

  private saveTask() {
    this.updateTaskDetails(this.task.id, this.task)
    this.isPopupVisible = false
    // this.isLoadingVisible = true

    this.ganttInstance.refresh()
    this.resetForm();
  }

  private resetForm() {
    this.task = {};
    this.formatedPrice = '';
    this.formatedQuantity = '';
    this.isEditMode = false;
  }

  private hasUnsavedChanges(): boolean {
    return Object.keys(this.task).length > 0;
  }
  getElements() {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment enregistrer les données ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: '<i class="fas fa-window-close"></i> Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Enregistrer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.isLoadingVisible = true
        console.log('Tasks => ', this.tasks)
        console.log('Dependencies => ', this.dependencies)
        const form = {
          dq: this.dqUuid,
          options: this.tasks,
          liaisons: this.dependencies
        }
        this.sendformData(form)
        this.isLoadingVisible = false
      }
    });
  }

  sendformData(form) {
    const formdata: FormData = new FormData()
    formdata.append('data', JSON.stringify(form));
    this.optionDqService.add(formdata).subscribe((res: any) => {
          if (res.status === 'success') {
            this.options = res.data.options
            this.parseOptionsToTasks()
          }
        }
    )
  }

  numberFormat(e) {
    if (e.value) {
      return new Intl.NumberFormat('fr-FR').format(e.value);
    }
    return "";
  }

  defineCustomToolbarButtonAction() {
    this.exportButtonOptions = {
      hint: 'Exporter les données',
      icon: 'exportxlsx',
      stylingMode: 'text',
      onClick: () => this.export(),
    };
  }

  bordereau(item){
    // this.router.navigate(['/outils/gantt/devis/' + item.uuid + '/BORDEREAU/LIST/' + null]);
  }

  export() {
    this.dqService.export(this.currentUser.uuid, this.dq.uuid);
  }

  goBack() {
    this.location.back();
  }

  // emettre(item) {
  //   Swal.fire({
  //     title: '',
  //     text: 'Voulez-vous vraiment transmettre la demande de cotation chez aux tiers?',
  //     showCancelButton: true,
  //     showCloseButton: true,
  //     cancelButtonText: 'Annuler',
  //     confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
  //     confirmButtonColor: '#1bc943',
  //   }).then((willDelete) => {
  //     if (willDelete.dismiss) {
  //     } else {
  //       this.demandeService.transmission(item, null).subscribe(
  //         res => {
  //           if (res.status === 'success') {
  //             Swal.fire({
  //               icon: 'success',
  //               title: 'Succès',
  //               text: 'La demande de cotation a été transmise aux tiers'
  //             });
  //             this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
  //           }
  //           this.emitter.stopLoading();
  //         },
  //         error => {
  //           Swal.fire({
  //             icon: 'error',
  //             title: 'Oops',
  //             text: 'Une erreur est survenue'
  //           });
  //         });
  //     }
  //   });
  // }

  soumettreDevis(item){
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment soumettre le devis à la validation interne?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.devisService.soumettre(item).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'Le devis a été envoyé à la validation'
              });
              this.getDemande();
              this.emitter.emit({ action: 'DEVIS_UPDATED', payload: res.data });
            }
            this.emitter.stopLoading();
          },
          error => {
            Swal.fire({
              icon: 'error',
              title: 'Oops',
              text: 'Une erreur est survenue'
            });
          });
      }
    });
  }

  getDemande() {
    // this.Uuid = this.route.snapshot.params ? this.route.snapshot.params['id'] : null
    //   this.origin = this.route.snapshot.params ? this.route.snapshot.params['origin'] : null
    //     this.demandeService.show(this.Uuid).subscribe((res) => {
    //       if (res) {
    //         this.emitter.stopLoading();
    //         this.prix = res.data;
    //         this.getDevisSoumis(this.prix);
    //         this.currentDate = new Date();
    //         this.prix.isExpired = (new Date(this.prix.dateEcheance) < this.currentDate)?true:false;
    //         this.compareDevis();
    //         this.selectedTiers = res.data.tiers;
    //         this.totalItems = this.selectedTiers.length;
    //         this.formatOptionRes(this.prix.options);
    //         this.initCountdown(this.prix.dateEcheance);
    //       }
    //     })
    this.emitter.loading();
    this.Uuid = this.route.snapshot.params ? this.route.snapshot.params['id'] : null;
    this.origin = this.route.snapshot.params ? this.route.snapshot.params['origin'] : null;
    // this.demandeService.show(this.Uuid).subscribe({
    //   next: (res) => {
    //     if (res) {
    //       this.emitter.stopLoading();
    //       this.prix = res.data;
    //       this.getDevisSoumis(this.prix);
    //       this.currentDate = new Date();
    //       this.prix.isExpired = (new Date(this.prix.dateEcheance) < this.currentDate);
    //       this.compareDevis();
    //       this.selectedTiers = res.data.tiers || [];
    //       this.totalItems = this.selectedTiers.length;
    //       const formatOptions = () => {
    //         if (this.gantt && this.gantt.instance) {
    //           this.formatOptionRes(this.prix.options);
    //         } else {
    //           setTimeout(formatOptions, 200);
    //         }
    //       };
    //       formatOptions();
    //       this.initCountdown(this.prix.dateEcheance);
    //     }
    //   },
    //   error: (err) => {
    //     this.emitter.stopLoading();
    //     // Optionally handle error here
    //   }
    // });
    this.demandeService.show(this.Uuid).subscribe((res) => {
      if (res) {
        this.emitter.stopLoading();
        this.demande = res.data;
      }
    })
  }

  formatOptionRes(data: any[]) {
    this.tasks = []
    data.forEach(task => {
      let option = {
        id: task.uuid,
        code: task.ressource.codeGestion,
        title: task.libelle ? task.libelle : task.ressource.libelle,
        quantity: task.quantite ? task.quantite : 0,
        unite: task.unite ? task.unite : task.ressource.unite,
        ressourceUuid: task.ressource.uuid,
        description: task.ressource.description
      }
      this.optionsRes.push(option)
      this.tasks.push(option)
    });
    
    // Vérifier que le composant gantt est initialisé avant d'appeler repaint
    if (this.gantt && this.gantt.instance) {
      this.gantt.instance.repaint()
      if (this.type !== "PLANNING") {
        this.hideGanttChart()
      }
    } else {
      // Si le gantt n'est pas encore initialisé, on attend un peu et on réessaie
      setTimeout(() => {
        if (this.gantt && this.gantt.instance) {
          this.gantt.instance.repaint()
          if (this.type !== "PLANNING") {
            this.hideGanttChart()
          }
        }
      }, 100);
    }
  }

  getDevisSoumis(demande) {
    this.devisSoumis = [];
    demande.devis.forEach(elt => {
      if((elt.origine === 'ESPACE' && elt.status !== 'BROUILLON') || elt.origine === 'SIG') this.devisSoumis.push(elt)
    });
    console.log('devis soumis', this.devisSoumis)
  }

  compareDevis() {
    const comparerDevis = (a: any, b: any) => a.montantTTC - b.montantTTC;
    this.devisSoumis.sort(comparerDevis);
  }

  comments(item) {
    const inputValue = item.commentaire;
    Swal.fire({
      title: 'Observation concernant l\'offre du tiers',
      input: 'textarea',
      inputValue,
      inputAttributes: {
        autocapitalize: 'off',
        placeholder: 'Veuillez faire vos observations sur l\'offre du tiers',
        value: item.commentaire
      },
      showCancelButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Commenter <i class="fas fa-window-close"></i>',
      confirmButtonColor: 'green',
      preConfirm: (motif) => {
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result: any) => {
      if (result.value) {
        const data = {
          motif: result.value,
          uuid: item.uuid
        }
        this.devisService.addComments(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'Commentaire ajouté avec succès !', 'success');
            this.getDemande();
          }
        });
      }
    })
  }

  approuverDevis(item){
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment selectionner ce devis? Les autres devis liés à la demande de cotation seront non selectionnés.',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Selectionner',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.devisService.approbation(item).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'Le devis a été selectionné avec succès'
              });
              this.emitter.emit({ action: 'DEVIS_UPDATED', payload: res.data });
              this.getDemande();
            }
            this.emitter.stopLoading();
          },
          error => {
            Swal.fire({
              icon: 'error',
              title: 'Oops',
              text: 'Une erreur est survenue'
            });
          });
      }
    });

  }

//
emettre(text = 'Voulez-vous vraiment envoyer la demande de cotation chez le tiers? Les tiers pourront soumettre leurs devis depuis leur interface https://sig-espace.ageroute.net') {
  Swal.fire({
    title: '',
    text: text, // Rajouter le lien ESPACE
    showCancelButton: true,
    showCloseButton: true,
    cancelButtonText: 'Annuler',
    confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
    confirmButtonColor: '#1bc943',
  }).then((willDelete) => {
    if (willDelete.dismiss) {
    } else {
      this.demandeService.transmission(this.demande, null).subscribe(
        res => {
          if (res.status === 'success') {
            Swal.fire({
              icon: 'success',
              title: 'Succès',
              text: 'La demande de cotation a été emise chez le(s) tiers'
            });
            this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
          }
          this.emitter.stopLoading();
        },
        error => {
          Swal.fire({
            icon: 'error',
            title: 'Oops',
            text: 'Une erreur est survenue'
          });
        });
    }
  });
}

soumettre(){
  Swal.fire({
    title: '',
    text: 'Voulez-vous vraiment envoyer la demande de cotation à la validation interne? ',
    showCancelButton: true,
    showCloseButton: true,
    cancelButtonText: 'Annuler',
    confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
    confirmButtonColor: '#1bc943',
  }).then((willDelete) => {
    if (willDelete.dismiss) {
    } else {
      this.demandeService.soumettre(this.demande).subscribe(
        res => {
          if (res.status === 'success') {
            this.emitter.emit({ action: 'QUOTATION_UPDATED', payload: res.data });
          }
          this.emitter.stopLoading();
        },
        error => {
          Swal.fire({
            icon: 'error',
            title: 'Oops',
            text: 'Une erreur est survenue'
          });
        });
    }
  });
}

validationCotation(){
  const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: 'btn btn-success ml-1',
      cancelButton: 'btn btn-warning  ml-1'
    },
    buttonsStyling: false
  })

  swalWithBootstrapButtons.fire({
    title: '',
    text: "Voulez-vous valider ou rejeter cette demande de cotation ?",
    showCancelButton: true,
    showCloseButton: true,
    cancelButtonText: '<i class="fas fa-window-close"></i> Rejeter',
    confirmButtonText: '<i class="fas fa-check"></i> Valider',
    confirmButtonColor: '#1bc943',
  }).then((result: any) => {
    if (result.isConfirmed) {
    } else if (result.dismiss === Swal.DismissReason.cancel) {
      this.rejetCotation()
    } else if (result.dismiss == 'backdrop') {

    } else if (result.value == true) {
      const data = {
        jour: null,
        uuid: this.demande.uuid
      };
      this.demandeService.validate(data).subscribe((res: any) => {
        if (res.status === 'success') {
          Swal.fire('', 'Validation éffectuée avec succès !', 'success');
        }
      });
    }
  })
}

rejetCotation() {
  Swal.fire({
    title: 'Motif du rejet',
    input: 'textarea',
    inputAttributes: {
      autocapitalize: 'off',
      placeholder: 'Veuillez être préciser le motif de votre refus'
    },
    showCancelButton: true,
    cancelButtonText: 'Annuler',
    confirmButtonText: 'Rejeter <i class="fas fa-window-close"></i>',
    confirmButtonColor: 'green',
    preConfirm: (motif) => {
    },
    allowOutsideClick: () => !Swal.isLoading()
  }).then((result: any) => {
    if (result.value) {
      const data = {
        motif: result.value,
        uuid: this.demande.uuid
      }
      this.demandeService.reject(data).subscribe((res: any) => {
        if (res.status === 'success') {
          Swal.fire('', 'Refus éffectué avec succès !', 'success');
        }
      });
    }
  })
}
//
}


