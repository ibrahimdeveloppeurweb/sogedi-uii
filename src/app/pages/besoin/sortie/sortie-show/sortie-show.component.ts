import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonModule } from '@angular/common';
import { RecueilBesoinService } from '@core/services/moyens-generaux/recueil-besoin.service';

@Component({
  selector: 'app-sortie-show',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sortie-show.component.html',
  styleUrl: './sortie-show.component.scss'
})
export class SortieShowComponent implements OnInit {
  sortie: any;
  file: any;
  title = '';
  besoin: any;
  ressourceList = [];
  visible: boolean = false;
  loading: boolean = false;
   currentUser: any;
  besoins_detailles: any[] = [];

  constructor(public modal: NgbActiveModal,
    private besoinService: RecueilBesoinService
  ) {}

  ngOnInit() {
this.getData();
  }
  getData() {
     this.besoin = this.besoinService.getBesoin()  
    this.title = "Détails du besoin " + this.besoin.code

      this.besoin.options.forEach(row => {
        let data = {
          libelle: row.designation.libelle,         
          besoinUuid: this.besoin.uuid,
          optionUuid: row.uuid,
          ressourceUuid: row.designation.uuid,
          traitement: row.traitement,
          id: row.id,
          selected: false,
          qte: row.qte,
          qteV: row.qteV,
          stock: row.designation.totalQtStock
            ? row.designation.totalQtStock
            : 0,
          cout: (row.prix ? row.prix : 0) * row.qte,
          prix: row.prix,      
          listStock: row.designation.listStock,
          unite: row.designation.unite,          
        };
        this.besoins_detailles.push(data);
        console.log("aaaaaaa", this.besoins_detailles);
        
      });
  }

  onClose() {
    this.modal.close();
  }

  // Méthode pour calculer le total général
  getTotalGeneral(): number {
    if (!this.sortie?.optionBesoinMs) return 0;
    
    return this.sortie.optionBesoinMs.reduce((total: number, option: any) => {
      return total + ((option.qteV || 0) * (option.prix || 0));
    }, 0);
  }

  // Méthode pour calculer le total d'une ligne
  getTotalLigne(option: any): number {
    return (option.qteV || 0) * (option.prix || 0);
  }

  // Méthode pour formater le prix
  formatPrice(price: number): string {
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price || 0);
  }

  getEtatClass(etat: string): string {
    switch (etat) {
      case 'VALIDE': return 'bg-success';
      case 'ATTENTE': return 'bg-warning';
      case 'REJETER': return 'bg-danger';
      default: return 'bg-secondary';
    }
  }

  // Méthode pour obtenir la classe CSS du badge de priorité
  getPrioriteClass(priorite: string): string {
    switch (priorite) {
      case 'URGENT': return 'bg-danger';
      case 'NORMAL': return 'bg-warning';
      case 'FAIBLE': return 'bg-info';
      default: return 'bg-secondary';
    }
  }

  // Méthode pour vérifier si la sortie a des options
  hasOptions(): boolean {
    return this.sortie?.optionBesoinMs && this.sortie.optionBesoinMs.length > 0;
  }

  // Méthode pour obtenir le nombre total d'articles
  getTotalArticles(): number {
    if (!this.sortie?.optionBesoinMs) return 0;
    return this.sortie.optionBesoinMs.reduce((total: number, option: any) => {
      return total + (option.qte || 0);
    }, 0);
  }

  // Méthode pour obtenir le nombre total d'articles validés
  getTotalArticlesValides(): number {
    if (!this.sortie?.optionBesoinMs) return 0;
    return this.sortie.optionBesoinMs.reduce((total: number, option: any) => {
      return total + (option.qteV || 0);
    }, 0);
  }
}