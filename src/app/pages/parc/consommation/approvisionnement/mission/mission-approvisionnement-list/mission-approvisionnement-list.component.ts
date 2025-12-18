import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { ToastrService } from 'ngx-toastr';
import { Subject, Subscription } from 'rxjs';
import { finalize, takeUntil } from 'rxjs/operators';
import Swal from 'sweetalert2';

import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { FilterService } from '@core/services/other/filter.service';
import { MissionAddComponent } from '@pages/rh/mission/mission-add/mission-add.component';
import { ApprovisionnerMissionComponent } from '../approvisionner-mission/approvisionner-mission.component';
import { Approvisionnement } from '@core/models/parc-auto/approvisionnement';
import { ApprovisionnementService } from '@core/services/parc-auto/approvisionnemnt.service';
import { Mission } from '@core/models/rh/mission';
import { MissionService } from '@core/services/rh/mission.service';
import { Demande } from '@core/models/rh/demande';
import { DemandeService } from '@core/services/rh/demande.service';

@Component({
  selector: 'app-mission-approvisionnement-list',
  templateUrl: './mission-approvisionnement-list.component.html',
  styleUrls: ['./mission-approvisionnement-list.component.scss']
})
export class MissionApprovisionnementListComponent implements OnInit, OnDestroy {
  @Input() isChild: boolean = false;
  breadCrumbItems!: Array<{}>;
  /** Liste des approvisionnements */
  // missions: Mission[] = [];
  // @Input() missions: Mission[] = [];
  missions: Mission[] = [];

  demandes: Demande [] = [];

  departementSelected: any;
  
  /** Utilisateur connecté */
  currentUser: any;
  
  /** Formulaire de filtre */
  filterForm: FormGroup;
  
  /** Indicateur de chargement */
  isLoading = false;
  
  /** État du filtre (affiché/masqué) */
  filterCollapsed = false;
  
  /** Lignes sélectionnées */
  selectedRowsData: any[] = [];
  
  /** Options de nombre d'éléments par page */
  counts = [
    { value: 10, label: '10' },
    { value: 25, label: '25' },
    { value: 50, label: '50' },
    { value: 100, label: '100' },
  ];

  /**
   * Définir les breadcrumbs
   */
  getBreadCrumbItems(): void {
    this.breadCrumbItems = [
      { label: "Parc", active: true },
      { label: "Consommation", active: true },
      { label: "Approvisionnements_Mission", active: true },
    ];
  }
  
  /** Subject pour gérer la désinscription des observables */
  private destroy$ = new Subject<void>();
  
  /** Liste des abonnements à désinscrire */
  private unsubscribe: any[] = [];

  /**
   * Constructeur du composant
   */
  constructor(
    private router: Router,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private tokenService: TokenStorageService,
    private approvisionnementService: ApprovisionnementService,
    private demandeService: DemandeService,
    private toastr: ToastrService,
    private fb: FormBuilder,
    private filterService: FilterService,
    private permissionsService: NgxPermissionsService,
    private missionService: MissionService
  ) { }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.currentUser = this.tokenService.getDataToken();
    this.initFilterForm();
    // this.loadMissions();
    this.getBreadCrumbItems();
    this.getMissions();
    this.getDemandes();

    this.demandeService.index(null, 'MISSION').subscribe((res) => {
      this.demandes = res;
      return this.demandes;
    }, error => {}
    );
    
