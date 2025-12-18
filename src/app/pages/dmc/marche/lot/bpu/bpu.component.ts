import {Component, OnInit, ViewChild} from '@angular/core';
import {environment} from "@env/environment";
import {DevisQuantitatifService} from "@services/dmc/devis-quantitatif.service";
import {TokenStorageService} from "@services/extra/token-storage.service";
import {NgxPermissionsService} from "ngx-permissions";
import {ActivatedRoute} from "@angular/router";
import {Location} from "@angular/common";
import DevExpress from "devextreme";
import dxButtonOptions = DevExpress.ui.dxButtonOptions;
import { DxFormComponent, DxGanttComponent as DxGantt } from 'devextreme-angular';
import {v4 as uuidv4} from 'uuid';
import {OptionPlanningProjetService} from "@services/dmc/option-planning-projet.service";
import {LiaisonPlanningProjetService} from "@services/dmc/liaison-planning-projet.service";
import {OptionDevisQuantitatifService} from "@services/dmc/option-devis-quantitatif.service";
import Swal from "sweetalert2";
import {RessourceDqService} from "@services/dmc/ressource-dq.service";

@Component({
  selector: 'app-bpu',
  templateUrl: './bpu.component.html',
  styleUrls: ['./bpu.component.scss']
})
export class BpuComponent implements OnInit {

  @ViewChild(DxGantt, { static: false }) gantt: DxGantt;
  @ViewChild(DxFormComponent, { static: false }) form: DxFormComponent;

  ganttInstance: any

  dqUuid: any;
  dq: any;
  options: any[] = []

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

  constructor(
      private location: Location,
      private route: ActivatedRoute,
      private dqService: DevisQuantitatifService,
      private tokenService: TokenStorageService,
      private permissionsService: NgxPermissionsService,
      private optionPlanningProjetService: OptionPlanningProjetService,
      private liaisonPlanningProjetService: LiaisonPlanningProjetService,
      private optionDqService: OptionDevisQuantitatifService,
      private ressourceDqService: RessourceDqService,
  ) {
    this.dqUuid = this.route.snapshot.params['id'];
    const groupe = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(groupe);
    this.currentUser = this.tokenService.getDataToken();
  }

  ngOnInit() {
    this.getDq();
    this.getResources()
    this.defineCustomToolbarButtonAction()
  }

  getDq() {
    this.isLoading = true;
    this.dqService.show(this.dqUuid).subscribe((res: any) => {
          console.log(res);
          if(res) {
            this.dq = res;
            this.options = this.dq.options;
            console.log(this.options)
            this.prepareGanttData();
            this.isLoading = false;
          }
        }, (error) => {this.isLoading = false;},
        () => {this.isLoading = false;}
    )
  }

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
        this.gantt.instance.updateTask(taskId, taskData)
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
        this.gantt.instance.updateTask(task.id, {total: total})
      }
    })

    this.isInserted = false
  }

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
    this.isLoadingVisible = true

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

  export() {
    this.dqService.export(this.currentUser.uuid, this.dq.uuid);
  }

  goBack() {
    this.location.back();
  }
}
