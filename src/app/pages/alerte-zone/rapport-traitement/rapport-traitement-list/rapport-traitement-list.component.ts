import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { NgxPermissionsService } from 'ngx-permissions';
import Swal from 'sweetalert2';

import { RapportTraitement } from '@core/models/alerte-zone/rapport-traitement';
import { RapportTraitementService } from '@core/services/alerte-zone/rapport-traitement.service';
import { TokenStorageService } from '@core/services/extra/token-storage.service';
import { AlerteZoneService } from '@core/services/alerte-zone/alerte-zone.service';
import { AgentService } from '@core/services/rh/agent.service';
import { RapportTraitementAddComponent } from '../rapport-traitement-add/rapport-traitement-add.component';

@Component({
  selector: 'app-rapport-traitement-list',
  templateUrl: './rapport-traitement-list.component.html',
  styleUrls: ['./rapport-traitement-list.component.scss']
})
export class RapportTraitementListComponent implements OnInit {

  rapports: RapportTraitement[] = [];
  isLoading = false;
  filterForm!: UntypedFormGroup;
  filterCollapsed: boolean = true;
  breadCrumbItems!: Array<{}>;

  agents: any[] = [];

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private modalService: NgbModal,
    private permissionsService: NgxPermissionsService,
    private tokenService: TokenStorageService,
    private rapportService: RapportTraitementService,
    private agentService: AgentService
  ) { }

  ngOnInit(): void {
    this.breadCrumbItems = [
      { label: 'Alertes', active: true },
      { label: 'Rapports de traitement', active: true }
    ];
    this.initFilterForm();
    this.loadFilterData();
    this.getRapports();
  }

  initFilterForm() {
    this.filterForm = this.fb.group({
      agentUuid: [null],
      dateDebut: [null],
      dateFin: [null],
    });
  }

  loadFilterData() {
    this.agentService.index(undefined, undefined, undefined, true).subscribe(data => {
      this.agents = data;
    });
  }

  getRapports() {
    this.isLoading = true;
    const filters = this.filterForm.getRawValue();
    this.rapportService.index(filters).subscribe(data => {
      this.rapports = data;
      this.isLoading = false;
    }, () => {
      this.isLoading = false;
    });
  }

  onFilter() { this.getRapports(); }
  onResetFilterForm() {
    this.filterForm.reset();
    this.getRapports();
  }

  onDelete(rapport: RapportTraitement) {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: { confirmButton: "btn btn-danger ms-2", cancelButton: "btn btn-light" },
      buttonsStyling: false
    });
    
    swalWithBootstrapButtons.fire({
      title: "Supprimer", text: "Voulez-vous supprimer ce rapport ?", icon: "question",
      showCancelButton: true, confirmButtonText: `<i class="ri-delete-bin-6-line align-bottom"></i> Oui`,
      cancelButtonText: `<i class="ri-close-line align-bottom"></i> Non`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.rapportService.delete(rapport.uuid).subscribe(() => {
          Swal.fire('Succès', 'Le rapport a été supprimé.', 'success');
          this.getRapports();
        });
      }
    });
  }

  onPrinter() {
    const userSession = this.tokenService.getDataToken();
    this.rapportService.printer('LISTE', userSession.uuid, this.filterForm.getRawValue());
  }

  onExport() {
    const userSession = this.tokenService.getDataToken();
    this.rapportService.export(userSession.uuid, this.filterForm.getRawValue());
  }

  openModal(isEdit: boolean, rapport?: RapportTraitement) {
    const modalRef = this.modalService.open(RapportTraitementAddComponent, { size: 'lg', centered: true });
    modalRef.componentInstance.modalRefData = { edit: isEdit, rapport: rapport };
    modalRef.result.then((result) => {
      if (result === 'Success') {
        this.getRapports();
      }
    }, () => {});
  }

  add() { this.openModal(false); }
  edit(rapport: RapportTraitement) { this.openModal(true, rapport); }
  
  show(rapport: RapportTraitement) {
    this.router.navigate(['/pages/alerte-zone/rapports/show', rapport.uuid]);
  }
}