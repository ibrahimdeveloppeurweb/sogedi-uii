/**
 * Composant de liste des cartes approvisionnées
 * Affiche la liste des cartes associées à un approvisionnement
 */
import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';

import { ApproCarte } from '@core/models/parc-auto/appro-carte';
import { CarteCarburant } from '@core/models/parc-auto/carte-carburant';
import { ApproCarteService } from '@core/services/parc-auto/appro-carte.service';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';

@Component({
  selector: 'app-appro-carte-list',
  templateUrl: './appro-carte-list.component.html',
  styleUrls: ['./appro-carte-list.component.scss']
})
export class ApproCarteListComponent implements OnInit, OnDestroy {

  /** Liste des cartes approvisionnées */
  @Input() approCartes: ApproCarte[] = [];
  
  /** Total des montants crédités */
  @Input() total = 0;
  
  /** Indicateur de chargement */
  isLoading = false;
  
  /** Utilisateur courant */
  currentUser: any;
  
  /** Options pour le datatable */
  dtOptions: any = {
    pagingType: 'full_numbers',
    pageLength: 10,
    responsive: true,
    language: {
      url: 'assets/i18n/French.json'
    }
  };
  
  /** Subject pour gérer les souscriptions */
  private destroy$ = new Subject<void>();

  /**
   * Constructeur du composant
   */
  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private approCarteService: ApproCarteService,
    private tokenService: TokenStorageService,
    private toastr: ToastrService
  ) { }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    
    // S'abonner aux événements
    this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'APPRO_CARTE_ADD') {
          this.appendToList(data.payload);
        }
        if (data.action === 'APPRO_CARTE_UPDATED') {
          this.update(data.payload);
        }
      });
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  /**
   * Ajoute une nouvelle carte approvisionnée à la liste
   * @param approCarte Carte approvisionnée à ajouter
   */
  appendToList(approCarte: ApproCarte): void {
    if (approCarte && this.approCartes) {
      this.approCartes.unshift(approCarte);
      this.recalculateTotal();
    }
  }

  /**
   * Met à jour une carte approvisionnée dans la liste
   * @param approCarte Carte approvisionnée mise à jour
   */
  update(approCarte: ApproCarte): void {
    if (approCarte && approCarte.uuid && this.approCartes) {
      const index = this.approCartes.findIndex(x => x.uuid === approCarte.uuid);
      if (index !== -1) {
        this.approCartes[index] = approCarte;
        this.recalculateTotal();
      }
    }
  }

  /**
   * Affiche les détails d'une carte approvisionnée
   * @param approCarte Carte approvisionnée à afficher
   */
  showApproCarte(approCarte: ApproCarte): void {
    if (approCarte) {
      this.approCarteService.setApproCarte(approCarte);
    }
  }

  /**
   * Prépare l'édition d'une carte approvisionnée
   * @param approCarte Carte approvisionnée à éditer
   */
  editApproCarte(approCarte: ApproCarte): void {
    if (approCarte) {
      this.approCarteService.edit = true;
      if (approCarte.carteCarburant) {
        this.approCarteService.carte = approCarte.carteCarburant;
      }
    }
  }

  /**
   * Imprime une carte approvisionnée
   * @param approCarte Carte approvisionnée à imprimer
   */
  printerApproCarte(approCarte: ApproCarte): void {
    if (approCarte && approCarte.uuid) {
      try {
        this.isLoading = true;
        this.approCarteService.printer('SHOW', this.currentUser.uuid, approCarte.uuid);
        
        // Afficher un message de succès après un court délai
        setTimeout(() => {
          this.isLoading = false;
          this.toastr.success('Document généré avec succès', 'Impression');
        }, 1000);
      } catch (error) {
        console.error('Erreur lors de l\'impression', error);
        this.isLoading = false;
        this.toastr.error('Erreur lors de la génération du document', 'Erreur');
      }
    }
  }

  /**
   * Supprime une carte approvisionnée
   * @param approCarte Carte approvisionnée à supprimer
   */
  delete(approCarte: ApproCarte): void {
    if (!approCarte || !approCarte.uuid) {
      this.toastr.error('Impossible de supprimer cette carte approvisionnée', 'Erreur');
      return;
    }

    Swal.fire({
      title: 'Confirmation de suppression',
      text: 'Voulez-vous vraiment supprimer cette carte approvisionnée ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer',
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        
        this.approCarteService.delete(approCarte.uuid)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (response: any) => {
              if (response && response.status === 'success') {
                const index = this.approCartes.findIndex(x => x.uuid === approCarte.uuid);
                if (index !== -1) { 
                  this.approCartes.splice(index, 1); 
                  this.recalculateTotal();
                }
                this.toastr.success('Carte approvisionnée supprimée avec succès', 'Succès');
              } else {
                this.toastr.error('Erreur lors de la suppression', 'Erreur');
              }
              this.isLoading = false;
            },
            error: (error) => {
              console.error('Erreur lors de la suppression', error);
              this.toastr.error('Erreur lors de la suppression', 'Erreur');
              this.isLoading = false;
            }
          });
      }
    });
  }
  
  /**
   * Recalcule le total des montants crédités
   */
  private recalculateTotal(): void {
    if (this.approCartes && this.approCartes.length > 0) {
      this.total = this.approCartes.reduce((sum, item) => sum + (item.montant || 0), 0);
    } else {
      this.total = 0;
    }
  }
  /**
   * Ouvre une modale avec le composant spécifié
   * @param component Composant à afficher dans la modale
   * @param title Titre de la modale
   * @param size Taille de la modale (sm, md, lg, xl)
   * @param centered Centrer la modale
   * @param backdrop Type de backdrop ('static' ou true/false)
   * @returns Référence à la modale ouverte
   */
  private modal(component: any, title: string, size: string, centered: boolean = true, backdrop: boolean | 'static' = true): any {
    return this.modalService.open(component, {
      ariaLabelledBy: title,
      size: size,
      centered: centered,
      backdrop: backdrop,
      scrollable: true,
      windowClass: 'modal-holder'
    });
  }

}
