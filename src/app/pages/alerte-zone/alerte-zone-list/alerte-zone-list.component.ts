import Swal from 'sweetalert2';
import { Component, Input } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { FilterService } from '@core/services/other/filter.service';
import { AlerteZone, AlerteZoneFilters } from '@core/models/alerte-zone/alerte-zone';
import { EmitterService } from '@core/services/extra/emitter.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { AlerteZoneAddComponent } from '../alerte-zone-add/alerte-zone-add.component';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { RapportTraitementAddComponent } from '../rapport-traitement/rapport-traitement-add/rapport-traitement-add.component';
import { RapportTraitementShowComponent } from '../rapport-traitement/rapport-traitement-show/rapport-traitement-show.component';
import { RapportTraitementService } from '@core/services/alerte-zone/rapport-traitement.service';
import { Router } from '@angular/router';
import { AlerteZoneAssignAgentComponent } from '../alerte-zone-assign-agent/alerte-zone-assign-agent.component';
import { co } from '@fullcalendar/core/internal-common';
import { environment } from '@env/environment';

@Component({
  selector: 'app-alerte-zone-list',
  templateUrl: './alerte-zone-list.component.html',
  styleUrls: ['./alerte-zone-list.component.scss']
})
export class AlerteZoneListComponent {

  type = "ALERTE_ZONE";
  isLoading: boolean = false;
  selectedRowKeys: any[] = [];
  breadCrumbItems!: Array<{}>;
  selectedRowsData: any[] = [];
  filterForm!: UntypedFormGroup;
  counts = GlobalComponent.counts;
  widget: any;
  filterCollapsed: boolean = false;
  @Input() isChild: boolean = false;
  @Input() alerteZones: AlerteZone[] = [];
  typeRow = [{ label: "ALERTE_ZONE", value: "ALERTE_ZONE" }];

  // Options pour les filtres
  niveauxGravite = [
    { label: "Mineur", value: "Mineur" },
    { label: "Modéré", value: "Modéré" },
    { label: "Grave", value: "Grave" },
    { label: "Critique", value: "Critique" }
  ];

