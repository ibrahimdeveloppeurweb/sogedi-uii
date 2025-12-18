import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ExtraConfigService } from '@core/helpers/extra.service';

@Component({
  selector: 'app-suivi-projet',
  templateUrl: './suivi-projet.component.html',
  styleUrl: './suivi-projet.component.scss'
})
export class SuiviProjetComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();

  selectedTabs: string = 'CONSTAT';
  selectedVisiteMenu: string = 'VISITE';
  selectedReunionMenu: string = 'REUNION';
  selectedPvMenu: string = 'PV_PROVISOIRE';

  isCompated: boolean = false;

  constructor(
    private extraConfigService: ExtraConfigService,
  ) {
    
  }

  ngOnInit(): void {
    this.onSelectTab(this.selectedTabs);

    console.log('Selected tab:', this.projet);

    this.extraConfigService.compactMenu$.subscribe((compact: boolean) => {
      this.isCompated = compact;
    });
  }

  onReloadProjet() {
    this.reload.emit();
  }

  onSelectTab($event) {
    this.selectedTabs = $event;
  }

  onGetTabMenus() {
    return [
      { id: 'CONSTAT', label: 'Constats', icon: 'ph-sunglasses', itemCount: 0 },
      { id: 'REUNION', label: 'Réunions chantier', icon: 'ph-users-four', itemCount: this.projet?.reunions.length || 0 },
      { id: 'VISITE', label: 'Visites chantier', icon: 'ph-crosshair', itemCount: this.projet?.visiteChantiers.length || 0 },
      { id: 'RAPPORT', label: 'Fiches de suivi hebdomadaire', icon: 'ph-files', active: false, itemCount: this.projet?.rapports.length || 0 },
      { id: 'PV', label: 'Procès-verbaux', icon: 'ph-files', itemCount: 0 },
      { id: 'PLANNING', label: 'Plannings projet', icon: 'ph-chart-bar-horizontal', itemCount: 0 }
    ]
  }
  
  //-------- REUNION CHANTIER ---------
  onSelectReunionMenu($event) {
    this.selectedReunionMenu = $event;
  }

  onGetReunionMenus() {
    return [
      { id: 'REUNION', label: 'Réunions chantier', icon: 'ph-users-four' },
      { id: 'PV_REUNION', label: 'PV de réunion', icon: 'ph-files' }
    ];
  }
  //-------- REUNION CHANTIER ---------

  //-------- VISITE CHANTIER ---------
  onSelectVisiteMenu($event) {
    this.selectedVisiteMenu = $event;
  }

  onGetVisiteMenus() {
    return [
      { id: 'VISITE', label: 'Visites chantier', icon: 'ph-users-four' },
      { id: 'PV_VISITE', label: 'PV de visites', icon: 'ph-crosshair' }
    ];
  }
  //-------- VISITE CHANTIER ---------

  //-------- VISITE CHANTIER ---------
  onSelectPvMenu($event) {
    this.selectedPvMenu = $event;
  }

  onGetPvMenus() {
    return [
      { id: 'PV_PROVISOIRE', label: 'Réception provisoire', icon: 'ri-file-list-3-line' },
      { id: 'PV_PARTIELLE', label: 'Réception partielle', icon: 'ri-file-list-3-line' },
      { id: 'PV_DEFINITIVE', label: 'Réception définitive', icon: 'ri-file-list-3-line' },
    ];
  }
  //-------- VISITE CHANTIER ---------

}
