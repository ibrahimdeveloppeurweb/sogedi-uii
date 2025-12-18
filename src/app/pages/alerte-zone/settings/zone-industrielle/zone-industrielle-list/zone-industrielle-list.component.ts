import Swal from 'sweetalert2';
import { Subscription } from 'rxjs';
import { ZoneIndustrielle } from '@core/models/alerte-zone/alerte-zone';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import { GlobalComponent } from 'src/app/global-component';
import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { FilterService } from '@core/services/other/filter.service';
import { FormBuilder, FormGroup, UntypedFormBuilder } from '@angular/forms';
import { ZoneIndustrielleAddComponent } from '../zone-industrielle-add/zone-industrielle-add.component';
import { ZoneIndustrielleShowComponent } from '../zone-industrielle-show/zone-industrielle-show.component';
import { PaginationService } from '@core/services/extra/pagination.service';
import { ImportComponent } from '@shared/components/import/import.component';
import { ImportationService } from '@core/services/other/importation.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { ZoneIndustrielleService } from '@core/services/zone-industrielle/zone-industrielle.service';
import { ImportZoneIndustrielleComponent } from '../../import-zone-industrielle/import-zone-industrielle.component';

@Component({
  selector: 'app-zone-industrielle-list',
  templateUrl: './zone-industrielle-list.component.html',
  styleUrl: './zone-industrielle-list.component.scss'
})
export class ZoneIndustrielleListComponent implements OnInit, OnDestroy {
  currentUser: any;
  zonesIndustrielles: ZoneIndustrielle[] = [];
  filterForm!: FormGroup;
  counts = GlobalComponent.counts;
  filterCollapsed: boolean = true;
  theming = GlobalComponent.theming;
  unsubscribe: Subscription[] = [];
    
  constructor(
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private filterService: FilterService, 
    private zoneIndustrielleService: ZoneIndustrielleService,
    private tokenService: TokenStorageService,
    private permissionsService: NgxPermissionsService
  ) {
    this.initFilterForm();
  }
  
  getZonesIndustrielles() {
    this.zoneIndustrielleService.index().subscribe({
      next: (res) => {
        this.zonesIndustrielles = res;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des zones industrielles:', error);
      }
    });
  }

  ngOnInit(): void {
    this.getZonesIndustrielles();
    const permission = this.tokenService.getPermissionToken();;
    this.permissionsService.loadPermissions(permission);
    this.currentUser = this.tokenService.getDataToken();
  }

  initFilterForm() {
    this.filterForm = this.formBuilder.group({
      libelle: [null],
      description: [null],
      adresse: [null],
      superficie: [null],
      ordre: ['ASC'],
      count: [25],
    });
  }
  
  add(zoneIndustrielle?: ZoneIndustrielle) {
    this.openModal(ZoneIndustrielleAddComponent, 'lg', true, 'static', false, false, '', { 
      edit: false, 
      zoneIndustrielle 
    });
  }

  edit(zoneIndustrielle: ZoneIndustrielle) {
    this.openModal(ZoneIndustrielleAddComponent, 'lg', true, 'static', false, false, '', { 
      edit: true, 
      zoneIndustrielle: zoneIndustrielle 
    });
  }

  show(zoneIndustrielle: ZoneIndustrielle) {
    this.openModal(ZoneIndustrielleShowComponent, 'md', true, 'static', false, true, '', { 
      zoneIndustrielle: zoneIndustrielle 
    });
  }

  onPrinter() {
    this.zoneIndustrielleService.printer('LISTE', this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onPrintShow(row: ZoneIndustrielle): void {
    this.zoneIndustrielleService.printer('SHOW', this.currentUser.uuid, row.uuid);
  }

  onGenerateImportModel() {
    this.zoneIndustrielleService.getGenerer();
  }
  
  onImport() {
    this.openModal(ImportZoneIndustrielleComponent, 'xl', true, 'static', false, false, '', { 
      type: 'ZONE_INDUSTRIELLE' 
    });
  }
  
  onExport() {
    this.zoneIndustrielleService.export(this.currentUser.uuid, this.filterForm.getRawValue());
  }

  onFilter() {
    this.filterService.type = 'ZONE_INDUSTRIELLE';
    this.zonesIndustrielles = [];
    this.filterService.search(this.filterForm.getRawValue(), 'zone-industrielle', null).subscribe({
      next: (res) => {
        this.zonesIndustrielles = res.data;
      },
      error: (err) => {
        console.error('Erreur lors du filtrage:', err);
      }
    });
  }
  
  openModal(
    content: any,
    size: 'sm' | 'md' | 'lg' | 'xl' | string = 'md',
    centered: boolean = true,
    backdrop: boolean | 'static' = 'static',
    fullscreen: boolean = false,
    scrollable: boolean = false,
    windowClass: string = '',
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

    modalRef.result.then(
      (result: any) => {
        if (result === "new" || result === "updated") {
          this.getZonesIndustrielles(); // Recharger les données
        }
      },
      (reason) => {
        // Modal dismissed
      }
    );
  }

  onResetFilterForm() {
    this.filterForm.reset();
    this.filterForm.get('count')?.setValue(25);
    this.filterForm.get('ordre')?.setValue('ASC');
    this.getZonesIndustrielles(); // Recharger toutes les données
  }

  onDelete(zoneIndustrielle: ZoneIndustrielle) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { 
        confirmButton: "btn btn-danger ms-2", 
        cancelButton: "btn btn-light" 
      },
      buttonsStyling: false
    });

    swalWithBootstrapButtons.fire({
      title: "Suppression",
      text: `Voulez-vous supprimer la zone industrielle "${zoneIndustrielle.libelle}" ?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui, supprimer`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Annuler`,
      reverseButtons: true
    }).then((result) => {
      if (result.isConfirmed) {
        const deletion = this.zoneIndustrielleService.delete(zoneIndustrielle.uuid!).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              this.getZonesIndustrielles();
              Swal.fire({
                title: 'Supprimé!',
                text: 'La zone industrielle a été supprimée avec succès.',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
              });
            }
          },
          error: (error) => {
            console.error('Erreur lors de la suppression:', error);
            Swal.fire({
              title: 'Erreur!',
              text: 'Une erreur est survenue lors de la suppression.',
              icon: 'error'
            });
          }
        });
        this.unsubscribe.push(deletion);
      }
    });
  }

  // Méthodes utilitaires pour l'affichage
  formatSuperficie(superficie: number | undefined): string {
    if (!superficie) return 'N/A';
    return superficie.toLocaleString('fr-FR') + ' m²';
  }

  formatCoordinates(lng: number | undefined, lat: number | undefined): string {
    if (!lng || !lat) return 'N/A';
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  }

  getBadgeClass(count: number | undefined): string {
    if (!count || count === 0) return 'badge bg-secondary';
    if (count <= 5) return 'badge bg-success';
    if (count <= 10) return 'badge bg-warning';
    return 'badge bg-danger';
  }

  getAlerteBadgeClass(count: number | undefined): string {
    if (!count || count === 0) return 'badge bg-success';
    if (count <= 2) return 'badge bg-warning';
    return 'badge bg-danger';
  }

  ngOnDestroy(): void {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}