  etatsAlerte = [
    { label: "En cours", value: "En cours" },
    { label: "En attente", value: "En attente" },
    { label: "Traité", value: "Traité" }
  ];

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private modalService: NgbModal,
    private emitter: EmitterService,
    private filterService: FilterService,
    private alerteZoneService: AlerteZoneService,
    private rapportTraitementService: RapportTraitementService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService,
  ) {
    const permission = this.tokenService.getPermissionToken();
    this.permissionsService.loadPermissions(permission);
  }

  ngOnInit() {
    this.initFilterForm();
    this.emitter.event.subscribe((data) => {
      if (data.action === 'ALERTE_ZONE_ADD') {
        this.appendToList(data.payload);
      }
      if (data.action === 'ALERTE_ZONE_UPDATED') {
        this.update(data.payload);
      }
      if (data.action === 'RAPPORT_CREATED' || data.action === 'RAPPORT_UPDATED' || data.action === 'ALERTE_ASSIGNED') {
        // Refresh the alerts list to update the rapport status
        this.getAlerteZones();
      }
    });
    this.getDashboardData();
    this.getAlerteZones();
  }

  getNiveauGraviteBadgeColor(niveau: string): string {
    switch (niveau) {
      case 'Mineur':
        return 'success';
      case 'Modéré':
        return 'warning';
      case 'Grave':
        return 'danger';
      case 'Critique':
        return 'danger';
      default:
        return 'secondary';
    }
  }

  getEtatBadgeColor(etat: string): string {
    switch (etat) {
      case 'En cours':
        return 'primary';
      case 'En attente':
        return 'warning';
      case 'Traité':
        return 'success';
      default:
        return 'secondary';
    }
  }

  getDashboardData() {
    this.alerteZoneService.getDashboard().subscribe((res: any) => {
      if (res) {
        this.widget = {
          total: res.total || 0,
          en_cours: res.en_cours || 0,
          en_attente: res.en_attente || 0,
          traite: res.traite || 0,
          critique: res.critique || 0,
          grave: res.grave || 0
        };
      }
    });
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      type: ['ALERTE_ZONE'],
      zoneUuid: [null],
      entrepriseUuid: [null],
      niveauGravite: [null],
      etat: [null],
      dateDebut: [null],
      dateFin: [null],
      search: [null],
      orderBy: ['created_at'],
      orderDirection: ['DESC'],
      limit: [25],
    });
  }

  getAlerteZones() {
    this.isLoading = true;
    this.alerteZones = [];

    const filters: AlerteZoneFilters = this.filterForm.getRawValue();

    this.alerteZoneService.index(filters).subscribe(
      res => {
        if (res) {
          this.alerteZones = res;
        }
        this.isLoading = false;
      },
      error => {
        this.isLoading = false;
        console.error('Erreur lors du chargement des alertes:', error);
      }
    );
  }

  onExport() {
    const userSession = this.tokenService.getDataToken();
    const filters: AlerteZoneFilters = this.filterForm.getRawValue();
    this.alerteZoneService.export(userSession.uuid, filters);
  }

  onImport() {
    // TODO: Implement import functionality
    // this.openModal(ImportComponent, 'md', true, 'static', false, false, '', { type: 'ALERTE_ZONE' })
  }

  onPrinter() {
    const userSession = this.tokenService.getDataToken();
    const filters = this.filterForm.getRawValue();
    this.alerteZoneService.printer('LISTE', userSession.uuid, filters);
  }

  /**
   * Open modal
   * @param content modal content
   */
  add() {
    this.openModal(AlerteZoneAddComponent, 'xl', true, 'static', false, false, '', {
      edit: false,
    });
  }

  edit(row: AlerteZone) {
    this.alerteZoneService.setAlerteZone(row);
    this.alerteZoneService.setEdit(true);
    this.openModal(AlerteZoneAddComponent, 'xl', true, 'static', false, false, '', {
      edit: true,
      alerteZone: row,
    });
  }

  openModal(
    content: any,
    size?: 'sm' | 'md' | 'lg' | 'xl' | string,
    centered: boolean = true,
    backdrop?: boolean | 'static',
    fullscreen?: boolean,
    scrollable?: boolean,
    windowClass?: string,
    datas?: any
  ) {
    const modalRef = this.modalService?.open(
      content,
      {
        ariaLabelledBy: 'modal-basic',
        size: size,
        centered: centered,
        backdrop: backdrop,
        windowClass: windowClass,
        fullscreen: fullscreen,
        scrollable: scrollable,
        animation: true
      }
    );

    modalRef.componentInstance.modalRefData = datas;
    modalRef.result.then((result: any) => {
      if (result === 'Success' || result === 'ferme') {
        this.getAlerteZones();
        this.getDashboardData();
      }
    }, (reason) => { });
  }

  onDelete(alerteZone: AlerteZone) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-danger ms-2",
        cancelButton: "btn btn-light"
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Supprimer",
      text: "Voulez-vous supprimer cette alerte ?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
      reverseButtons: true
    }).then((willDelete) => {
      if (willDelete.dismiss) {
        // Annulé
      } else {
        this.alerteZoneService.delete(alerteZone.uuid!).subscribe((res: any) => {
          if (res.success) {
            const index = this.alerteZones.findIndex(x => x.uuid === alerteZone.uuid);
            if (index !== -1) {
              this.alerteZones.splice(index, 1);
            }
            this.getDashboardData(); // Refresh dashboard stats
            Swal.fire('', 'La suppression a été effectuée avec succès !', 'success');
          }
        }, error => {
          Swal.fire('Erreur', 'Une erreur est survenue lors de la suppression', 'error');
        });
      }
    });
  }

  printerAlerteZone(row: AlerteZone): void {
    const userSession = this.tokenService.getDataToken();
    this.alerteZoneService.printer('SHOW', userSession.uuid, row.uuid);
  }

  showAlerteZone(row: AlerteZone) {
    this.alerteZoneService.setAlerteZone(row);
    this.router.navigateByUrl(`/admin/alerte-zone/alertes/show/${row.uuid}`)
  }

  // Actions sur les alertes
  validerAlerte(row: AlerteZone) {
    Swal.fire({
      title: 'Valider l\'alerte',
      text: 'Voulez-vous valider cette alerte ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Oui, valider',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.alerteZoneService.valider(row.uuid!).subscribe(
          (res: any) => {
            if (res.success) {
              Swal.fire('Validé!', 'L\'alerte a été validée avec succès.', 'success');
              this.getAlerteZones();
            }
          },
          error => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de la validation', 'error');
          }
        );
      }
    });
  }

  marquerEnCours(row: AlerteZone) {
    this.alerteZoneService.marquerEnCours(row.uuid!).subscribe(
      (res: any) => {
        if (res.success) {
          Swal.fire('Succès', 'L\'alerte a été marquée en cours.', 'success');
          this.getAlerteZones();
        }
      },
      error => {
        Swal.fire('Erreur', 'Une erreur est survenue', 'error');
      }
    );
  }

  traiterAlerte(row: AlerteZone) {
    Swal.fire({
      title: 'Traiter l\'alerte',
      input: 'textarea',
      inputLabel: 'Note de traitement (optionnel)',
      inputPlaceholder: 'Entrez vos observations...',
      showCancelButton: true,
      confirmButtonText: 'Traiter',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.alerteZoneService.traiter(row.uuid!, result.value).subscribe(
          (res: any) => {
            if (res.success) {
              Swal.fire('Traité!', 'L\'alerte a été traitée avec succès.', 'success');
              this.getAlerteZones();
            }
          },
          error => {
            Swal.fire('Erreur', 'Une erreur est survenue lors du traitement', 'error');
          }
        );
      }
    });
  }

  escaladerAlerte(row: AlerteZone) {
    Swal.fire({
      title: 'Escalader l\'alerte',
      input: 'textarea',
      inputLabel: 'Motif d\'escalade',
      inputPlaceholder: 'Pourquoi escalader cette alerte ?',
      inputValidator: (value) => {
        if (!value) {
          return 'Vous devez saisir un motif d\'escalade !';
        }
        return null;
      },
      showCancelButton: true,
      confirmButtonText: 'Escalader',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.alerteZoneService.escalader(row.uuid!, result.value).subscribe(
          (res: any) => {
            if (res.success) {
              Swal.fire('Escaladé!', 'L\'alerte a été escaladée avec succès.', 'success');
              this.getAlerteZones();
            }
          },
          error => {
            Swal.fire('Erreur', 'Une erreur est survenue lors de l\'escalade', 'error');
          }
        );
      }
    });
  }

  modal(component: any, type: string, size: string, center: boolean, backdrop: boolean) {
    this.modalService.open(component, {
      ariaLabelledBy: type,
      size: size,
      centered: center,
      backdrop: backdrop
    }).result.then((result: any) => {
      if (result == 'new') {
        this.getAlerteZones();
      }
    }, (reason) => { });
  }

  update(row: AlerteZone): void {
    const index = this.alerteZones.findIndex(x => x.uuid === row.uuid);
    if (index !== -1) {
      this.alerteZones[index] = row;
    }
  }

  appendToList(row: AlerteZone): void {
    this.alerteZones.unshift(row);
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.initFilterForm();
    this.onFilter();
  }

  onFilter() {
    this.getAlerteZones();
  }

  // Méthodes utilitaires pour l'affichage
  formatCoordinates(lat: number, lng: number): string {
    if (!lat || !lng) return 'Non défini';
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  }

  getActionButtonsForState(alerte: AlerteZone): string[] {
    const actions: string[] = [];

    switch (alerte.etat) {
      case 'En attente':
        actions.push('valider', 'marquer_en_cours', 'rejeter');
        break;
      case 'En cours':
        actions.push('traiter', 'escalader');
        break;
      case 'Traité':
        // Aucune action disponible pour les alertes traitées
        break;
    }

    return actions;
  }

  addReport(alerteZone: AlerteZone) {
    this.openModal(RapportTraitementAddComponent, 'xl', true, 'static', false, false, '', {
      edit: false,
      alerte: alerteZone  // Pass the alert to pre-fill in the report form
    });
  }

  showReport(alerteZone: AlerteZone) {
    this.router.navigateByUrl(`/admin/alerte-zone/alertes/rapport/${alerteZone.rapport_traitement.uuid}`)

  }

  canPerformAction(action: string, alerte: AlerteZone): boolean {
    const availableActions = this.getActionButtonsForState(alerte);
    return availableActions.includes(action);
  }

  onAssign(alerte: AlerteZone) {
    const modalRef = this.modalService.open(AlerteZoneAssignAgentComponent, { centered: true });
    modalRef.componentInstance.alerte = alerte;
  }
  downloadApk(): void {
   this.alerteZoneService.downloadApk().subscribe(
      (response: Blob) => {
        const blob = new Blob([response], { type: 'application/vnd.android.package-archive' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'alerte-zone.apk';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }
    );  
  }

}