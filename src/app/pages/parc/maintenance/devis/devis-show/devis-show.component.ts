import { Component, Input, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-devis-show',
  templateUrl: './devis-show.component.html',
  styleUrls: ['./devis-show.component.scss']
})
export class DevisShowComponent implements OnInit {

  @Input() data: any; 
  @Input() devis: any; 
  @Input() title: string = 'Détail Diagnostique & Devis';
  
  step: number = 1;
  reparationData: any = {};

  constructor(
    public activeModal: NgbActiveModal
  ) {}

  ngOnInit(): void {
    console.log('Données reçues pour le détail:', this.data);
    console.log('Devis reçu:', this.devis);
    this.initializeData();
    this.setInitialStep();
  }

  /**
   * Initialiser et structurer les données
   */
initializeData(): void {
    if (this.data) {
      this.reparationData = this.data;
    }
    else if (this.devis) {
      this.reparationData = {
        devis: this.devis,
        diagnostique: this.devis.diagnostique || null,
        garage: this.devis.garage || null,
        vehicule: this.devis.vehicule || null,
        ressourcesFournis: this.devis.ressourcesFournis || [],
        files: this.devis.files || []
      };
    }
    else {
      this.reparationData = {
        devis: null,
        diagnostique: null,
        garage: null,
        vehicule: null,
        ressourcesFournis: [],
        files: []
      };
      console.warn('Aucune donnée fournie au composant DevisShowComponent');
    }

    console.log('Données initialisées:', this.reparationData);
    console.log('Données initialisées à partir du devis:', this.devis.garage);
    console.log('Données initialisées à partir du devis:', this.devis.garage);
    console.log('Données initialisées à partir du devis:', this.devis.ressourcesFournis);

  }

  /**
   * Définir l'étape initiale selon les données disponibles
   */
  private setInitialStep(): void {
    if (this.reparationData.diagnostique) {
      this.step = 1; 
    } else if (this.reparationData.devis) {
      this.step = 2; 
    } else if (this.reparationData.files && this.reparationData.files.length > 0) {
      this.step = 3; 
    } else {
      this.step = 4; 
    }
  }

  /**
   * Fermer le modal
   */
  close(): void {
    this.activeModal.close('ferme');
  }

  /**
   * Navigation entre étapes
   */
  goToNextStep(): void {
    if (this.step < 4) {
      this.step++;
    }
  }

  goToPreviousStep(): void {
    if (this.step > 1) {
      this.step--;
    }
  }

  /**
   * Calculer le total HT des articles garage
   */
  getTotalHT(): number {
    if (!this.reparationData?.devis?.ressources) return 0;
    
    return this.reparationData.devis.ressources.reduce((total: number, item: any) => {
      return total + (item.quantite * item.pu);
    }, 0);
  }

  /**
   * Calculer le total TVA des articles garage
   */
  getTotalTVA(): number {
    if (!this.reparationData?.devis?.ressources) return 0;
    
    return this.reparationData.devis.ressources.reduce((total: number, item: any) => {
      console.log('Total TVA calculé:', this.reparationData?.devis?.ressources);
      return total + (item.quantite * item.pu * item.tva / 100);
    }, 0);
  }

  /**
   * Calculer le total général
   */
  getTotalGeneral(): number {
    const mainOeuvre = parseFloat(this.reparationData?.devis?.montant || 0);
    const totalArticlesHT = this.getTotalHT();
    const totalTVA = this.getTotalTVA();
    
    return mainOeuvre + totalArticlesHT + totalTVA;
  }

  /**
   * Vérifier si une étape a du contenu
   */
  hasStepContent(stepNumber: number): boolean {
    switch(stepNumber) {
      case 1:
        return !!(this.reparationData?.diagnostique);
      case 2:
        return !!(this.reparationData?.devis);
      case 3:
        return !!(this.reparationData?.files && this.reparationData.files.length > 0);
      case 4:
        return true; // Le récapitulatif est toujours disponible
      default:
        return false;
    }
  }
  


  /**
   * Formater la taille du fichier
   */
  getFileSize(bytes: number): string {
    if (!bytes || bytes === 0) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Actions sur les fichiers
   */
  telechargerFichier(file: any): void {
    console.log('Téléchargement du fichier:', file);
    if (file.url || file.path) {
      const link = document.createElement('a');
      link.href = file.url || file.path;
      link.download = file.name || 'document';
      link.click();
    }
  }

  voirFichier(file: any): void {
    if (file.url || file.path) {
      window.open(file.url || file.path, '_blank');
    }
  }

  
  /**
   * Obtenir des informations de fallback si les données sont manquantes
   */
  getDisplayValue(value: any, fallback: string = 'Non renseigné'): string {
    return value || fallback;
  }

  /**
   * Vérifier si les données sont complètes
   */
  hasCompleteData(): boolean {
    return !!(this.reparationData?.devis || this.reparationData?.diagnostique);
  }

  /**
   * Obtenir un message d'erreur approprié
   */
  getErrorMessage(): string {
    if (!this.data && !this.devis) {
      return 'Aucune donnée fournie au composant.';
    }
    if (!this.reparationData?.devis && !this.reparationData?.diagnostique) {
      return 'Les données du diagnostique et du devis sont manquantes.';
    }
    return '';
  }
}