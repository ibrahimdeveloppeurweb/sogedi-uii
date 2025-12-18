import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { Globals } from '@core/helpers/globals';
import { Budget } from '@core/models/budget/budget';
import { Ligne } from '@core/models/budget/ligne';
import { Tresorerie } from '@core/models/tresorerie/tresorerie';
import { BudgetService } from '@core/services/budget/budget.service';
import { LigneService } from '@core/services/budget/ligne.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { FilterService } from '@core/services/other/filter.service';
import { environment } from '@env/environment';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LigneBudgetaireAddComponent } from '@pages/budget/ligne-budgetaire/ligne-budgetaire-add/ligne-budgetaire-add.component';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2/dist/sweetalert2.js';

@Component({
  selector: 'app-exercice-list',
  templateUrl: './exercice-list.component.html',
  styleUrl: './exercice-list.component.scss'
})
export class ExerciceListComponent {
  filter: any;
  etatRow = [];
  categorieRow = [];
  filterForm: FormGroup;
  @Input() lignes: Ligne[] = [];
  plannings: any[] = [];
  conventions: any[] = [];
  budgets: Budget[] = [];
  financements: any[] = [];
  budgetsCharges: Budget[] = [];
  budgetsProduits: Budget[] = [];
  budgetsImmos: Budget[] = [];
  tresoreries: Tresorerie[] = [];
  filterCollapsed: boolean = false;
  breadCrumbItems!: Array<{}>;
  counts = GlobalComponent.counts;
  theming = GlobalComponent.theming;

  visible: boolean = false;
  type: string = "LIGNE";
  etatTitle: string = "";
  categorieTitle: string = "";
  userTitle: string = "Crée par";
  nameTitle: string = "Nom / Raison sociale";
  // env = environment.production;
  dtOptions: any = {};

  sommeDotation: number = 0;
  sommeEngagement: number = 0;
  sommeDisponible: number = 0;

  sommeDotationP: number = 0;
  sommeEngagementP: number = 0;
  sommeDisponibleP: number = 0;
  sommeDepassementP: number = 0;
  sommeConsommationP: number = 0;

  sommeDotationC: number = 0;
  sommeEngagementC: number = 0;
  sommeDisponibleC: number = 0;
  sommeDepassementC: number = 0;
  sommeConsommationC: number = 0;

  constructor(
    public router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private formBuilder: FormBuilder,
    private ligneService: LigneService,
    private budgetService: BudgetService,
    private filterService: FilterService
  ) {
    this.emitter.event.subscribe((data) => {
      if (data.action === 'DEMARE_LIGNE') {
        this.loadLigne();
      }
    });
  }

  ngOnInit() {
    this.dtOptions = Globals.dataTable;
    this.loadLigne()
    this.initFilterForm()
  }

  loadLigne() {
    this.budgetService.index(null, null, null, 'EXERCICE').subscribe(res => {
      this.budgets = res
      this.budgetsCharges = this.budgets.filter(item => item.type === 'CHARGES')
      this.budgetsProduits = this.budgets.filter(item => item.type === 'PRODUIT')
      this.budgetsImmos = this.budgets.filter(item => item.type === 'IMMOBILISATION')

      if (this.budgets) {
        this.budgets.forEach(item => {
          this.sommeDotation += item.montantV;
          this.sommeEngagement += item.engagementCumule;
          this.sommeDisponible += item.disponibleBudget;
        })
      }

      if (this.budgetsCharges) {
        this.budgetsCharges.forEach(item => {
          this.sommeDotationC += item.montantV;
          this.sommeEngagementC += item.engagementCumule;
          this.sommeDisponibleC += item.disponibleBudget;
          this.sommeDepassementC += item.montantDepassement;
          this.sommeConsommationC += item.montantConsommation;
        })
      }

      if (this.budgetsProduits) {
        this.budgetsProduits.forEach(item => {
          this.sommeDotationP += item.montantV;
          this.sommeEngagementP += item.engagementCumule;
          this.sommeDisponibleP += item.disponibleBudget;
          this.sommeDepassementP += item.montantDepassement;
          this.sommeConsommationP += item.montantConsommation;
        })
      }


      if (this.budgetsImmos) {
        this.budgetsImmos.forEach(item => {
          this.sommeDotationP += item.montantV;
          this.sommeEngagementP += item.engagementCumule;
          this.sommeDisponibleP += item.disponibleBudget;
          this.sommeDepassementP += item.montantDepassement;
          this.sommeConsommationP += item.montantConsommation;
        })
      }

    }, error => { });
  }

  onFilter() {
    this.filterService.type = this.type;
    this.filter = null
    this.filterService.search(this.filterForm.getRawValue(), 'budget/exercice', null).subscribe(
      res => {
        this.filter = this.filterService.filter
        if (this.type === 'LIGNE') {
          return;
        }
      }, err => { })
  }

  onSubStringLongName(str): any {
    if (str !== null) {
      if (str.length > 28) {
        return str.substring(0, 28) + ' ...';
      } else {
        return str;
      }
    } else {
      return '';
    }
  }

  onChangeLoad($event) {
    this.type = $event;
    if ($event === 'LIGNE') {
      this.visible = false;
      this.budgetService.index(null, null, 'ACTIF').subscribe(res => {
        this.budgets = res
      }, error => { });
    }
  }

  addLigne() {
    this.ligneService.edit = false;
    this.modal(LigneBudgetaireAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  show(row, type) {
    this.budgetService.setBudget(row);
    this.router.navigate(['/admin/budget/show', row.uuid, type]);
    // this.router.navigate(["budget/show/" + row.uuid + "/" + type]);
  }

  showLigne(row) { }

  editLigne(row) {
    this.ligneService.setLigne(row);
    this.ligneService.edit = true;
    this.modal(LigneBudgetaireAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  onPrinter() { }
  printLigne(row) { }

  transformBudget(data) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment démarrer l\'exercice budgetaire?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-check"></i> Transformer',
      confirmButtonColor: '#1bc943',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.budgetService.transformBudget(data).subscribe((res: any) => {
          if (res.status === 'success') {
            this.loadLigne()                     
            Swal.fire('', "Démarrage effectuée avec succès !", 'success');
          }
        });
      }
    });
  }

  rowActionBudget(uuid, type) {
    Swal.fire({
      title: "",
      text: "Voulez-vous clôturer l\'exercice budgétaire ?",
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: '<i class="fas fa-check"></i> Valider',
      confirmButtonColor: "#1bc943"
    }).then(willDelete => {
      if (willDelete.dismiss) {
      } else {
        const formData = new FormData();
        formData.append("type", type);
        this.budgetService.notifier(uuid, formData).subscribe((res: any) => {
          if (res.status === "success") {
            this.loadLigne()         
            Swal.fire(
              "",
              "Cette exercice budgétaire a été cloturé !",
              "success"
            );
          }
        });
      }
    });
  }


  delete(item) {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: '<i class="fas fa-trash-alt"></i> Supprimer',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
      } else {
        this.ligneService.delete(item.uuid).subscribe((res: any) => {
          if (res.status === 'success') {
            this.loadLigne()                  
            Swal.fire('', 'La suppression a été éffectuée avec succès !', 'success');
          }
        });
      }
    });
  }

  /**
      * Initialiser le formulaire de filtre
   */
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      code: [null],
      dateF: [null],
      dateD: [null],
      count: [10]
    });
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
  }
  modal(component, type, size, center, backdrop, style?) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result === 'success') {
        this.loadLigne()     
      }
    }, (reason) => { });
  }
}
