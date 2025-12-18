import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { RapportProjet } from '@core/models/projet/rapport';
import { RapportProjetService } from '@core/services/projet/rapport.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { GlobalComponent } from 'src/app/global-component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-rapport-projet-list',
  templateUrl: './rapport-projet-list.component.html',
  styleUrl: './rapport-projet-list.component.scss'
})
export class RapportProjetListComponent implements OnInit {
  @Input() projet: any;
  @Output() reload = new EventEmitter<void>();

  filterForm!: FormGroup;
  editMode: boolean = false;
  defaultView: string = 'LIST'; // 'LIST' | 'CREATE' | 'EDIT'
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = true;
  
  rapports: RapportProjet[] = [];
  selectedRapport: RapportProjet | null = null;
  theming = GlobalComponent.theming;

  constructor(
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private rapportService: RapportProjetService,
  ) {
    this.initFilterForm();
  }

  ngOnInit(): void {
    if (this.projet && this.projet.uuid) {
      this.loadRapports();
    }
  }

  /**
   * Gestion des événements du composant enfant (add/edit)
   */
  onReloadProjet(event: any) {
    console.log('Event reçu:', event);
    
    switch(event) {
      case 'CLOSE':
        // Retour à la vue liste
        this.defaultView = 'LIST';
        this.selectedRapport = null;
        this.editMode = false;
        break;
        
      case 'SUCCESS_ADD':
        // Rapport ajouté avec succès
        this.defaultView = 'LIST';
        this.selectedRapport = null;
        this.editMode = false;
        this.loadRapports(); // Recharger la liste
        this.reload.emit(); // Notifier le parent si nécessaire
        break;
        
      case 'SUCCESS_EDIT':
        // Rapport modifié avec succès
        this.defaultView = 'LIST';
        this.selectedRapport = null;
        this.editMode = false;
        this.loadRapports(); // Recharger la liste
        this.reload.emit(); // Notifier le parent si nécessaire
        break;
        
      default:
        // Autres événements
        this.loadRapports();
        break;
    }
  }
  
  /**
   * Chargement des rapports
   */
  loadRapports() {
    this.rapportService.index(this.projet.uuid).subscribe({
      next: (rapports) => {
        this.rapports = rapports;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des rapports:', error);
      }
    });
  }


  /**
   * Initialisation du formulaire de filtre
   */
  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      type: ['PROJET'],
      name: [null],
      numero: [null],
      region: [null],
      departement: [null],
      dtz: [null],
      unite: [null],
      programme: [null],
      bailleur: [null],
      dateD: [null],
      dateF: [null],
      count: [25],
    });
  }

  /**
   * Application des filtres
   */
  onFilter() {
    const filters = this.filterForm.getRawValue();
    // Implémentation du filtrage
    console.log('Filtres appliqués:', filters);
    // this.rapportService.filter(filters).subscribe(...)
  }

  /**
   * Réinitialisation du formulaire de filtre
   */
  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('type')?.setValue('PROJET');
    this.loadRapports(); // Recharger sans filtres
  }

  /**
   * Ajout d'un nouveau rapport
   */
  onAdd() {
    this.defaultView = 'CREATE';
    this.editMode = false;
    this.selectedRapport = null;
    console.log('Changement vers vue CREATE');
  }
  
  onShow(rapport: RapportProjet) {
    Swal.fire('En cours', 'Foctionnalité en cours dévéloppement', 'info')
  }
  
  onEdit(rapport: RapportProjet) {
    Swal.fire('En cours', 'Foctionnalité en cours dévéloppement', 'info')
    // this.defaultView = 'EDIT';
    // this.editMode = true;
    // this.selectedRapport = rapport;
    // console.log('Changement vers vue EDIT pour:', rapport);
  }
  
  onDuplicate(rapport: RapportProjet) {
    Swal.fire('En cours', 'Foctionnalité en cours dévéloppement', 'info')
  }
  
  onSave(rapport: RapportProjet) {
    Swal.fire('En cours', 'Foctionnalité en cours dévéloppement', 'info')
    // this.defaultView = 'EDIT';
    // this.editMode = true;
    // this.selectedRapport = rapport;
    // console.log('Changement vers vue EDIT pour:', rapport);
  }
  
  onPrint(rapport: RapportProjet) {
    Swal.fire('En cours', 'Foctionnalité en cours dévéloppement', 'info')
    // this.defaultView = 'EDIT';
    // this.editMode = true;
    // this.selectedRapport = rapport;
    // console.log('Changement vers vue EDIT pour:', rapport);
  }
  
  onDelete(rapport: RapportProjet) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "Suppresion",
      text: "Voulez-vous supprimer cet enregistrement ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        this.rapportService.delete(rapport.uuid).subscribe((res:any) => {
          if (res.status === 'success') {
            this.reload.emit();
            this.loadRapports()
          }
        })
      } else if (result.dismiss === Swal.DismissReason.cancel) {}
    });
  }

  handleSelectionChange(e: any) {
    const selectedRows = e.selectedRowsData;
  }

  /**
   * Basculer l'affichage du filtre
   */
  toggleFilter() {
    this.filterCollapsed = !this.filterCollapsed;
  }

  onGetStatusBadgeColor(status:string) {
    if(status === 'REJETE') { return 'danger' }
    else if(status === 'VALIDE') { return 'succcess' }
    else if(status === 'ATTENTE') { return 'warning' }
    else if(status === 'REVISION') { return 'info' }
    else { return 'dark' }
  }
}