import { Component, ElementRef, Input, OnInit, ViewChild } from "@angular/core";
import { LiaisonPlanningProjetService } from "@core/services/dmc/liaison-planning-projet.service";
import { OptionDevisQuantitatifService } from "@core/services/dmc/option-devis-quantitatif.service";
import { OptionPlanningProjetService } from "@core/services/dmc/option-planning-projet.service";
import { RessourceDqService } from "@core/services/dmc/ressource-dq.service";
import { TokenStorageService } from "@core/services/extra/token-storage.service";
import { DemandeService } from "@core/services/rh/demande.service";
import { DemandeCotationService } from "@core/services/tiers/demande-cotation.service";
import { environment } from "@env/environment";
import {v4 as uuidv4} from 'uuid';
import { DxFormComponent, DxGanttComponent as DxGantt } from 'devextreme-angular';
import { dxButtonOptions } from "devextreme/ui/button";
import { NgxPermissionsService } from "ngx-permissions";
import { DIRECTION } from '@core/helpers/functions';
import { ETAT } from '@core/helpers/functions';
import Swal from "sweetalert2";
import { EmitterService } from "@core/services/extra/emitter.service";
import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { ActivatedRoute, Router } from "@angular/router";
import { RessourceService } from "@core/services/ressource/ressource.service";
import { DevisTiersService } from "@core/services/tiers/devis.service";
import { OptionsLigneRessourceService } from "@core/services/tiers/options-ligne-ressource.service";
import { DevisQuantitatifService } from "@core/services/dmc/devis-quantitatif.service";


@Component({
  selector: 'app-dx-gnatt-ressource',
  templateUrl: './dx-gnatt-ressource.component.html',
  styleUrls: ['./dx-gnatt-ressource.component.scss']
})
export class DxGnattRessourceComponent implements OnInit {

  direction = DIRECTION
  etat = ETAT 

  @ViewChild(DxGantt, { static: false }) gantt: DxGantt;
  @ViewChild(DxFormComponent, { static: false }) form: DxFormComponent;
  devisSoumis: any[] = [];
  ganttInstance: any;
  popContent2: any;
  targetDate: Date;
  optionsRes: any[] = [];
  prix: any;
  files: any[] = [];
  inFiles: any[] = [];
  file: any
  origin: any;
  dq: any;
  demandePrix: any
  formattedTime: string;
  demandeUuid: any;
  dqUuid: any;
  demande: any;
  options: any[] = []
  currentDate: Date;

  typesList = [
    {label: "DEMANDE", value: "DEMANDE"},
    {label: "DEVIS", value: "DEVIS"}
  ]
  @Input() type
  @Input() Uuid: any

  selectedTiers: any[] = [];

  pageList: number[] = [];
  itemsPerPage: number = 20; // Nombre d'éléments par page
  currentPage: number = 1; // Page actuelle
  totalItems: number = this.selectedTiers.length; // Nombre total d'éléments

  get paginatedItems(): any[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.selectedTiers.slice(startIndex, endIndex);
  }

  currentUser: any;
  isLoading: boolean = false;
  isLoadingVisible: boolean = false;
  isPopupVisible: boolean = false;
  isInserted: boolean = false;

  publicUrl = environment.publicUrl

  task: any;
  selectedTaskId: any
  tasks: any[] = [];
  tiersUuid: any = null;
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

