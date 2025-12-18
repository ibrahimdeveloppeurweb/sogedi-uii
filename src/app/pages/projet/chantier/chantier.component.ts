import { Component, Input, OnInit, OnChanges, SimpleChanges, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DevisQuantitatifService } from '@core/services/dmc/devis-quantitatif.service';
import { LotService } from '@core/services/dmc/lot.service';
import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { PlanningDecompteService } from '@core/services/projet/planning-decompte.service';
import { ProjetService } from '@core/services/projet/projet.service';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-chantier',
  templateUrl: './chantier.component.html',
  styleUrls: ['./chantier.component.scss'] 
})
export class ChantierComponent implements OnInit, OnChanges {

  @Input() projet: any;
  @Input() type: Tabs = Tabs.DQE;
  @Output() reload = new EventEmitter<void>();
  

  tabs = Tabs;
  displayedTab: string = "DQE";

  lot: any;
  dqe: any;
  plannings: any[] = [];
  planningDecomptes: any[] = [];

  constructor(
    private router: Router,
    public modale: NgbActiveModal,
    private route: ActivatedRoute,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private projetService: ProjetService,
    private dqService: DevisQuantitatifService,
    private planningProjetService: PlanningProjetService,
    private lotService: LotService,
    private planningDecompteService: PlanningDecompteService
  ) {
    this.projet = this.projetService.getProjet();    
    this.lot = this.projet?.lot || null;
  }

  ngOnInit(): void {
    // this.onSelectTab(this.displayedTab);
    this.loadDQE();
  }

  onReloadProjet() {
    this.reload.emit();
  }

  onSelectTab($event) {
    this.displayedTab = $event;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['type']) {
      this.onSelectTabs(this.type);
    }
  }
  onSelectTabs(type: Tabs) {
    this.displayedTab = type;
    this.type = type;
    if (type === Tabs.DQE) {
      this.loadDQE();
    } else if (type === Tabs.PLANNING_PROJET) {
      this.loadPlanningProjet();
    } else if (type === Tabs.PLANNING_DECOMPTE) {
      this.loadPlanningDecompte();
    }
  
  }

  loadDQE() {
    this.dqe = [];
    if (this.lot) {
      this.dqService.index(this.lot.uuid).subscribe((res: any) => {
        this.dqe = res || [];
      });
    }

  }

  loadPlanningProjet() {
    this.plannings = [];
    if (this.lot) {
      this.planningProjetService.index(this.lot.uuid).subscribe((res: any) => {
        this.plannings = res || [];
      });
    }
  }

  loadPlanningDecompte() {
    this.planningDecomptes = [];
    if (this.projet?.uuid) {
      this.planningDecompteService.index(null, this.projet.uuid).subscribe((res: any) => {
        this.planningDecomptes = res || [];
      });
    }
  }

  onGetTabMenus() {
    return [
      { id: Tabs.DQE, label: 'Devis Quantitatifs Estimatifs', icon: 'ph-clipboard-text', itemCount: 0 },
      { id: Tabs.PLANNING_PROJET, label: 'Plannings projet', icon: 'ph-calendar-check', itemCount: 0 },
      { id: Tabs.PLANNING_DECOMPTE, label: 'Plannings d’avancement', icon: 'ph-chart-line-up', itemCount: 0 }
    ];
  }

  modal(component: any, type: string, size: string, center: boolean, backdrop: any, style?: string) {
    this.modalService.open(component, {
      windowClass: style,
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then(result => {});
  }
}

export enum Tabs {
  DQE = "DQE",
  PLANNING_PROJET = "PLANNING_PROJET",
  PLANNING_DECOMPTE = "PLANNING_DECOMPTE"
}