    // Abonnement aux événements
    const eventSubscription = this.emitter.event
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data.action === 'MISSION_APPROVISIONNEMENT_ADD') {
          this.appendToList(data.payload);
        }
        if (data.action === 'MISSION_APPROVISIONNEMENT_UPDATED') {
          this.update(data.payload);
        }
        if (data.action === 'MISSION_APPROVISIONNEMENT_DELETED' || 
            data.action === 'MISSION_APPROVISIONNEMENT_REFRESH' || 
            data.action === 'REFRESH_MISSION_LIST') {
          this.refreshMissionList();
        }
      });
    
    this.unsubscribe.push(eventSubscription);
    
    // Configuration des permissions
    const permissions = this.currentUser?.permissions || [];
    this.permissionsService.loadPermissions(permissions);
  }

  /**
   * Nettoyage à la destruction du composant
   */
  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
    this.destroy$.next();
    this.destroy$.complete();
  }

  /**
   * Initialise le formulaire de filtre
   */
  initFilterForm(): void {
    this.filterForm = this.fb.group({
      type: ['APPROVISIONNEMENT_MISSION'],
      name: [null],
      autre: [null],
      dateD: [null],
      dateF: [null],
      ordre: ['DESC'],
      count: [10],
      user: [null],
    });
  }
  
  /**
   * Charge la liste des missions à approvisionner
   */
  // loadMissions(): void {
  //   this.isLoading = true;
  //   this.approvisionnementService.index()
  //     .pipe(finalize(() => this.isLoading = false))
  //     .subscribe(
  //       (res) => {
  //         this.missions = res;
  //         console.log('Missions à approvisionner chargées:', this.missions);
  //       },
  //       (error) => {
  //         console.error('Erreur lors du chargement des missions', error);
  //         this.toastr.error('Erreur lors du chargement des missions', 'Erreur');
  //       }
  //     );
  // }
  getMissions() {
    this.missions = [];
    this.isLoading = true;
    this.missionService.index().subscribe((res) => {
      if (res) {
        this.missions = res;
        // console.log("les missions: ",res)
        this.isLoading = false;
      }
    },error => { });
  }

  getDemandes() {
    this.demandes = [];
    this.isLoading = true;
    this.demandeService.index(null, 'MISSION').subscribe((res) => {
      this.demandes = res;
      return this.demandes;
    }, error => {})
  }

  
  /**
   * Rafraîchit la liste des missions
   */
  refreshMissionList(): void {
    // this.loadMissions();
    this.getMissions();
  }

  /**
   * Ajoute une mission à la liste
   * @param mission Mission à ajouter
   */
  appendToList(mission: Mission): void {
    // this.missions.unshift(mission);
  }

  /**
   * Met à jour une mission dans la liste
   * @param mission Mission à mettre à jour
   */
  update(mission: Mission): void {
    // const index = this.missions.findIndex(x => x['uuid'] === mission['uuid']);
    // if (index !== -1) {
    //   this.missions[index] = mission;
    // }
  }
  
  /**
   * Gère le changement de sélection des lignes
   * @param e Événement de changement de sélection
   */
  handleSelectionChange(e: any): void {
    this.selectedRowsData = e.selectedRowsData;
  }
  
  /**
   * Applique les filtres lors de la soumission du formulaire
   */
  onFilter(): void {
    // this.isLoading = true;
    // const filters = this.filterForm.value;
    
    // // Ajout du type pour la compatibilité avec l'API
    // filters.type = 'MISSION_APPROVISIONNEMENT';
    
    // this.filterService.filter('missions', filters)
    //   .pipe(finalize(() => this.isLoading = false))
    //   .subscribe(
    //     (data: any) => {
    //       // this.missions = data;
    //       this.missions = data;
    //     },
    //     (error) => {
    //       console.error('Erreur lors du filtrage des missions', error);
    //       this.toastr.error('Erreur lors du filtrage des missions', 'Erreur');
    //     }
    //   );

    // this.demandes = []
    this.missions = [];
    this.isLoading = true;
    this.filterService.search(this.filterForm.getRawValue(), 'parc/vehicule', null).subscribe(
      res => {
        // this.demandes = res.data;
        this.missions = res.data;
        this.isLoading = false;
      },
      err => {console.log('error de chargement du filtre', err);}
    );
  }

  
  
  /**
   * Réinitialise le formulaire de filtre
   */
  onResetFilterForm(): void {
    this.filterForm.reset({
      code: '',
      description: '',
      station: '',
      dateDebut: '',
      dateFin: '',
      ordre: 'DESC',
      count: 10
    });
    this.onFilter();
  }
  
  /**
   * Ajoute une nouvelle mission
   */
  addMission(): void {
    this.openModal(MissionAddComponent, 'lg', true, 'static', false, 'modal-holder');
  }

  /**
   * Ouvre la modale pour approvisionner une mission
   * @param mission Mission à approvisionner
   */
  // showMission(demandes: Demande) {
  //   // this.openModal(ApprovisionnerMissionComponent, 'lg', true, 'static', false, 'modal-holder', { modele: mission });
  //   // this.router.navigate(['/admin/parc/consommation/mission/show', mission.uuid]);
  //   // this.router.navigate(['/admin/rh/mission/show/', row.uuid]);
  //   // this.router.navigateByUrl(`/admin/rh/missions/show/${demandes.uuid}`)
  //   // this.router.navigateByUrl(`/admin/rh/missions/show/${row.uuid}`)
  //   // this.router.navigate(['/admin/rh/mission/show/', demande.uuid]);
  //   this.router.navigateByUrl(`/admin/rh/missions/show/${demandes.uuid}`)
  // }

  showMission(uuid) {
    // this.openModal(ApprovisionnerMissionComponent, 'lg', true, 'static', false, 'modal-holder', { modele: mission });
    // this.router.navigate(['/admin/parc/consommation/mission/show', mission.uuid]);
    // this.router.navigate(['/admin/rh/mission/show/', row.uuid]);
    // this.router.navigateByUrl(`/admin/rh/missions/show/${demandes.uuid}`)
    // this.router.navigateByUrl(`/admin/rh/missions/show/${row.uuid}`)
    // this.router.navigate(['/admin/rh/mission/show/', demande.uuid]);
    this.router.navigateByUrl(`/admin/rh/missions/show/${uuid}`)
  }

  /**
   * Ouvre la modale d'édition d'une mission
   * @param mission Mission à éditer
   */
  editMission(mission: Mission): void {
    this.openModal(MissionAddComponent, 'lg', true, 'static', false, 'modal-holder', { modele: mission, edit: true });
  }

  /**
   * Imprime une mission
   * @param mission Mission à imprimer
   */
  printerMission(mission: Mission): void {
    this.isLoading = true;
    try {
      this.approvisionnementService.printer('SHOW', this.currentUser.uuid, mission.uuid);
      this.toastr.success('Document prêt à imprimer', 'Succès');
    } catch (error) {
      console.error('Erreur lors de l\'impression de la mission', error);
      this.toastr.error('Erreur lors de l\'impression de la mission', 'Erreur');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Supprime une mission après confirmation
   * @param mission Mission à supprimer
   */
  delete(mission: Mission): void {
    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer cette mission ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        this.approvisionnementService.delete(mission.uuid)
          .pipe(finalize(() => this.isLoading = false))
          .subscribe(
            () => {
              this.toastr.success('Mission supprimée avec succès', 'Succès');
              this.refreshMissionList();
            },
            (error) => {
              this.toastr.error('Erreur lors de la suppression', 'Erreur');
              console.error('Erreur de suppression:', error);
            }
          );
      }
    });
  }

  /**
   * Supprime plusieurs missions
   */
  deleteMultiple(): void {
    if (this.selectedRowsData.length === 0) {
      this.toastr.error('Aucune mission sélectionnée', 'Erreur');
      return;
    }

    // Demander confirmation avant suppression
    Swal.fire({
      title: 'Confirmation',
      text: 'Êtes-vous sûr de vouloir supprimer ces missions ?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.isLoading = true;
        const ids = this.selectedRowsData.map(mission => mission.uuid);
        // TODO: Implémenter la suppression multiple dans le service
        // this.approvisionnementService.deleteMultiple(ids)
        //   .pipe(finalize(() => this.isLoading = false))
        //   .subscribe(
        //     () => {
        //       this.toastr.success('Missions supprimées avec succès', 'Succès');
        //       this.refreshMissionList();
        //     },
        //     (error) => {
        //       this.toastr.error('Erreur lors de la suppression', 'Erreur');
        //       console.error('Erreur de suppression:', error);
        //     }
        //   );
        this.isLoading = false;
        this.toastr.info('Fonctionnalité en cours de développement', 'Information');
      }
    });
  }

  /**
   * Imprime plusieurs missions
   */
  printer(): void {
    this.isLoading = true;
    try {
      this.approvisionnementService.printer('LISTE', this.currentUser.uuid, null);
      this.toastr.success('Document prêt à imprimer', 'Succès');
    } catch (error) {
      console.error('Erreur lors de l\'impression des missions', error);
      this.toastr.error('Erreur lors de l\'impression des missions', 'Erreur');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Exporte les données au format Excel
   */
  exportData(): void {
    this.isLoading = true;
    try {
      // TODO: Implémenter l'export dans le service
      // this.approvisionnementService.export();
      this.toastr.info('Fonctionnalité en cours de développement', 'Information');
    } catch (error) {
      console.error('Erreur lors de l\'export des missions', error);
      this.toastr.error('Erreur lors de l\'export des missions', 'Erreur');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Ouvre la modale d'ajout/édition de mission
   */
  openModal(content: any, size?: 'sm' | 'md' | 'lg' | 'xl' | string, centered: boolean = true, backdrop?: boolean | 'static', fullscreen?: boolean, windowClass?: string, datas?: any) {
    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size,
        centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'new') {
        // Rafraîchir la liste si nécessaire
        this.approvisionnementService.index().subscribe(res => { this.missions = res; }, error => {});
      }
    }, (reason) => {});
  }

  roundToNearest(number, nearest) {
    return Math.round(number / nearest) * nearest;
  }

  setDepartementUuid(uuid) {
    if (uuid) {
      this.f['autre'].setValue(uuid);
    } else {
      this.f['autre'].setValue(null);
    }
  }

  getEtatBadgeColor(etat: string): string {
    switch (etat) {
      case 'PLANIFIE':
        return 'success';
      case 'SPONTANEE':
        return 'warning';
      default:
        return 'secondary';
    }
  }

  get f() { return this.filterForm.controls; }

}