  descriptionEditorOptions = {
    placeholder: 'Ajouter une description (max 500 caractères)',
    maxLength: 500,
    height: 100,
    autoResizeEnabled: true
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
      if (this.task) {
        this.task.price = Number(e.value) || 0;
        this.calculateTotal();
      }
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
      if (this.task) {
        this.task.quantity = Number(e.value) || 0;
        this.calculateTotal();
      }
    }
  };

  totalEditorOptions = {
    format: {
      type: 'fixedPoint'
    },
    readOnly: true,
    disabled: true
  };

  calculateTotal() {
    if (this.task) {
      const price = Number(this.task.price) || 0;
      const quantity = Number(this.task.quantity) || 0;
      this.task.total = price * quantity;
      this.formatedPrice = this.formatCurrency(price);
      this.formatedQuantity = this.formatQuantity(quantity);
    }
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
    placeholder: "Sélectionnez la ressource...",
    onSelectionChanged: (e) => {
      this.onSelectBoxSelectionChanged(e.selectedItem)
    },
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

  @ViewChild("viewFile", { static: false }) previewFiles: ElementRef;
  @ViewChild("option", { static: false }) previewOptions: ElementRef;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private devisService: DevisTiersService,
    private tokenService: TokenStorageService,
    private ressourceService: RessourceService,
    private dqService: DevisQuantitatifService,
    private ressourceDqService: RessourceDqService,
    private demandeService: DemandeCotationService,
    private permissionsService: NgxPermissionsService,
    private optionDqService: OptionDevisQuantitatifService,
    private optionPlanningProjetService: OptionPlanningProjetService,
    private optionLigneRessourceService: OptionsLigneRessourceService,
    private liaisonPlanningProjetService: LiaisonPlanningProjetService,
  ) {
    this.type = this.type ? this.type : this.route.snapshot.params['type']

    this.ressourceService.index(null, null).subscribe((res: any) => {
      if (res) {
        this.ressources = res
        this.ressourcesSelectBoxOptions.items = this.ressources
      }
    })
  }

  ngOnInit() {
    this.getDemande();
    this.defineCustomToolbarButtonAction();
    this.currentUser = this.tokenService.getDataToken();
    console.log("reponse du demande",this.demandeUuid);
  }

  getDemande() {
    this.emitter.loading();
    this.demandeUuid = this.route.snapshot.params ? this.route.snapshot.params['id']: null
    this.origin = this.route.snapshot.params ? this.route.snapshot.params['origin'] : null
    this.demandeService.show(this.demandeUuid).subscribe((res) => {
      if (res) {
        this.emitter.stopLoading();
        this.prix = res.data;
        this.getDevisSoumis(this.prix);
        this.currentDate = new Date();
        this.prix.isExpired = (new Date(this.prix.dateEcheance) < this.currentDate)?true:false;
        this.compareDevis();
        this.selectedTiers = res.data.tiers;
        this.totalItems = this.selectedTiers.length;
        this.formatOptionRes(this.prix.options);
        this.initCountdown(this.prix.dateEcheance);
      }
    })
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
        // Correction ici : s'assurer que price et total sont bien envoyés
        const form = {
          id: this.demandeUuid,
          type: this.type,
          options: this.tasks.map(t => ({
            ...t,
            // Champs numériques normalisés
            price: Number(t.price) || 0,
            quantity: Number(t.quantity) || 0,
            total: (Number(t.price) || 0) * (Number(t.quantity) || 0),
            // Alias backend
            prix: Number(t.price) || 0,
            quantite: Number(t.quantity) || 0
          })),
          // options: this.tasks
        }
        this.sendformData(form)
      }
    });
  }

  private initCountdown(dateEcheance) {
    this.targetDate = new Date(dateEcheance);
    this.updateCountdown();
    setInterval(() => {
      this.updateCountdown();
    }, 1000);
  }

  formatOptionRes(data: any[]) {
    this.tasks = [];
    this.optionsRes = [];
    data.forEach(task => {
      let option = {
        id: task.uuid,
        code: task.ressource.codeGestion,
        title: task.libelle ? task.libelle : task.ressource.libelle,
        quantity: Number(task.quantite) || 0,
        unite: task.unite ? task.unite : task.ressource.unite,
        ressourceUuid: task.ressource.uuid,
        description: task.ressource.description,
        price: Number(task.prix) || 0,
        total: (Number(task.prix) || 0) * (Number(task.quantite) || 0)
      };
      this.optionsRes.push(option);
      this.tasks.push(option);
    });
    if (this.gantt && this.gantt.instance) {
      this.gantt.instance.repaint();
    }
    if (this.type !== "PLANNING") {
      this.hideGanttChart();
    }
  }

  compareDevis() {
    const comparerDevis = (a: any, b: any) => a.montantTTC - b.montantTTC;
    this.devisSoumis.sort(comparerDevis);
  }

  getDevisSoumis(demande) {
    this.devisSoumis = [];
    demande.devis.forEach(elt => {
      if((elt.origine === 'ESPACE' && elt.status !== 'BROUILLON') || elt.origine === 'SIG') this.devisSoumis.push(elt)
    });
    console.log('devis soumis', this.devisSoumis)
  }

  bordereau(item){
    this.router.navigate(['/outils/gantt/devis/' + item.uuid + '/BORDEREAU/LIST/' + null]);
  }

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

  onGanttInitialized(e) {
    this.ganttInstance = this.gantt.instance
    this.hideGanttChart()
  }

  prepareGanttData() {
    this.tasks = this.parseOptionsToTasks();
    console.log("tache ajouter",this.tasks);
  }

  parseOptionsToTasks() {
    // this.tasks = []
    // data.forEach(task => { 
    //   let option = {
    //     id: task.uuid,
    //     code: task.ressource.codeGestion,
    //     title: task.libelle ? task.libelle : task.ressource.libelle,
    //     quantity: Number(task.quantite) || 0,
    //     unite: task.unite ? task.unite : task.ressource.unite,
    //     ressourceUuid: task.ressource.uuid,
    //     description: task.ressource.description,
    //     price: Number(task.prix) || 0,
    //     total: (Number(task.prix) || 0) * (Number(task.quantite) || 0)
    //   }
    //   this.optionsRes.push(option)
    //   this.tasks.push(option)
    // })

    return this.options.map((option, index) => ({
      id: option.uuid,
      code: option.code,
      title: option.libelle,
      price: option.prix ? option.prix : null,
      quantity: option.quantite ? option.quantite : null,
      unite: option.unite ? option.unite : null,
      total: option.total ? option.total : null,
    }));

  }

  formatter(value) {
    return value.toLocaleString('fr-FR');
  }

  updateTaskDetails(taskId, data) {
    try {
      // const price = Number(data.price) || 0;
      // const quantity = Number(data.quantity) || 0;
      // const total = price * quantity;

      if (this.isInserted) {
        let taskIndex = this.tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
          this.tasks[taskIndex].code = data.code;
          this.tasks[taskIndex].title = data.title;
          this.tasks[taskIndex].quantity = data.quantity;
          this.tasks[taskIndex].unite = data.unite;
          this.tasks[taskIndex].ressourceUuid = data.ressourceDQ;
          this.tasks[taskIndex].description = data.description;
          this.tasks[taskIndex].price = data.price;
          this.tasks[taskIndex].total = data.total;
        }
      } else {
        let taskData = {
          id: taskId,
          code: data.code,
          title: data.title,
          quantity: data.quantity,
          unite: data.unite,
          ressourceUuid: data.ressourceDQ,
          description: data.description,
          price: data.price,
          total: data.total
        };
        if (this.gantt && this.gantt.instance) {
          this.gantt.instance.updateTask(taskId, taskData);
        }
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la tâche:', error);
    }
    this.updateTotal();
  }

  updateTotal() {
    // On peut recalculer le total général ici si besoin
    this.isInserted = false
  }

  showTaskPopup(e) {
    let data = e.data
    e.cancel = true
    this.task = data
    this.formatedPrice = data.price ? this.formatter(data.price) : this.formatter(0)
    this.formatedQuantity = data.quantity ? this.formatter(data.quantity) : this.formatter(0)
    this.isPopupVisible = true
  }

  onTaskDeleted(e) {
    console.log(e);
    if (this.type === "DEMANDE") {
      this.demandeService.getDeleteOption(e.key).subscribe((res: any) => {
        console.log(res)
      })
    }
    if (this.type === "DEVIS") {
      this.optionLigneRessourceService.delete(e.key).subscribe((res: any) => {
        console.log(res)
      })
    }
    if (this.type === "PLANNING") {
      this.optionPlanningProjetService.delete(e.key).subscribe((res: any) => {
        console.log(res)
      })
    }
  }

  onSelectionChanged(e) {
    this.selectedTaskId = e.selectedRowKey
  }

  onTaskInserting(e) {
    // Correction ici : s'assurer que les valeurs numériques sont bien définies
    e.values.price = Number(e.values.price) || 0;
    e.values.quantity = Number(e.values.quantity) || 0;
    e.values.total = (Number(e.values.price) || 0) * (Number(e.values.quantity) || 0);
  }

  onContentReady(e) {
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

  formatNumber(e: any) {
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

    // Correction ici : s'assurer que les valeurs sont bien numériques
    this.task.price = Number(this.task.price) || 0;
    this.task.quantity = Number(this.task.quantity) || 0;
    this.task.total = (Number(this.task.price) || 0) * (Number(this.task.quantity) || 0);
    this.saveTask();
    this.hideGanttChart()
  }

  onSelectBoxSelectionChanged(ressource) {
    if(ressource){
      let code = ressource.codeGestion
      let title = ressource.libelle
      let unite = ressource.unite
      let description = ressource.description
      this.form.instance.updateData('code', code)
      this.form.instance.updateData('title', title)
      this.form.instance.updateData('unite', unite)
      this.form.instance.updateData('description', description)
    }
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
    // Correction ici : s'assurer que les valeurs sont bien numériques
    this.task.price = Number(this.task.price) || 0;
    this.task.quantity = Number(this.task.quantity) || 0;
    this.task.total = (Number(this.task.price) || 0) * (Number(this.task.quantity) || 0);
    this.updateTaskDetails(this.task.id, this.task)
    this.isPopupVisible = false
    this.isLoadingVisible = true
    if (this.ganttInstance && this.ganttInstance.refresh) {
      this.ganttInstance.refresh()
    }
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

  sendformData(form) {
    const formdata: FormData = new FormData();
    // Correction ici : s'assurer que toutes les options ont bien prix, quantite, total numériques
    const cleanedOptions = (form.options || []).map(option => ({
      ...option,
      price: Number(option.prix) || 0,
      quantity: Number(option.quantity) || 0,
      total: (Number(option.prix) || 0) * (Number(option.quantity) || 0),
      // Champs attendus par le backend
      prix: Number(option.prix) || 0,
      quantite: Number(option.quantity) || 0
    }));
    const safeForm = {
      ...form,
      options: cleanedOptions,
      identifiant: form.id || form.identifiant
    };
    if (!safeForm.identifiant) {
      this.isLoadingVisible = false;
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: 'Identifiant de la demande manquant. Impossible d\'enregistrer les données.'
      });
      return;
    }
    formdata.append('data', JSON.stringify(safeForm));
    this.demandeService.addOptions(formdata).subscribe({
      next: (res: any) => {
        if (res && res.status === 'success') {
          // const data = res.data.options;
          this.options = res.data.options;
          this.isLoadingVisible = false;
          // this.formatOptionRes(data);
          this.parseOptionsToTasks()
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: 'Les données ont été enregistrées avec succès.'
          });
        } else {
          this.isLoadingVisible = false;
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Une erreur est survenue lors de l\'enregistrement des données.'
          });
        }
      },
      error: (err) => {
        this.isLoadingVisible = false;
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible d\'enregistrer les données. Veuillez réessayer.'
        });
        console.error('Erreur lors de l\'enregistrement:', err);
      }
    });
    // const formdata: FormData = new FormData()
    // formdata.append('data', JSON.stringify(form));
    // this.demandeService.addOptions(formdata).subscribe((res: any) => {
    //       if (res.status === 'success') {
    //         this.options = res.data.options
    //         this.parseOptionsToTasks()
    //       }
    //     }
    // )
  }

  emettre(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment transmettre la demande de cotation chez aux tiers?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-share"></i> Transmettre',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.demandeService.transmission(item, null).subscribe(
          res => {
            if (res.status === 'success') {
              Swal.fire({
                icon: 'success',
                title: 'Succès',
                text: 'La demande de cotation a été transmise aux tiers'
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

  numberFormat(e) {
    const raw = (e && typeof e === 'object' && 'value' in e) ? (e as any).value : e;
    const numericValue = raw === null || raw === undefined || raw === '' ? null : Number(raw);
    if (numericValue === null || isNaN(numericValue)) {
      return '';
    }
    return new Intl.NumberFormat('fr-FR').format(numericValue);
  }

  validationCotation(item){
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
        this.rejetCotation(item)
      } else if (result.dismiss == 'backdrop') {

      } else if (result.value == true) {
        const data = {
          jour: null,
          uuid: item.uuid
        };
        this.demandeService.validate(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'Validation éffectuée avec succès !', 'success');
          }
        });
      }
    })
  }

  rejetCotation(item) {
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
          uuid: item.uuid
        }
        this.demandeService.reject(data).subscribe((res: any) => {
          if (res.status === 'success') {
            Swal.fire('', 'Refus éffectué avec succès !', 'success');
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

  defineCustomToolbarButtonAction() {
    this.exportButtonOptions = {
      hint: 'Exporter les données',
      icon: 'exportxlsx',
      stylingMode: 'text',
      onClick: () => this.export(),
    };
  }

  showFile(item){
    this.file = item
    this.modal(this.previewFiles, 'modal-basic-title', 'lg', true, 'static');
  }

  modal(component, type, size, center, backdrop, style?){
    this.modalService
      .open(component, {
        ariaLabelledBy: type,
        size: size,
        centered: center,
        backdrop: backdrop
      })
      .result.then(result => {
      })
  }

  export() {
    // this.dqService.export(this.currentUser.uuid, this.demandeUuid);
  }
}
