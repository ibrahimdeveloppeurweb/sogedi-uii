import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

// Services
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { EmitterService } from '@core/services/extra/emitter.service';

// Models
import { Approvisionnement } from '@core/models/parc-auto/approvisionnement';

// Components
import { ApprovisionnementAddComponent } from '../approvisionnement-add/approvisionnement-add.component';

@Component({
  selector: 'app-approvisionnement-show',
  templateUrl: './approvisionnement-show.component.html',
  styleUrls: ['./approvisionnement-show.component.scss']
})
export class ApprovisionnementShowComponent implements OnInit, OnDestroy {

  // Titre du composant
  title = '';
  
  // Données
  approvisionnement!: Approvisionnement;
  isLoading = false;
  
  // RxJS
  private destroy$ = new Subject<void>();

  /**
   * Constructeur du composant
   */
  constructor(
    public modal: NgbActiveModal,
    private modalService: NgbModal,
    @Inject(ApprovisionnementService) private approvisionnementService: ApprovisionnementService,
    @Inject(EmitterService) private emitter: EmitterService,
    @Inject(ToastrService) private toastr: ToastrService
  ) {
    // Récupération de l'approvisionnement
    this.approvisionnement = this.approvisionnementService.getApprovisionnement();
    
    // Définition du titre
    if (this.approvisionnement && this.approvisionnement.code) {
      this.title = "Détails de l'approvisionnement " + this.approvisionnement.code;
    } else {
      this.title = "Détails de l'approvisionnement";
    }
  }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    // Si nécessaire, charger des données supplémentaires ici
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Ouvre le formulaire d'édition de l'approvisionnement
   * @param approvisionnement Approvisionnement à modifier
   */
  editApprovisionnement(approvisionnement: Approvisionnement): void {
    this.modalService.dismissAll();
    this.approvisionnementService.setApprovisionnement(approvisionnement);
    this.approvisionnementService.edit = true;
    this.openModal(ApprovisionnementAddComponent, 'xl');
  }

  /**
   * Imprime les détails de l'approvisionnement
   * @param approvisionnement Approvisionnement à imprimer
   */
  printApprovisionnement(approvisionnement: Approvisionnement): void {
    if (approvisionnement && approvisionnement.uuid) {
      try {
        this.isLoading = true;
        // La méthode printer ouvre une nouvelle fenêtre et retourne void, pas besoin de pipe/subscribe
        this.approvisionnementService.printer('SHOW', null, approvisionnement.uuid);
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
   * Calcule le montant total crédité sur les cartes
   * @returns Montant total crédité
   */
  getTotalMontantCredite(): number {
    if (!this.approvisionnement?.approCartes || this.approvisionnement.approCartes.length === 0) {
      return 0;
    }
    
    return this.approvisionnement.approCartes.reduce((total, carte) => {
      return total + (carte.montant || 0);
    }, 0);
  }

  /**
   * Ouvre une fenêtre modale
   * @param component Composant à afficher dans la modale
   * @param size Taille de la modale (sm, md, lg, xl)
   */
  private openModal(component: any, size: string = 'lg'): void {
    this.modalService.open(component, {
      ariaLabelledBy: 'modal-basic-title',
      size: size,
      centered: true,
      backdrop: 'static'
    }).result.then(
      (result) => {
        // Traitement à la fermeture de la modale
      },
      (reason) => {
        // Traitement à l'annulation de la modale
      }
    );
  }

}
