import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { PlanningProjetService } from '@core/services/dmc/planning-projet.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';

@Component({
  selector: 'app-planning-projet-list',
  templateUrl: './planning-projet-list.component.html',
  styleUrl: './planning-projet-list.component.scss'
})
export class PlanningProjetListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();
  
  plannings: any[] = [];
  theming = GlobalComponent.theming

  constructor(
    private modalService: NgbModal,
    private planningProjetService: PlanningProjetService
  ) {}

  ngOnInit(): void {
    if (this.projet && this.projet.uuid) {
      this.loadRapports()
    }
  }

  loadRapports() {
    this.planningProjetService.index(this.projet.lot.uuid).subscribe({
      next:(res) => {
        this.plannings = res;
      },
    });
  }

  onReturnLibelle(value) {
    if (value === 'ENTREPRISE_TRAVAUX') {
      return 'EXECUTION'
    } else if (value === 'MISSION_CONTROLE') {
      return 'MISSION'
    } else if (value === 'BUREAU_ETUDE') {
      return 'BUREAU D\'ETUDE'
    } else {
      return 'N/A'
    }
  }

  onGetStatusBadgeColor(status:string) {
    if(status === 'REJETE') { return 'danger' }
    else if(status === 'VALIDE') { return 'succcess' }
    else if(status === 'ATTENTE') { return 'warning' }
    else if(status === 'REVISION') { return 'info' }
    else { return 'dark' }
  }
  getStatus(data) {
    if(data.status === 'EN COURS') {
      return 'tertiary'
    } else if(data.status === 'EN ATTENTE') {
      return 'warning'
    } else if(data.status === 'TERMINE') {
      return 'success'
    } else if(data.status === 'ANNULE') {
      return 'danger'
    } else {
      return 'dark'
    }
  }

  getStatusLabel(data) {
    if(data.status === 'EN COURS') {
      return 'EN COURS DE RÉALISATION'
    } else if(data.status === 'EN ATTENTE') {
      return 'EN ATTENTE DE DÉMARRAGE'
    } else if(data.status === 'TERMINE') {
      return 'RÉUNION TERMINÉE'
    } else if(data.status === 'ANNULE') {
      return 'RÉUNION ANNULÉE'
    } else {
      return 'INDEFINI'
    }
  }
    
  onShow(pv: any) {

  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }
}
