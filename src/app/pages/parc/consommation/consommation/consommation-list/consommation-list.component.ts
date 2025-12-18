import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';

// Services
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { ConsommationService } from '@core/services/parc-auto/consommation.service';

// Models
import { Consommation } from '@core/models/parc-auto/consommation';

// Components
import { ConsommationAddComponent } from '../consommation-add/consommation-add.component';
import { ConsommationShowComponent } from '../consommation-show/consommation-show.component';

// Libraries
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-consommation-list',
  templateUrl: './consommation-list.component.html',
  styleUrls: ['./consommation-list.component.scss']
})
export class ConsommationListComponent implements OnInit {

  @Input() consommations: Consommation[] = [];
  @Input() total = 0;
  
  // Options pour DataTable
  dtOptions: any = {
    pagingType: 'full_numbers',
    pageLength: 10,
    processing: true,
    dom: 'Bfrtip',
    language: {
      search: 'Rechercher:',
      lengthMenu: 'Afficher _MENU_ éléments',
      info: 'Affichage de _START_ à _END_ sur _TOTAL_ éléments',
      infoEmpty: 'Aucun élément disponible',
      infoFiltered: '(filtré depuis _MAX_ éléments au total)',
      paginate: {
        first: 'Premier',
        previous: 'Précédent',
        next: 'Suivant',
        last: 'Dernier'
      }
    }
  };
  
  // Gestion des souscriptions
  private destroy$ = new Subject<void>();
  
  // Utilisateur courant
  currentUser: any;

  /**
   * Constructeur du composant
   */
  constructor(
    private modalService: NgbModal,
    private emitter: EmitterService,
    private consommationService: ConsommationService,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService
  ) {
    // Chargement des permissions
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
    
    // Récupération de l'utilisateur courant
    this.currentUser = this.tokenService.getDataToken();
  }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    // Chargement initial des consommations
    this.loadConsommations();
    
    // Souscription aux événements
    this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'CONSOMMATION_ADD') {
          this.appendToList(data.payload);
        }
        if (data.action === 'CONSOMMATION_UPDATED') {
          this.update(data.payload);
        }
      });
  }
  
  /**
   * Charge la liste des consommations
   */
  private loadConsommations(): void {
    this.consommationService.index()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => this.consommations = res,
        error: (err) => console.error('Erreur lors du chargement des consommations', err)
      });
  }
  
  /**
   * Ouvre le formulaire d'ajout d'une nouvelle consommation
   */
  addConsommation(): void {
    this.consommationService.edit = false;
    this.modal(ConsommationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Nettoyage des souscriptions à la destruction du composant
   */
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  
  /**
   * Ajoute une nouvelle consommation à la liste
   * @param row Consommation à ajouter
   */
  appendToList(row: Consommation): void {
    this.consommations.unshift(row);
  }
  
  /**
   * Met à jour une consommation existante dans la liste
   * @param row Consommation mise à jour
   */
  update(row: Consommation): void {
    const index = this.consommations.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.consommations[index] = row;
    }
  }
  
  /**
   * Affiche les détails d'une consommation
   * @param row Consommation à afficher
   */
  showConsommation(row: Consommation): void {
    this.consommationService.setConsommation(row);
    this.modal(ConsommationShowComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Ouvre le formulaire d'édition d'une consommation
   * @param row Consommation à éditer
   */
  editConsommation(row: Consommation): void {
    this.consommationService.setConsommation(row);
    this.consommationService.edit = true;
    this.modal(ConsommationAddComponent, 'modal-basic-title', 'xl', true, 'static');
  }
  
  /**
   * Imprime les détails d'une consommation
   * @param row Consommation à imprimer
   */
  printerConsommation(row: Consommation): void {
    this.consommationService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }
  
  /**
   * Supprime une consommation
   * @param item Consommation à supprimer
   */
  delete(item?: Consommation): void {
    Swal.fire({
      title: '',
      text: 'Voulez-vous vraiment supprimer cet enrégistrement ?',
      icon: 'warning',
      showCancelButton: true,
      showCloseButton: true,
      cancelButtonText: 'Annuler',
      confirmButtonText: 'Supprimer <i class="fas fa-trash-alt"></i>',
      confirmButtonColor: '#d33',
    }).then((willDelete) => {
      if (willDelete.dismiss) {
        // L'utilisateur a annulé
        return;
      } else {
        this.consommationService.delete(item.uuid)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (res: any) => {
              if (res.status === 'success') {
                const index = this.consommations.findIndex(x => x.uuid === item.uuid);
                if (index !== -1) { 
                  this.consommations.splice(index, 1); 
                }
                Swal.fire('', 'La suppression a été effectuée avec succès !', 'success');
              }
            },
            error: (err) => console.error('Erreur lors de la suppression', err)
          });
      }
    });
  }

  /**
   * Ouvre une fenêtre modale
   * @param component Composant à afficher dans la modale
   * @param type Type de modale
   * @param size Taille de la modale
   * @param center Centrer la modale
   * @param backdrop Type de backdrop
   */
  modal(component: any, type: string, size: string, center: boolean, backdrop: any): void {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result === 'new') {
        // Rechargement de la liste après ajout/modification
        this.consommationService.index()
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (res) => this.consommations = res,
            error: (err) => console.error('Erreur lors du chargement des consommations', err)
          });
      }
    }, () => {
      // Modale fermée sans action
    });
  }

}
