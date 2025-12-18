import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { RapportVehicule } from '@core/models/parc-auto/rapport-vehicule';
import { ControleAddComponent } from '../controle-add/controle-add.component';
import { RapportVehiculeService } from '@core/services/parc-auto/rapport-vehcicule.service';

@Component({
  selector: 'app-controle-show',
  templateUrl: './controle-show.component.html',
  styleUrl: './controle-show.component.scss'
})
export class ControleShowComponent implements OnInit {

  title = 'Détails du Rapport Véhicule';
  @Input() rapports: RapportVehicule[];
  rapport: any;
  loading = true;

  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    private rapportVehiculeService: RapportVehiculeService
  ) { }

  ngOnInit(): void {
    this.loadRapport();
  }

  loadRapport(): void {
    const rapportUuid = this.rapportVehiculeService.rapportVehicule?.uuid;
    if (!rapportUuid) {
      this.loading = false;
      return;
    }
    this.rapportVehiculeService.show(rapportUuid).subscribe({
      next: (response: any) => {
        const data = response.data;
        this.rapport = data; 
        this.rapportVehiculeService.rapportVehicule = data;
        this.loading = false;
      },
      error: () => {
       
      }
    });
  }

  /**
   * Récupère les contrôles obligatoires (les 10 premiers)
   */
  getControlesObligatoires() {
    if (!this.rapport?.controles) return [];
    
    // Les 10 premiers contrôles (index 0-9)
    return this.rapport.controles.slice(0, 10);
  }

  /**
   * Récupère les pneumatiques et éclairages (après les 10 premiers)
   */
  getPneumatiques() {
    if (!this.rapport?.controles) return [];
    return this.rapport.controles.slice(10);
  }

  /**
   * Détermine la classe CSS pour l'état
   */
  getEtatClass(etat: string): string {
    if (!etat) return 'bg-secondary';
    
    switch(etat.toUpperCase()) {
      case 'BON':
      case 'OUI':
        return 'bg-success';
      case 'MAUVAIS':
      case 'NON':
        return 'bg-danger';
      default:
        return 'bg-secondary';
    }
  }

  /**
   * Détermine la classe CSS pour le texte selon l'état
   */
  getTextClass(etat: string): string {
    if (!etat) return 'text-muted';
    
    switch(etat.toUpperCase()) {
      case 'BON':
      case 'OUI':
        return 'text-success';
      case 'MAUVAIS':
      case 'NON':  
        return 'text-danger';
      default:
        return 'text-muted';
    }
  }

  /**
   * Ferme le modal
   */
  closeModal(): void {
    this.modal.close('fermer');
  }

  /**
   * Ouvre le mode édition
   */
  editReport(row): void {
    this.rapportVehiculeService.setRapportVehicule(row);
    this.rapportVehiculeService.edit = true;
    this.openModal(ControleAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }

  openModal(component, type, size, center, backdrop) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => { }, (reason) => { });
  }
}